"""Loopback CAD conversion server. See cad/README.md for runtime dependencies."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import BoundedSemaphore
from urllib.parse import urlsplit, parse_qs
import json
import os
import shutil
import signal
import subprocess
import sys
import time

HERE=Path(__file__).resolve().parent
MAX_INPUT=20_000_000
SLOTS=BoundedSemaphore(max(1,min(2,int(os.getenv('CAD_SLOTS','2')))))
TOOLS={
    "step-to-preview":("step","json"),"step-to-stl":("step","stl"),"step-to-obj":("step","obj"),"step-to-3d-pdf":("step","pdf"),
    "3mf-to-stl":("3mf","stl"),"iges-to-step":("iges","step"),"prt-to-step":("prt","step"),
    "dxf-to-svg":("dxf","svg"),"dxf-to-pdf":("dxf","pdf"),"plt-to-pdf":("hpgl","pdf"),
    "obj-to-skp":("obj","skp"),
}


def available(slug):
    if slug=="prt-to-step": return bool(shutil.which(os.getenv("PRT_TO_STEP","")))
    if slug=="obj-to-skp": return bool(shutil.which(os.getenv("OPENSKP_PYTHON","/opt/openskp/bin/python")))
    if slug=="3mf-to-stl": return True
    if slug.startswith(("dxf-","plt-")):
        return bool(shutil.which("inkscape")) and bool(shutil.which(os.getenv("CAD_DRAWING_PYTHON",sys.executable)))
    fc=Path(os.getenv("FREECAD_LIB","/usr/lib/freecad/lib"),"FreeCAD.so").is_file()
    return fc and (slug!="step-to-3d-pdf" or bool(shutil.which("asy")))


class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass  # Keep request paths and filenames out of logs.
    def reply(self,status,payload):
        body=json.dumps(payload).encode()
        self.send_response(status); self.send_header("Content-Type","application/json")
        self.send_header("Content-Length",str(len(body))); self.send_header("Cache-Control","no-store")
        self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        if urlsplit(self.path).path!="/api/cad/status":return self.reply(404,{"error":"Unknown endpoint."})
        self.reply(200,{key:available(key) for key in TOOLS})
    def do_POST(self):
        request=urlsplit(self.path)
        slug=request.path.removeprefix("/api/cad/")
        if slug not in TOOLS:return self.reply(404,{"error":"Unknown converter."})
        if not available(slug):return self.reply(503,{"error":"This installation does not have the required CAD engine."})
        try: size=int(self.headers.get("Content-Length","0"))
        except ValueError:size=0
        if size<=0 or size>MAX_INPUT:return self.reply(413,{"error":"Choose a nonempty file of 20 MB or less."})
        params=parse_qs(request.query)
        quality=params.get("quality",["standard"])[0];units=params.get("units",["mm"])[0]
        if quality not in ("draft","standard","fine") or units not in ("mm","inch","metre","auto"):return self.reply(400,{"error":"Unsupported units or quality."})
        if slug=="obj-to-skp" and units not in ("mm","inch","metre"):return self.reply(400,{"error":"Select the OBJ source unit."})
        if not SLOTS.acquire(False):return self.reply(429,{"error":"Conversion capacity is busy. Try again shortly."})
        try:
            with TemporaryDirectory(prefix="rfc-cad-") as folder: self.convert(Path(folder),slug,size,quality,units)
        except (ConnectionError, TimeoutError):pass
        finally:SLOTS.release()
    def event(self,**fields):
        self.wfile.write(json.dumps(fields,allow_nan=False).encode()+b"\n"); self.wfile.flush()
    def convert(self,folder,slug,size,quality,units):
        ext,target=TOOLS[slug];src=folder/("source."+ext);out=folder/("output."+target)
        self.connection.settimeout(30)
        with src.open("wb") as f:
            while size:
                chunk=self.rfile.read(min(size,65536))
                if not chunk:return self.reply(400,{"error":"The upload was interrupted."})
                f.write(chunk);size-=len(chunk)
        self.send_response(200);self.send_header("Content-Type","application/octet-stream")
        self.send_header("Cache-Control","no-store");self.send_header("X-Accel-Buffering","no");self.end_headers()
        phase="Parsing STEP geometry" if ext=="step" else "Reading "+ext.upper()+" geometry"
        self.event(stage=phase)
        cmd=["prlimit","--cpu=110","--as=3221225472","--fsize=100663296","--nofile=160","--",sys.executable,str(HERE/"worker.py"),slug,str(src),str(out),quality,units]
        env={**os.environ,"HOME":str(folder),"TMPDIR":str(folder),"QT_QPA_PLATFORM":"offscreen","OPENBLAS_NUM_THREADS":"1","OMP_NUM_THREADS":"1","XDG_CACHE_HOME":str(folder),"TEXMFOUTPUT":str(folder)}
        proc=subprocess.Popen(cmd,cwd=folder,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)
        try:
            started=time.monotonic()
            while proc.poll() is None:
                if time.monotonic()-started>120:
                    self.event(error="The conversion exceeded two minutes. Try a smaller assembly or draft quality.");return
                signalfile=folder/"phase.txt"
                if signalfile.is_file() and (new:=signalfile.read_text()) and new!=phase:
                    phase=new;self.event(stage=phase)
                time.sleep(0.12)
            if proc.returncode or not out.is_file() or not out.stat().st_size:
                detail=folder/"error.txt"
                self.event(error=detail.read_text() if detail.is_file() else "Conversion stopped at the resource limit. Try a smaller model.");return
            meta=json.loads((folder/"result.json").read_text())
            self.event(ready=True,size=out.stat().st_size,metadata=meta)
            with out.open("rb") as f:shutil.copyfileobj(f,self.wfile,65536)
        finally:
            try:os.killpg(proc.pid,signal.SIGKILL)
            except ProcessLookupError: pass
            proc.wait()


if __name__=="__main__":
    ThreadingHTTPServer((os.getenv("CAD_BIND","127.0.0.1"),int(os.getenv("CAD_PORT","9172"))),Handler).serve_forever()
