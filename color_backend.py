"""In-memory RGB image separation and color inspection."""
import io
import json
import subprocess
import sys
import os
import warnings
from pathlib import Path

from flask import Blueprint, jsonify, request, send_file
from PIL import Image, ImageCms, ImageOps, UnidentifiedImageError

color_api = Blueprint("color_api", __name__)
IMAGE_LIMIT = 16 * 1024 * 1024
PROFILE_LIMIT = 4 * 1024 * 1024
PIXEL_LIMIT = 20_000_000
DEFAULT_PROFILE = "/usr/share/color/icc/ghostscript/default_cmyk.icc"


def read_part(name, limit):
    part = request.files.get(name)
    if part is None:
        return None
    data = part.stream.read(limit + 1)
    if len(data) > limit:
        raise ValueError(f"The {name} exceeds its size limit.")
    return data


def inspect_profile(data):
    if not data:
        return "No embedded profile"
    try:
        profile = ImageCms.ImageCmsProfile(io.BytesIO(data))
        return ImageCms.getProfileDescription(profile).strip() or "Embedded, unnamed profile"
    except (ValueError, OSError, ImageCms.PyCMSError):
        return "Embedded profile could not be read"


def convert_image(image, profile_data):
    if getattr(image, "n_frames", 1) != 1:
        raise ValueError("Choose a single-image file; export each page separately.")
    if image.mode not in ("RGB", "RGBA", "P", "L", "LA"):
        raise ValueError("Choose an RGB, grayscale or indexed image for separation.")
    icc = image.info.get("icc_profile")
    dpi = image.info.get("dpi")
    image = ImageOps.exif_transpose(image)
    if "A" in image.getbands() or "transparency" in image.info:
        rgba = image.convert("RGBA")
        original_mode = image.mode
        image = Image.new("RGB", rgba.size, "white")
        image.paste(rgba, mask=rgba.getchannel("A"))
        if original_mode == "LA" and icc:
            image = image.convert("L")
    elif image.mode != "L" or not icc:
        image = image.convert("RGB")
    src = ImageCms.ImageCmsProfile(io.BytesIO(icc)) if icc else ImageCms.createProfile("sRGB")
    if profile_data is None:
        path = Path(os.environ.get("RFC_CMYK_PROFILE", DEFAULT_PROFILE))
        if not path.is_file():
            raise RuntimeError("The server default profile is unavailable. Choose your printer’s ICC profile.")
        profile_data = path.read_bytes()
    dest = ImageCms.ImageCmsProfile(io.BytesIO(profile_data))
    if dest.profile.xcolor_space.strip() != "CMYK":
        raise ValueError("Choose a CMYK output profile. The supplied profile uses another color space.")
    converted = ImageCms.profileToProfile(image, src, dest, outputMode="CMYK", renderingIntent=1)
    out = io.BytesIO()
    options = {"dpi": dpi} if isinstance(dpi, (tuple, list)) and len(dpi) == 2 else {}
    converted.save(out, "TIFF", compression="tiff_lzw", icc_profile=profile_data, **options)
    out.seek(0)
    return out


@color_api.post("/api/color/<slug>")
def color_request(slug):
    if slug not in ("cmyk-checker", "pdf-cmyk-checker", "rgb-to-cmyk-image-converter"):
        return jsonify(error="Unknown image tool."), 404
    if request.content_length and request.content_length > IMAGE_LIMIT + PROFILE_LIMIT + 256 * 1024:
        return jsonify(error="The request exceeds the file size limit."), 413
    try:
        data = read_part("file", IMAGE_LIMIT)
        if not data:
            raise ValueError("Choose a file before starting.")
        if slug == "pdf-cmyk-checker":
            try:
                proc = subprocess.run([sys.executable, str(Path(__file__).with_name("pdf_colors.py"))], input=data, capture_output=True, timeout=14)
                payload = json.loads(proc.stdout) if proc.stdout else {"error": "The PDF exceeded the inspection limits."}
            except (subprocess.TimeoutExpired, ValueError):
                return jsonify(error="The PDF exceeded the inspection limits."), 400
            return jsonify(payload), 400 if proc.returncode else 200
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(io.BytesIO(data), formats=["JPEG", "PNG", "TIFF"]) as image:
                if image.width * image.height > PIXEL_LIMIT:
                    raise ValueError("This image exceeds the 20-megapixel limit.")
                if slug == "cmyk-checker":
                    return jsonify({"Format": image.format, "Color mode": image.mode,
                                    "CMYK channels": "Yes" if image.mode == "CMYK" else "No",
                                    "Dimensions": f"{image.width} × {image.height} pixels",
                                    "Frames": getattr(image, "n_frames", 1),
                                    "ICC profile": inspect_profile(image.info.get("icc_profile"))})
                output = convert_image(image, read_part("profile", PROFILE_LIMIT))
        response = send_file(output, mimetype="image/tiff", as_attachment=True, download_name="image-cmyk.tif")
        response.headers["Cache-Control"] = "no-store"
        return response
    except (Image.DecompressionBombError, Image.DecompressionBombWarning):
        return jsonify(error="This image exceeds the pixel limit."), 413
    except UnidentifiedImageError:
        return jsonify(error="This is not a readable JPEG, PNG or TIFF file."), 400
    except ValueError as error:
        return jsonify(error=str(error)), 400
    except (ImageCms.PyCMSError, OSError, SyntaxError, OverflowError):
        return jsonify(error="The image or ICC profile could not be read. Check the original file."), 400
    except RuntimeError as error:
        return jsonify(error=str(error)), 503
