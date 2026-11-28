"""Package model-space PRC geometry as a standard PDF 3D annotation."""
import math
import zlib
import numpy as np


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
    resolution=1.5
    nx,ny=round(width*resolution),round(height*resolution)
    pixels=np.full((ny,nx),250,dtype=np.uint8)
    depths=np.full((ny,nx),np.inf)
    for face in projected:
        xyz=np.array(face)
        ab,ac=xyz[1]-xyz[0],xyz[2]-xyz[0]
        normal=np.cross(ab,ac)
        length=np.linalg.norm(normal)
        if not length: continue
        if normal[2]>0: normal=-normal
        shade=round(255*(.58+.35*max(0,np.dot(normal,[.32,.48,-.8])/length)))
        x=(width/2+(centerx-xyz[:,0])*scale)*resolution
        y=(height/2+(centery-xyz[:,1])*scale)*resolution
        x0,x1=max(0,math.floor(x.min())),min(nx,math.ceil(x.max())+1)
        y0,y1=max(0,math.floor(y.min())),min(ny,math.ceil(y.max())+1)
        if x1<=x0 or y1<=y0:continue
        det=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(det)<1e-8:continue
        yy,xx=np.ogrid[y0:y1,x0:x1]
        w0=((y[1]-y[2])*(xx+.5-x[2])+(x[2]-x[1])*(yy+.5-y[2]))/det
        w1=((y[2]-y[0])*(xx+.5-x[2])+(x[0]-x[2])*(yy+.5-y[2]))/det
        w2=1-w0-w1
        z=w0*xyz[0,2]+w1*xyz[1,2]+w2*xyz[2,2]
        local=depths[y0:y1,x0:x1]
        keep=(w0>=-1e-9)&(w1>=-1e-9)&(w2>=-1e-9)&(z<local)
        local[keep]=z[keep]
        pixels[y0:y1,x0:x1][keep]=shade
    poster=zlib.compress(pixels.tobytes())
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
        stream(f"q {width} 0 0 {height} 0 0 cm /Image Do Q".encode(),f"/Type /XObject /Subtype /Form /BBox [0 0 {width} {height}] /Resources << /XObject << /Image 10 0 R >> >>"),
        stream(poster,f"/Type /XObject /Subtype /Image /Width {nx} /Height {ny} /ColorSpace /DeviceGray /BitsPerComponent 8 /Interpolate true /Filter /FlateDecode"),
    ]
    with dest.open("wb") as f:
        f.write(b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n");offsets=[]
        for idx,body in enumerate(objects,1):
            offsets.append(f.tell());f.write(f"{idx} 0 obj\n".encode()+body+b"\nendobj\n")
        xref=f.tell();f.write(f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode())
        for off in offsets:f.write(f"{off:010d} 00000 n \n".encode())
        f.write(f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode())
