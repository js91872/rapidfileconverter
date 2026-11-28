import csv
from email import policy
from email.parser import BytesParser
from io import BytesIO, StringIO
from struct import pack
import unittest
from xml.etree import ElementTree as ET

from extract_msg.ole_writer import OleWriter
from fitdecode.utils import compute_crc
from flask import Flask
from pyembroidery import EmbPattern

from other_api import other_api


class FileConversions(unittest.TestCase):
    def setUp(self):
        app = Flask(__name__)
        app.register_blueprint(other_api)
        self.client = app.test_client()

    def convert(self, slug, raw, **options):
        response = self.client.post("/api/files/" + slug, data={
            "file": (BytesIO(raw), "fixture"), **options})
        self.assertEqual(response.status_code, 200, response.data[:180])
        return response.data

    def test_calendar_exclusion_and_zone(self):
        calendar = "\r\n".join([
            "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//fixture//EN", "BEGIN:VEVENT",
            "UID:daily", "DTSTAMP:20260101T090000Z", "DTSTART:20260101T090000Z",
            "DURATION:PT1H", "SUMMARY:Planning", "RRULE:FREQ=DAILY;COUNT=4",
            "EXDATE:20260102T090000Z", "END:VEVENT", "END:VCALENDAR", "",
        ])
        data = self.convert("ics-to-csv", calendar.encode(), mode="occurrences",
                            zone="Asia/Kolkata", start="2026-01-01", end="2026-01-04")
        rows = list(csv.DictReader(StringIO(data.decode("utf-8-sig"))))
        self.assertEqual([r["Start"] for r in rows], [
            "2026-01-01T14:30:00+05:30", "2026-01-03T14:30:00+05:30",
            "2026-01-04T14:30:00+05:30",
        ])

    def test_outlook_without_transport_headers(self):
        message = OleWriter()
        message.addEntry("__properties_version1.0", data=bytes(32) + pack("<IIQ", 0x340D0003, 0, 0x40000))
        for key, value in [("001A", "IPM.Note"), ("0037", "Fixture subject"), ("1000", "Review this drawing")]:
            message.addEntry("__substg1.0_" + key + "001F", data=value.encode("utf-16-le"))
        data = BytesIO()
        message.write(data)
        out = BytesParser(policy=policy.default).parsebytes(self.convert("msg-to-eml", data.getvalue()))
        self.assertEqual(out["Subject"], "Fixture subject")
        self.assertIn("Review this drawing", out.get_body(preferencelist=("plain",)).get_content())
        self.assertTrue(self.convert("eml-to-pdf", out.as_bytes()).startswith(b"%PDF"))

    def test_fit_semicircle_units(self):
        # A FIT 'record' definition with signed int32 latitude and longitude.
        definition = bytes([0x40, 0, 0]) + pack("<H", 20) + bytes([2, 0, 4, 0x85, 1, 4, 0x85])
        records = definition + bytes([0]) + pack("<ii", 2**29, 2**30)
        header = pack("<BBHI4s", 12, 0x10, 100, len(records), b".FIT")
        activity = header + records + pack("<H", compute_crc(header + records))
        point = ET.fromstring(self.convert("fit-to-gpx", activity)).find(".//{*}trkpt")
        self.assertEqual(point.attrib, {"lat": "45.00000000", "lon": "90.00000000"})

    def test_pes_stitch_paths(self):
        pattern = EmbPattern()
        pattern.add_thread("red")
        pattern.stitch(10, 20)
        pattern.stitch(10, 0)
        pattern.end()
        source = BytesIO()
        EmbPattern.write_pes(pattern, source)
        root = ET.fromstring(self.convert("pes-to-svg", source.getvalue()))
        self.assertIsNotNone(root.find(".//{*}path"))


if __name__ == "__main__":
    unittest.main()
