import io
import os
from pathlib import Path
import unittest

from flask import Flask
from PIL import Image, ImageCms

from color_backend import color_api, DEFAULT_PROFILE


class ColorApiTests(unittest.TestCase):
    def setUp(self):
        app = Flask(__name__)
        app.register_blueprint(color_api)
        self.client = app.test_client()

    def upload(self, slug, files):
        return self.client.post("/api/color/" + slug, data=files)

    def image(self, mode="RGB", size=(17, 13), **kwargs):
        stream = io.BytesIO()
        Image.new(mode, size).save(stream, "PNG", **kwargs)
        stream.seek(0)
        return stream

    def test_inspects_rgb_and_dimensions(self):
        result = self.upload("cmyk-checker", {"file": (self.image(), "sample.png")})
        self.assertEqual(result.status_code, 200)
        self.assertEqual(result.json["Dimensions"], "17 × 13 pixels")
        self.assertEqual(result.json["CMYK channels"], "No")

    def test_pdf_reports_marks_separately_from_output_intent(self):
        from pypdf import PdfWriter
        from pypdf.generic import NameObject, DecodedStreamObject
        writer = PdfWriter()
        page = writer.add_blank_page(100, 100)
        stream = DecodedStreamObject()
        stream.set_data(b"0 1 0 0 k 1 2 10 20 re f 1 0 0 rg 20 20 2 3 re f")
        page[NameObject("/Contents")] = writer._add_object(stream)
        buf = io.BytesIO()
        writer.write(buf)
        buf.seek(0)
        result = self.upload("pdf-cmyk-checker", {"file": (buf, "print.pdf")})
        self.assertEqual(result.status_code, 200)
        self.assertEqual(result.json["Detected painting colors"], "CMYK, RGB")
        self.assertEqual(result.json["PDF output intent"], "No output intent declared")

    def test_rejects_non_image_and_wrong_profile(self):
        result = self.upload("cmyk-checker", {"file": (io.BytesIO(b"wrong"), "sample.png")})
        self.assertEqual(result.status_code, 400)
        wrong = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()
        result = self.upload("rgb-to-cmyk-image-converter", {
            "file": (self.image(), "sample.png"), "profile": (io.BytesIO(wrong), "rgb.icc"),
        })
        self.assertEqual(result.status_code, 400)
        self.assertIn("CMYK output profile", result.json["error"])

    @unittest.skipUnless(Path(os.environ.get("RFC_CMYK_PROFILE", DEFAULT_PROFILE)).is_file(),
                         "requires a CMYK ICC profile")
    def test_converts_to_tiff_with_embedded_cmyk_profile(self):
        result = self.upload("rgb-to-cmyk-image-converter", {"file": (self.image("RGBA"), "sample.png")})
        self.assertEqual(result.status_code, 200)
        self.assertEqual(result.mimetype, "image/tiff")
        self.assertEqual(result.headers["Cache-Control"], "no-store")
        image = Image.open(io.BytesIO(result.data))
        self.assertEqual(image.size, (17, 13))
        self.assertEqual(image.mode, "CMYK")
        profile = ImageCms.ImageCmsProfile(io.BytesIO(image.info["icc_profile"]))
        self.assertEqual(profile.profile.xcolor_space.strip(), "CMYK")

if __name__ == "__main__":
    unittest.main()
