"""One bounded worker per uploaded file. Register blueprint with a Flask app."""
import json
from pathlib import Path
import subprocess
import sys

from flask import Blueprint, Response, jsonify, request

other_api = Blueprint("file_converters", __name__, url_prefix="/api/files")
MAX_INPUT = 8 * 1024 * 1024
TYPES = {
    "ics-to-csv": "text/csv",
    "eml-to-pdf": "application/pdf",
    "msg-to-eml": "message/rfc822",
    "fit-to-gpx": "application/gpx+xml",
    "pes-to-svg": "image/svg+xml",
}


@other_api.post("/<slug>")
def convert_file(slug):
    if slug not in TYPES:
        return jsonify(error="Unknown file converter."), 404
    request.max_content_length = MAX_INPUT + 256 * 1024
    uploaded = request.files.get("file")
    if uploaded is None:
        return jsonify(error="Choose a file first."), 400
    data = uploaded.stream.read(MAX_INPUT + 1)
    if not data or len(data) > MAX_INPUT:
        return jsonify(error="Choose a nonempty file up to 8 MB."), 400
    options = {k: request.form.get(k, "")[:128] for k in ("mode", "start", "end", "zone")}
    command = [sys.executable, str(Path(__file__).with_name("other_worker.py")), slug, json.dumps(options)]
    try:
        job = subprocess.run(command, input=data, capture_output=True, timeout=22, check=False)
    except subprocess.TimeoutExpired:
        return jsonify(error="Conversion took too long. Try a smaller file or shorter date range."), 422
    if job.returncode:
        if job.returncode == 3:
            return jsonify(error="The server is missing a required file conversion package."), 503
        message = "Unable to read this file. Verify its format and try again."
        if job.stderr.startswith(b"INPUT:"):
            message = job.stderr[6:600].decode("utf-8", "replace")
        return jsonify(error=message), 422
    return Response(job.stdout, mimetype=TYPES[slug], headers={
        "Cache-Control": "no-store",
        "Content-Disposition": f'attachment; filename="converted.{slug.split("-")[-1]}"',
        "X-Content-Type-Options": "nosniff",
    })
