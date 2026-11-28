"""Package model-space PRC geometry as a standard PDF 3D annotation."""
import math
import zlib


def normalize(values):
    length=math.hypot(*values)
    return [x/length for x in values]


def stream(data, attributes=""):
    return f"<< {attributes} /Length {len(data)} >>\nstream\n".encode()+data+b"\nendstream"


def embed_prc(dest,prc,center,dims,triangles):
    if not prc.startswith(b"PRC"):raise ValueError("The 3D compiler did not produce PRC geometry.")
    view=normalize([-1.65,2.2,-1.4])
    up=normalize([-view[2]*view[0],-view[2]*view[1],1-view[2]*view[2]])
    left=[up[1]*view[2]-up[2]*view[1],up[2]*view[0]-up[0]*view[2],up[0]*view[1]-up[1]*view[0]]
    diag=max(math.hypot(*dims),0.001);distance=diag*1.9
    camera=[center[i]-distance*view[i] for i in range(3)]
    matrix=" ".join(f"{n:.9f}" for n in [*left,*up,*view,*camera])
    projected=[]
    for face in triangles:
        pts=[]
        for p in face:
            delta=[v-c for v,c in zip(p,center)]
            pts.append(tuple(sum(v*a for v,a in zip(delta,axis)) for axis in (left,up,view)))
        projected.append(pts)
    width,height=528,414
    minx=min(p[0] for f in projected for p in f);maxx=max(p[0] for f in projected for p in f)
    miny=min(p[1] for f in projected for p in f);maxy=max(p[1] for f in projected for p in f)
    scale=min((width-35)/max(maxx-minx,.001),(height-35)/max(maxy-miny,.001))
    centerx=(minx+maxx)/2;centery=(miny+maxy)/2
    ops=[f"0.98 g 0 0 {width} {height} re f 0.36 G 0.28 w 1 j"]
    for face in sorted(projected,key=lambda f:-sum(p[2] for p in f)):
        a,b,c=face
        ab=[x-y for x,y in zip(b,a)];ac=[x-y for x,y in zip(c,a)]
        nx,ny,nz=ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]
        n=math.hypot(nx,ny,nz) or 1
        shade=.6+.32*abs((nx*.3+ny*.5+nz*.8)/n)
        ops.append(f"{shade:.3f} g")
        for j,(x,y,_) in enumerate(face):
            ops.append(f"{(centerx-x)*scale+width/2:.2f} {(y-centery)*scale+height/2:.2f} "+("m" if j==0 else "l"))
        ops.append("h B")
    poster=zlib.compress("\n".join(ops).encode())
    info=" x ".join(f"{v:.3f}".rstrip("0").rstrip(".") for v in dims)+" mm"
    page=("0.75 0.10 0.12 rg 42 721 38 3 re f "
          "0.1 g BT /F1 23 Tf 42 679 Td (STEP model review) Tj ET "
          "BT /F1 11 Tf 42 652 Td (Bounding box: "+info+") Tj ET "
          "q 1 0 0 1 42 195 cm /Poster Do Q "
          "BT /F1 11 Tf 42 156 Td (Open this file in a 3D-capable PDF reader and activate the model to rotate it.) Tj ET "
          "BT /F1 9 Tf 42 134 Td (The illustration remains available in viewers that display only the page.) Tj ET "
          "BT /F1 10 Tf 42 62 Td (Rapid File Converter) Tj ET")
    objects=[
        b"<< /Type /Catalog /Pages 2 0 R /Extensions << /ADBE << /BaseVersion /1.7 /ExtensionLevel 3 >> >> >>",
        b"<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> /XObject << /Poster 9 0 R >> >> /Annots [6 0 R] >>",
        stream(page.encode()),b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Annot /Subtype /3D /Rect [42 195 570 609] /F 4 /Contents (Activate the interactive model) /3DD 7 0 R /3DV 8 0 R /3DA << /A /XA /AIS /L /D /PI /DIS /I /TB true >> /AP << /N 9 0 R >> >>",
        stream(prc,"/Type /3D /Subtype /PRC /VA [8 0 R] /DV 8 0 R"),
        (f"<< /Type /3DView /XN (Isometric) /IN (Isometric) /MS /M /C2W [{matrix}] /CO {distance:.9f} /P << /Subtype /P /FOV 36 /PS /Min >> /LS << /Type /3DLightingScheme /Subtype /CAD >> /RM << /Type /3DRenderMode /Subtype /Solid >> >>").encode(),
        stream(poster,f"/Type /XObject /Subtype /Form /BBox [0 0 {width} {height}] /Resources << >> /Filter /FlateDecode"),
    ]
    with dest.open("wb") as f:
        f.write(b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n");offsets=[]
        for idx,body in enumerate(objects,1):
            offsets.append(f.tell());f.write(f"{idx} 0 obj\n".encode()+body+b"\nendobj\n")
        xref=f.tell();f.write(f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode())
        for off in offsets:f.write(f"{off:010d} 00000 n \n".encode())
        f.write(f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode())
