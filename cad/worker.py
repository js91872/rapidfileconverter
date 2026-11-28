"""Run one isolated CAD conversion in the directory of its input."""
from pathlib import Path
import json
import math
import os
import shutil
import struct
import subprocess
import sys
import zipfile
from xml.etree import ElementTree as XML


def parse_xml(data):
    if b"<!DOCTYPE" in data.replace(b"\x00", b"").upper():
        raise ValueError("XML declarations with a DTD are unsupported.")
    return XML.fromstring(data)

HERE = Path(__file__).resolve().parent
MAX_FACES = 1_000_000


def run(args, **options):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL, **options)


def write_stl(path, triangles):
    with path.open("wb") as out:
        out.write(b"RapidFileConverter; millimetres".ljust(80, b"\0"))
        out.write(struct.pack("<I", 0))
        count = 0
        for a, b, c in triangles:
            ab = [b[i] - a[i] for i in range(3)]
            ac = [c[i] - a[i] for i in range(3)]
            normal = [ab[1]*ac[2]-ab[2]*ac[1], ab[2]*ac[0]-ab[0]*ac[2], ab[0]*ac[1]-ab[1]*ac[0]]
            length = math.hypot(*normal)
            if not length:
                continue
            out.write(struct.pack("<12fH", *[n / length for n in normal], *a, *b, *c, 0))
            count += 1
            if count > MAX_FACES:
                raise ValueError("The model exceeds one million triangles. Try a coarser export.")
        if not count:
            raise ValueError("The model contains no usable triangles.")
        out.seek(80)
        out.write(struct.pack("<I", count))
        return count


def three_mf(source, dest):
    with zipfile.ZipFile(source) as z:
        if len(z.infolist()) > 5000 or sum(f.file_size for f in z.infolist()) > 160_000_000:
            raise ValueError("The expanded 3MF project exceeds the working limit.")
        rels = parse_xml(z.read("_rels/.rels"))
        targets = [r.get("Target", "").lstrip("/") for r in rels if r.get("Type","").endswith("/3dmodel")]
        if len(targets) != 1:
            raise ValueError("The package must identify one primary model.")
        root = parse_xml(z.read(targets[0]))
    units = {"millimeter":1, "inch":25.4, "micron":0.001, "centimeter":10, "meter":1000, "foot":304.8}
    scale = units[root.get("unit","millimeter")]
    objects = {o.attrib["id"]:o for o in root.findall("{*}resources/{*}object")}
    ident = (1,0,0,0,1,0,0,0,1,0,0,0)
    box = [[float("inf")]*3, [float("-inf")]*3]
    def matrix(node):
        m = tuple(map(float,node.attrib["transform"].split())) if "transform" in node.attrib else ident
        if len(m)!=12 or not all(map(math.isfinite,m)):
            raise ValueError("Invalid 3MF transform.")
        return m
    def visit(key, chain, stack):
        if key in stack or len(stack)>48:
            raise ValueError("Invalid 3MF component nesting.")
        o=objects[key]
        for child in o.findall("{*}components/{*}component"):
            if any(k.endswith("}path") for k in child.attrib):
                raise ValueError("This project references multiple model parts. Export a single core 3MF model.")
            yield from visit(child.attrib["objectid"], [matrix(child),*chain],stack|{key})
        verts=[]
        for node in o.findall("{*}mesh/{*}vertices/{*}vertex"):
            p=[float(node.attrib[a]) for a in "xyz"]
            for m in chain:
                p=[sum(p[j]*m[3*j+i] for j in range(3))+m[9+i] for i in range(3)]
            p=[v*scale for v in p]
            if not all(map(math.isfinite,p)): raise ValueError("Invalid 3MF coordinate.")
            for i in range(3):
                box[0][i]=min(box[0][i],p[i]); box[1][i]=max(box[1][i],p[i])
            verts.append(p)
        for triangle in o.findall("{*}mesh/{*}triangles/{*}triangle"):
            indexes=[int(triangle.attrib[v]) for v in ("v1","v2","v3")]
            if min(indexes)<0: raise ValueError("Invalid vertex index.")
            yield tuple(verts[i] for i in indexes)
    def triangles():
        for item in root.findall("{*}build/{*}item"):
            if any(k.endswith("}path") for k in item.attrib): raise ValueError("External build items are unsupported.")
            yield from visit(item.attrib["objectid"],[matrix(item)],set())
    count=write_stl(dest,triangles())
    return {"dimensions":[round(box[1][i]-box[0][i],3) for i in range(3)],"triangles":count}


