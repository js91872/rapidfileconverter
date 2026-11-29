"""End-to-end checks through the production Nginx proxy. Run after compose up."""
import io, json, os, struct, time, urllib.request, urllib.error, zipfile
from pathlib import Path
from xml.etree import ElementTree
BASE=os.getenv("RFC_BASE","http://127.0.0.1:3172")
S=Path("public/samples")
def request(path,data=None,kind="application/octet-stream"):
    req=urllib.request.Request(BASE+path,data=data,headers={"Content-Type":kind})
    with urllib.request.urlopen(req,timeout=250) as r:return r.read()
def cad(slug,data):
    stream=io.BytesIO(request("/api/cad/"+slug+"?quality=standard&units=mm",data))
    while True:
        line=stream.readline()
        assert line,slug+" missing completion event"
        event=json.loads(line)
        assert not event.get("error"),event
        if event.get("ready"):
            out=stream.read()
            assert len(out)==event["size"] and out,slug
            return out
def stl(data):
    if len(data)>=84 and len(data)==84+50*struct.unpack_from("<I",data,80)[0]:
        assert struct.unpack_from("<I",data,80)[0]>0
    else: assert b"facet normal" in data and b"vertex" in data
def svg(data):
    assert ElementTree.fromstring(data).tag.endswith("svg")
for attempt in range(60):
    try:
        status=json.loads(request("/api/cad/status"))
        corel=json.loads(request("/api/corel/capabilities"))
        break
    except (OSError,ValueError):time.sleep(2)
else:raise RuntimeError("Backend startup failed")
for slug in ("step-to-stl","step-to-obj","step-to-3d-pdf","dxf-to-svg","3mf-to-stl"):assert status.get(slug),slug
assert {"cdr-to-pdf","cdr-to-svg"}.issubset(corel["tools"])
step=(S/"clevis-bracket.step").read_bytes()
stl(cad("step-to-stl",step))
obj=cad("step-to-obj",step)
assert any(l.startswith(b"v ") for l in obj.splitlines()) and any(l.startswith(b"f ") for l in obj.splitlines())
pdf=cad("step-to-3d-pdf",step)
assert pdf.startswith(b"%PDF-") and b"/3D" in pdf
print("PASS: three STEP conversions",flush=True)
dxf=b"0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\n0\n10\n0\n20\n0\n30\n0\n11\n10\n21\n10\n31\n0\n0\nENDSEC\n0\nEOF\n"
svg(cad("dxf-to-svg",dxf))
buf=io.BytesIO()
with zipfile.ZipFile(buf,"w") as z:
    z.writestr("[Content_Types].xml",'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
    z.writestr("_rels/.rels",'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
    z.writestr("3D/3dmodel.model",'<model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources><object id="1" type="model"><mesh><vertices><vertex x="0" y="0" z="0"/><vertex x="10" y="0" z="0"/><vertex x="0" y="10" z="0"/><vertex x="0" y="0" z="10"/></vertices><triangles><triangle v1="0" v2="2" v3="1"/><triangle v1="0" v2="1" v3="3"/><triangle v1="0" v2="3" v3="2"/><triangle v1="1" v2="2" v3="3"/></triangles></mesh></object></resources><build><item objectid="1"/></build></model>')
stl(cad("3mf-to-stl",buf.getvalue()))
print("PASS: DXF and 3MF conversions",flush=True)
boundary="rfc-test-boundary"
eml=(S/"delivery-example.eml").read_bytes()
body=b"--"+boundary.encode()+b'\r\nContent-Disposition: form-data; name="file"; filename="delivery.eml"\r\nContent-Type: message/rfc822\r\n\r\n'+eml+b"\r\n--"+boundary.encode()+b"--\r\n"
assert request("/api/files/eml-to-pdf",body,"multipart/form-data; boundary="+boundary).startswith(b"%PDF-")
print("PASS: EML to PDF",flush=True)
fixture=os.getenv("RFC_CDR_FIXTURE")
if fixture:
    data=Path(fixture).read_bytes()
    assert request("/api/corel/cdr-to-pdf",data).startswith(b"%PDF-")
    svg(request("/api/corel/cdr-to-svg",data))
    print("PASS: CDR conversions",flush=True)
else:
    print("NOT VERIFIED: CDR conversions require a genuine CDR fixture",flush=True)
    if os.getenv("RFC_REQUIRE_CDR")=="1":raise RuntimeError("CDR fixture required")
