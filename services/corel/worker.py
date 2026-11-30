"""Same-origin CorelDRAW artwork conversion API. Run in the supplied sandbox."""
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import parse_qs
import io
import json
import os
import re
import shutil
import signal
import subprocess
import zipfile
from PIL import Image, ImageChops

MAX_INPUT = 20 * 1024 * 1024
MAX_OUTPUT = 64 * 1024 * 1024
FORMATS = {
    "cdr-to-pdf": ("pdf", "application/pdf"),
    "cdr-to-png": ("png", "image/png"),
    "cdr-viewer": ("png", "image/png"),
    "cdr-to-svg": ("svg", "image/svg+xml"),
    "cdr-to-ai": ("ai", "application/postscript"),
    "pdf-to-cdr": ("cdr", "application/octet-stream"),
}
WRITER = os.getenv("COREL_WRITER_MODE") == "windows"


class ConversionError(Exception):
    pass


def run(args, directory, output=None):
    env = dict(os.environ, HOME=str(directory), TMPDIR=str(directory),
               XDG_CACHE_HOME=str(directory / "cache"),
               XDG_CONFIG_HOME=str(directory / "config"))
    options = {"start_new_session": True} if os.name == "posix" else {}
    with subprocess.Popen(args, cwd=directory, env=env, stdin=subprocess.DEVNULL,
                          stdout=output or subprocess.PIPE, stderr=subprocess.DEVNULL, **options) as process:
        try:
            data, _ = process.communicate(timeout=55)
        except subprocess.TimeoutExpired:
            if os.name == "posix":
                os.killpg(process.pid, signal.SIGKILL)
            else:
                process.kill()
            process.wait()
            raise ConversionError("This drawing exceeded the processing time limit.")
        if process.returncode:
            raise ConversionError("The drawing engine could not read this file. Try saving a fresh copy from the original application.")
        return data


def main_pdf(directory, source):
    profile = (directory / "lo-profile").as_uri()
    run(["soffice", "-env:UserInstallation=" + profile, "--headless", "--nologo",
         "--nodefault", "--norestore", "--convert-to", "pdf:draw_pdf_Export", "--outdir",
         str(directory), str(source)], directory)
    pdf = directory / "source.pdf"
    if not pdf.is_file() or pdf.stat().st_size > MAX_OUTPUT:
        raise ConversionError("A printable PDF could not be produced within the output size limit.")
    return pdf


def render_page(directory, pdf, slug, page, pixels):
    info = run(["pdfinfo", str(pdf)], directory)
    match = re.search(rb"^Pages:\s+(\d+)", info, re.M)
    if not match:
        raise ConversionError("The page count could not be read.")
    count = int(match[1])
    if slug == "cdr-to-pdf":
        return pdf, count
    if page > count:
        raise ConversionError(f"The drawing contains {count} page(s). Choose a page within that range.")
    extent = ["-f", str(page), "-l", str(page)]
    output = directory / ("export." + FORMATS[slug][0])
    if slug in {"cdr-to-png", "cdr-viewer"}:
        run(["pdftocairo", "-png", "-singlefile", "-transp", "-scale-to", str(pixels),
             *extent, str(pdf), str(output.with_suffix(""))], directory)
    elif slug == "cdr-to-svg":
        run(["pdftocairo", "-svg", *extent, str(pdf), str(output)], directory)
    else:
        listing = run(["pdfimages", "-list", *extent, str(pdf)], directory)
        if any(re.match(rb"^\s*\d+\s+\d+\s+", line) for line in listing.splitlines()):
            raise ConversionError("This page contains bitmap artwork. Choose PDF or SVG to keep those images.")
        eps = directory / "page.eps"
        run(["pdftops", "-eps", *extent, str(pdf), str(eps)], directory)
        with output.open("wb") as out:
            run(["gs", "-q", "-dSAFER", "-dBATCH", "-dNOPAUSE", "-dNODISPLAY",
                 "ps2ai.ps", str(eps)], directory, out)
        if b"Adobe_Illustrator" not in output.read_bytes()[:4096]:
            raise ConversionError("The Illustrator export did not contain a valid AI header.")
    return output, count


def validate_cdr(path):
    with path.open("rb") as stream:
        head = stream.read(12)
    if head[:4] in (b"RIFF", b"RIFX") and head[8:11].upper() == b"CDR":
        return
    if zipfile.is_zipfile(path):
        with zipfile.ZipFile(path) as archive:
            entries = archive.infolist()
            if len(entries) > 5000 or sum(e.file_size for e in entries) > 192 * 1024 * 1024:
                raise ConversionError("This CDR expands beyond 192 MiB or contains too many internal files. Save a smaller drawing, split its pages in CorelDRAW, or export locally. A small upload can still require substantial memory.")
            if any(e.filename.lower() in ("content/riffdata.cdr", "content/root.dat") for e in entries):
                return
    raise ConversionError("This file does not contain a supported CorelDRAW drawing.")