def solid(slug, src, out, quality, units):
    sys.path.insert(0,os.getenv("FREECAD_LIB","/usr/lib/freecad/lib"))
    import FreeCAD, Part
    shape=Part.read(str(src.resolve()))
    if shape.isNull(): raise ValueError("No readable CAD shape was found.")
    b=shape.BoundBox
    dims=[b.XLength,b.YLength,b.ZLength]
    if not all(math.isfinite(v) for v in dims): raise ValueError("Invalid bounding box.")
    info={"dimensions":[round(x,4) for x in dims]}
    if slug=="iges-to-step":
        shape.exportStep(str(out)); return info
    error={"draft":0.5,"standard":0.12,"fine":0.035}[quality]
    verts,faces=shape.tessellate(error)
    if not faces or len(faces)>MAX_FACES: raise ValueError("No usable mesh within the one-million-triangle limit. Try draft quality.")
    points=[tuple(p) for p in verts]
    info["triangles"]=len(faces)
    step=max(1,math.ceil(len(faces)/900))
    info["preview"]=[[points[i] for i in face] for face in faces[::step]]
    if slug=="step-to-stl":
        write_stl(out,((points[a],points[b],points[c]) for a,b,c in faces));return info
    obj=out if slug=="step-to-obj" else Path("mesh.obj")
    with obj.open("w") as f:
        for p in points: f.write("v %g %g %g\n"%p)
        for a,b,c in faces: f.write("f %d %d %d\n"%(a+1,b+1,c+1))
    if slug=="step-to-obj": return info
    center=tuple(b.Center); diagonal=max(math.hypot(*dims),1)
    camera=tuple(v+diagonal*s for v,s in zip(center,(1.25,1.25,0.95)))
    coord=lambda p: "("+",".join(format(v,".10g") for v in p)+")"
    Path("scene.asy").write_text('settings.outformat="pdf"; settings.prc=true; settings.render=0;\nimport three; import obj; size(500);\ncurrentprojection=perspective(camera='+coord(camera)+',up=Z,target='+coord(center)+');\nobj model=obj("mesh.obj",true,lightgray);draw(model);\n')
    Path("phase.txt").write_text("Building interactive 3D PDF")
    run(["asy","-f","pdf","-render=0","scene.asy"])
    pdf=Path("scene.pdf")
    if not pdf.is_file() or b"/PRC" not in pdf.read_bytes(): raise ValueError("The PDF compiler could not embed interactive PRC geometry.")
    pdf.rename(out); return info


def convert(slug,src,out,quality,units):
    if slug=="3mf-to-stl": return three_mf(src,out)
    if slug.startswith("step-to-") or slug=="iges-to-step": return solid(slug,src,out,quality,units)
    if slug in ("dxf-to-svg","dxf-to-pdf","plt-to-pdf"):
        svg=Path("drawing.svg")
        run([os.getenv("CAD_DRAWING_PYTHON",sys.executable),str(HERE/"drawing.py"),
             "hpgl" if slug=="plt-to-pdf" else "dxf",str(src),str(svg)])
        if slug=="dxf-to-svg": shutil.copyfile(svg,out)
        else: run(["inkscape",str(svg),"--export-area-drawing","--export-type=pdf","--export-filename="+str(out)])
        return {}
    if slug=="obj-to-skp":
        run([os.getenv("OPENSKP_PYTHON","/opt/openskp/bin/python"),str(HERE/"obj_skp.py"),str(src),str(out),"--unit-mm",str({"mm":1,"inch":25.4,"metre":1000}[units])]); return {}
    if slug=="prt-to-step":
        adapter=os.environ.get("PRT_TO_STEP")
        if not adapter: raise ValueError("The native PRT reader has not been installed.")
        run([adapter,str(src.resolve()),str(out.resolve())])
        if b"ISO-10303-21" not in out.open("rb").read(256): raise ValueError("The PRT reader did not produce a STEP exchange file.")
        return {}
    raise ValueError("Unknown conversion.")


if __name__=="__main__":
    try:
        info=convert(sys.argv[1],Path(sys.argv[2]),Path(sys.argv[3]),sys.argv[4],sys.argv[5])
        Path("result.json").write_text(json.dumps(info,allow_nan=False))
    except Exception as err:
        message=str(err) if isinstance(err,ValueError) else "The conversion engine could not read or export this file. Check the source format and version."
        Path("error.txt").write_text(message[:300]); sys.exit(1)
