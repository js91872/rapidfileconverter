"""Exercise the HTTP upload, conversion and binary download with generated fixtures."""
import http.client
import json
import os
from pathlib import Path
import struct
import sys
from tempfile import TemporaryDirectory
from threading import Thread
import zipfile
from server import Handler, ThreadingHTTPServer, available

sys.path.insert(0,os.getenv("FREECAD_LIB","/usr/lib/freecad/lib"))
import FreeCAD, Part

def check(server,slug,src,magic=b"",options=""):
    client=http.client.HTTPConnection("127.0.0.1",server.server_port,timeout=135)
    client.request("POST","/api/cad/"+slug+options,body=src.read_bytes())
    r=client.getresponse()
    assert r.status==200,(slug,r.status,r.read())
    assert "stage" in json.loads(r.readline()),slug
    while True:
        message=json.loads(r.readline())
        if "stage" not in message:break
    assert message.get("ready"),(slug,message)
    data=r.read();client.close()
    assert len(data)==message["size"] and data.startswith(magic),slug
    print(slug,len(data),"bytes", flush=True)
    return data,message["metadata"]

def main():
    server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with TemporaryDirectory() as tmp:
            d=Path(tmp)
            part=Part.makeBox(20,10,5)
            step=d/"box.step";part.exportStep(str(step))
            stl,m=check(server,"step-to-stl",step)
            assert m["dimensions"]==[20,10,5] and struct.unpack_from("<I",stl,80)[0]==12
            obj,_=check(server,"step-to-obj",step,b"v ")
            iges=d/"box.iges";part.exportIges(str(iges))
            check(server,"iges-to-step",iges,b"ISO-10303-21")
            model=d/"one.3mf"
            with zipfile.ZipFile(model,"w") as z:
                z.writestr("_rels/.rels",'<Relationships><Relationship Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel" Target="/3D/model.model"/></Relationships>')
                z.writestr("3D/model.model",'<model unit="inch"><resources><object id="1"><mesh><vertices><vertex x="0" y="0" z="0"/><vertex x="1" y="0" z="0"/><vertex x="0" y="1" z="0"/></vertices><triangles><triangle v1="0" v2="1" v3="2"/></triangles></mesh></object></resources><build><item objectid="1"/></build></model>')
            _,m=check(server,"3mf-to-stl",model)
            assert m["dimensions"]==[25.4,25.4,0]
            dxf=d/"line.dxf"
            dxf.write_text("0\nSECTION\n2\nENTITIES\n0\nLINE\n8\n0\n10\n0\n20\n0\n11\n20\n21\n10\n0\nENDSEC\n0\nEOF\n")
            svg,_=check(server,"dxf-to-svg",dxf)
            assert b"<path" in svg
            check(server,"dxf-to-pdf",dxf,b"%PDF")
            plot=d/"plate.plt";plot.write_bytes(b"IN;SP1;PU0,0;PD400,0,400,400,0,0;PU;")
            check(server,"plt-to-pdf",plot,b"%PDF")
            if available("obj-to-skp"):
                mesh=d/"box.obj";mesh.write_bytes(obj)
                check(server,"obj-to-skp",mesh,options="?units=mm")
            else:print("OpenSKP unavailable")
            if available("step-to-3d-pdf"):
                pdf,_=check(server,"step-to-3d-pdf",step,b"%PDF")
                assert b"/PRC" in pdf
            else:print("Asymptote unavailable")
    finally:server.shutdown();server.server_close()

if __name__=="__main__":main()