def layout_warning(directory, source, pdf, page):
    """Compare page-scale shapes; differences in print profiles alone are common."""
    if not zipfile.is_zipfile(source):
        return None
    with zipfile.ZipFile(source) as archive:
        name = f"previews/page{page}.png"
        try:
            item = archive.getinfo(name)
        except KeyError:
            return None
        if not 24 <= item.file_size <= 4 * 1024 * 1024:
            return None
        thumbnail = archive.read(item)
    check = directory / "layout"
    run(["pdftocairo", "-png", "-singlefile", "-scale-to", "256",
         "-f", str(page), "-l", str(page), str(pdf), str(check)], directory)
    reduced = []
    for image_source in (io.BytesIO(thumbnail), check.with_suffix(".png")):
        try:
            with Image.open(image_source) as image:
                if image.width > 4096 or image.height > 4096:
                    return None
                rgba = image.convert("RGBA")
                white = Image.new("RGB", rgba.size, "white")
                white.paste(rgba, mask=rgba.getchannel("A"))
                reduced.append(white.resize((32, 32), Image.Resampling.BOX))
        except (OSError, Image.DecompressionBombError):
            return None
    difference = ImageChops.difference(*reduced)
    pixels = list(difference.getdata())
    if sum(max(pixel) > 60 for pixel in pixels) > 0.12 * len(pixels):
        return f"The rendered layout of page {page} differs from its saved CorelDRAW preview. Inspect the artwork before using it."
    return None

def integer(query, key, fallback, maximum):
    value = query.get(key, [str(fallback)])[0]
    if not value.isascii() or not value.isdecimal() or len(value) > 5 or not 1 <= int(value) <= maximum:
        raise ConversionError(f"Choose a valid {key} between 1 and {maximum}.")
    return int(value)


def api(environ, start_response):
    headers = [("Cache-Control", "no-store"), ("X-Content-Type-Options", "nosniff")]
    def reply(status, body, kind="application/json", extras=()):
        data = json.dumps(body).encode() if kind == "application/json" else body
        start_response(status, [*headers, ("Content-Type", kind), ("Content-Length", str(len(data))), *extras])
        return [data]
    path = environ.get("PATH_INFO", "").split("/")
    prefix = "corel-writer" if WRITER else "corel"
    if len(path) != 4 or path[1:3] != ["api", prefix]:
        return reply("404 Not Found", {"error": "Unknown conversion."})
    slug = path[-1]
    method = environ["REQUEST_METHOD"]
    available = (["pdf-to-cdr"] if WRITER and shutil.which("cscript") else
                 ([] if WRITER or not shutil.which("soffice") else [s for s in FORMATS if s != "pdf-to-cdr"]))
    if method == "GET" and slug == "capabilities":
        return reply("200 OK", {"tools": available, "maxBytes": MAX_INPUT})
    if method != "POST":
        return reply("405 Method Not Allowed", {"error": "Use POST for conversion."})
    if slug not in available:
        return reply("503 Service Unavailable", {"error": "This conversion engine is offline."})
    length_text = environ.get("CONTENT_LENGTH", "")
    if not length_text.isdigit() or len(length_text) > 10 or not 0 < int(length_text) <= MAX_INPUT:
        return reply("413 Payload Too Large", {"error": "Choose a file from 1 byte to 20 MiB."})
    try:
        with TemporaryDirectory() as temp:
            directory = Path(temp)
            length = int(length_text)
            data = environ["wsgi.input"].read(length)
            if len(data) != length:
                raise ConversionError("The upload ended before the file was complete.")
            options = parse_qs(environ.get("QUERY_STRING", ""))
            page = integer(options, "page", 1, 5000)
            pixels = integer(options, "pixels", 1600, 4096)
            warning = None
            if slug == "pdf-to-cdr":
                if b"%PDF-" not in data[:1024]:
                    raise ConversionError("Choose a PDF document.")
                source = directory / "input.pdf"
                source.write_bytes(data)
                output = directory / "input.cdr"
                run(["cscript", "//nologo", str((Path(__file__).resolve().parents[2] / "public" / "downloads" / "pdf-to-cdr.vbs")), str(source)], directory)
                if not output.exists():
                    raise ConversionError("CorelDRAW could not save the document.")
                validate_cdr(output)
                count = 0
            else:
                source = directory / "source.cdr"
                source.write_bytes(data)
                validate_cdr(source)
                pdf = main_pdf(directory, source)
                output, count = render_page(directory, pdf, slug, page, pixels)
                warning = layout_warning(directory, source, pdf, 1 if slug == "cdr-to-pdf" else page)
            if not output.is_file() or not 0 < output.stat().st_size <= MAX_OUTPUT:
                raise ConversionError("The output file is empty or exceeds 64 MiB.")
            extension, mime = FORMATS[slug]
            return reply("200 OK", output.read_bytes(), mime,
                         [("X-Page-Count", str(count)),
                          ("Content-Disposition", f'attachment; filename="drawing.{extension}"'),
                          *([("X-Drawing-Warning", warning)] if warning else [])])
    except (ConversionError, zipfile.BadZipFile) as exc:
        return reply("422 Unprocessable Entity", {"error": str(exc)})
    except OSError:
        return reply("503 Service Unavailable", {"error": "The conversion worker is temporarily unavailable."})
