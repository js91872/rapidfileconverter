## CAD service

The web server forwards `/api/cad/` to this service. The Compose image provides
FreeCAD/Open CASCADE, Asymptote for PRC geometry and a PDF wrapper with a shaded static poster, ezdxf, Inkscape
and OpenSKP. The service listens on loopback by default. Compose sets CAD_BIND
for its private bridge. Never expose the worker port directly.

Requests have a 20 MB input limit, two conversion slots, a 120-second worker
timeout and process limits. Each request writes to a private temporary
directory and removes it in the request cleanup path. The container uses a
temporary memory-backed directory for uploads. Nothing is added to GitHub.

### Native PRT

PRT is a vendor-specific input. Supply a licensed Creo/NX reader as an
executable adapter through a read-only mount in the CAD container and set
`PRT_TO_STEP` to its absolute path. The service calls the adapter with exactly
two absolute paths (input PRT and output STEP). The process must return zero
only on success. Confirm the supported vendor and release against sample parts
before exposing it. Without the adapter the tool reports that native PRT
conversion is unavailable and does not accept uploads.

### CAD engine checks

Run `python3 cad/check.py` with a system FreeCAD Python installation.
Set `CAD_DRAWING_PYTHON` to an interpreter with ezdxf 1.4.5 and its drawing
dependencies. In the image use `/opt/cad/bin/python`. The checks use generated
geometry and report missing optional runtimes. Verify exported PDFs in desktop
Acrobat and SKP files in SketchUp on the release host.
