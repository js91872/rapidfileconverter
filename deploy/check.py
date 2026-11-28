"""Check the deployed gateway and an actual STEP-to-3D-PDF round trip."""
import argparse
import json
from pathlib import Path
from urllib.request import Request, urlopen

parser = argparse.ArgumentParser()
parser.add_argument("base", nargs="?", default="http://127.0.0.1:3172")
base = parser.parse_args().base.rstrip("/")
with urlopen(base + "/api/cad/status", timeout=10) as response:
    cad = json.load(response)
if not cad.get("step-to-3d-pdf"):
    raise SystemExit("STEP to 3D PDF engine is unavailable.")
with urlopen(base + "/api/corel/capabilities", timeout=10) as response:
    if "cdr-to-pdf" not in json.load(response)["tools"]:
        raise SystemExit("CDR reader is unavailable.")
sample = Path(__file__).resolve().parents[1] / "public/samples/clevis-bracket.step"
request = Request(base + "/api/cad/step-to-3d-pdf?units=mm&quality=draft",
                  data=sample.read_bytes(), headers={"Content-Type": "application/octet-stream"})
with urlopen(request, timeout=160) as response:
    while True:
        event = json.loads(response.readline())
        if "error" in event:
            raise SystemExit(event["error"])
        if event.get("ready"):
            break
    pdf = response.read()
if len(pdf) != event["size"] or not pdf.startswith(b"%PDF-") or b"/PRC" not in pdf:
    raise SystemExit("The returned document failed the PRC-in-PDF check.")
dimensions = event["metadata"]["dimensions"]
if any(abs(x-y) > 0.05 for x, y in zip(dimensions, [64, 40, 49], strict=True)):
    raise SystemExit(f"Unexpected sample dimensions: {dimensions}")
print(f"Verified PRC PDF ({len(pdf)} bytes), bracket dimensions {dimensions} mm and Corel reader.")
