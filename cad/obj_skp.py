"""Translate single-file Wavefront OBJ geometry using OpenSKP."""
import math
from pathlib import Path
import sys
from openskp import create


def convert(source, dest, unit_mm):
    vertices=[]
    model=create()
    faces=0
    for line_no,raw in enumerate(source.read_text(encoding="utf-8-sig").splitlines(),1):
        fields=raw.partition("#")[0].split()
        if not fields: continue
        if fields[0]=="v":
            point=tuple(float(x)*unit_mm for x in fields[1:4])
            if len(point)!=3 or not all(map(math.isfinite,point)):
                raise ValueError(f"Invalid vertex on line {line_no}.")
            vertices.append(point)
            if len(vertices)>250_000: raise ValueError("Too many vertices.")
        elif fields[0]=="f":
            indices=[]
            for field in fields[1:]:
                idx=int(field.split("/")[0])
                pos=idx-1 if idx>0 else len(vertices)+idx
                if not idx or not 0<=pos<len(vertices):
                    raise ValueError(f"Invalid vertex index on line {line_no}.")
                indices.append(pos)
            if len(indices)<3 or len(indices)>4096:
                raise ValueError(f"Invalid polygon on line {line_no}.")
            face=[vertices[pos] for pos in indices]
            if len(set(face))<3: continue
            model.add_face(face,auto_triangulate=True)
            faces+=1
            if faces>500_000:raise ValueError("Too many mesh faces.")
    if not faces: raise ValueError("No nondegenerate faces in the OBJ.")
    model.save(str(dest))
    if dest.stat().st_size<100:raise ValueError("No SketchUp geometry was written.")


if __name__=="__main__":
    convert(Path(sys.argv[1]),Path(sys.argv[2]),float(sys.argv[4]))
