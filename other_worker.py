"""Conversion routines. Input stays in memory. Workers exit after each response."""
from datetime import date, datetime, timedelta, timezone
from email import policy
from email.parser import BytesParser
from html import escape
from html.parser import HTMLParser
from io import BytesIO, StringIO
import csv
import json
import math
import re
import sys
from xml.etree import ElementTree as ET
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


class FileProblem(ValueError):
    pass


def safe_cell(value):
    text = str(value or "")
    return "'" + text if re.match(r"^\s*[=@+\-\t\r]", text) else text


def calendar_csv(raw, options):
    from icalendar import Calendar
    import recurring_ical_events
    try:
        zone = ZoneInfo(options.get("zone") or "UTC")
    except (ZoneInfoNotFoundError, ValueError):
        raise FileProblem("Use a time zone such as Asia/Kolkata or America/Toronto.")
    cal = Calendar.from_ical(raw)
    if cal.name != "VCALENDAR":
        raise FileProblem("The file must contain an iCalendar VCALENDAR.")
    mode = options.get("mode") or "series"
    if mode == "occurrences":
        try:
            start, end = (date.fromisoformat(options[k]) for k in ("start", "end"))
        except (ValueError, KeyError):
            raise FileProblem("Select both dates for the occurrence range.")
        if not 0 <= (end - start).days <= 366:
            raise FileProblem("Select an occurrence range of up to one year.")
        # The recurrence engine accepts an inclusive interval; use local date boundaries.
        first = datetime.combine(start, datetime.min.time(), zone)
        last = datetime.combine(end + timedelta(days=1), datetime.min.time(), zone) - timedelta(microseconds=1)
        events = recurring_ical_events.of(cal).between(first, last)
    elif mode == "series":
        events = [e for e in cal.walk("VEVENT") if not e.get("RECURRENCE-ID")]
    else:
        raise FileProblem("Select Series or Occurrences.")
    def when(item):
        if isinstance(item, datetime):
            if item.tzinfo is None:
                item = item.replace(tzinfo=zone)
            return item.astimezone(zone).isoformat()
        return item.isoformat() if isinstance(item, date) else ""
    output = StringIO(); writer = csv.writer(output)
    writer.writerow(["Title", "Start", "End (exclusive)", "All day", "Location", "Description", "UID", "Recurrence rule"])
    count = 0
    for event in events:
        if str(event.get("STATUS", "")).upper() == "CANCELLED" or not event.get("DTSTART"):
            continue
        start_at = event.decoded("DTSTART")
        end_at = event.decoded("DTEND") if event.get("DTEND") else None
        if end_at is None:
            duration = event.decoded("DURATION") if event.get("DURATION") else (
                timedelta(0) if isinstance(start_at, datetime) else timedelta(days=1))
            end_at = start_at + duration
        rule = event.get("RRULE")
        writer.writerow([safe_cell(event.get("SUMMARY")), when(start_at), when(end_at),
                         "No" if isinstance(start_at, datetime) else "Yes", safe_cell(event.get("LOCATION")),
                         safe_cell(event.get("DESCRIPTION")), safe_cell(event.get("UID")),
                         rule.to_ical().decode() if rule else ""])
        count += 1
        if count > 50000:
            raise FileProblem("More than 50,000 events match; choose a shorter date range.")
    if not count:
        raise FileProblem("No events matched. Check the date range and calendar contents.")
    return output.getvalue().encode("utf-8-sig")


def fit_gpx(raw, _options):
    import fitdecode
    if raw[8:12] != b".FIT":
        raise FileProblem("This file does not have a FIT activity header.")
    root = ET.Element("gpx", version="1.1", creator="Rapid File Converter",
                      xmlns="http://www.topografix.com/GPX/1/1")
    track = ET.SubElement(root, "trk"); segment = ET.SubElement(track, "trkseg"); count = 0
    with fitdecode.FitReader(BytesIO(raw), check_crc=fitdecode.CrcCheck.RAISE,
                             error_handling=fitdecode.ErrorHandling.RAISE) as reader:
        for frame in reader:
            if not isinstance(frame, fitdecode.FitDataMessage) or frame.name != "record":
                continue
            lat = frame.get_value("position_lat", raw_value=True, fallback=None)
            lon = frame.get_value("position_long", raw_value=True, fallback=None)
            if lat is None or lon is None:
                continue
            lat, lon = lat * 180 / 2**31, lon * 180 / 2**31
            if not (-90 <= lat <= 90 and -180 <= lon <= 180):
                continue
            pt = ET.SubElement(segment, "trkpt", lat=f"{lat:.8f}", lon=f"{lon:.8f}")
            alt = frame.get_value("enhanced_altitude", fallback=None)
            if alt is None:
                alt = frame.get_value("altitude", fallback=None)
            if alt is not None and math.isfinite(alt): ET.SubElement(pt, "ele").text = str(alt)
            time = frame.get_value("timestamp", fallback=None)
            if isinstance(time, datetime):
                if time.tzinfo is None: time = time.replace(tzinfo=timezone.utc)
                ET.SubElement(pt, "time").text = time.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
            count += 1
    if not count: raise FileProblem("There are no recorded GPS points in this activity.")
    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def pes_svg(raw, _options):
    from pyembroidery import EmbPattern
    if not raw.startswith(b"#PES"):
        raise FileProblem("This file does not have a PES embroidery header.")
    pattern = EmbPattern.read_pes(BytesIO(raw))
    if not pattern or not pattern.count_stitch_commands(0):
        raise FileProblem("No stitch paths could be read.")
    output = BytesIO(); EmbPattern.write_svg(pattern, output)
    return output.getvalue()


def msg_eml(raw, _options):
    import extract_msg
    if not raw.startswith(bytes.fromhex("d0cf11e0a1b11ae1")):
        raise FileProblem("This file does not have an Outlook MSG container.")
    with extract_msg.openMsg(BytesIO(raw)) as msg:
        if not str(msg.classType or "").lower().startswith("ipm.note") or not hasattr(msg, "asEmailMessage"):
            raise FileProblem("Choose a mail message. Calendar, contact and task items are unsupported.")
        mail = msg.asEmailMessage()
        if not mail.get("Subject") and msg.subject:
            if "Subject" in mail: del mail["Subject"]
            mail["Subject"] = " ".join(msg.subject.splitlines())
        if not mail.get("Date") and msg.date:
            if "Date" in mail: del mail["Date"]
            mail["Date"] = msg.date
        return mail.as_bytes(policy=policy.SMTP)


class ReadableHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []; self.hidden = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "head"): self.hidden += 1
        if not self.hidden and tag in ("p", "br", "tr", "li", "div"): self.text.append("\n")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "head") and self.hidden: self.hidden -= 1

    def handle_data(self, data):
        if not self.hidden: self.text.append(data)


def eml_pdf(raw, _options):
    from pathlib import Path
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer
    msg = BytesParser(policy=policy.default).parsebytes(raw)
    if not msg.keys() or not any(header in msg for header in ("Subject", "From", "To", "Date", "Message-ID", "MIME-Version")):
        raise FileProblem("No email headers could be read. Choose a complete EML message.")
    part = msg.get_body(preferencelist=("plain", "html"))
    body = part.get_content() if part else ""
    if part and part.get_content_subtype() == "html":
        parser = ReadableHTML(); parser.feed(body); body = "".join(parser.text)
    if len(body) > 1000000: raise FileProblem("The email body exceeds the one-million-character PDF limit.")
    font = "Helvetica"
    font_file = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
    if font_file.exists():
        pdfmetrics.registerFont(TTFont("RfcSans", str(font_file))); font = "RfcSans"
    normal = ParagraphStyle("Message", fontName=font, fontSize=10, leading=14, spaceAfter=4)
    heading = ParagraphStyle("Subject", parent=normal, fontSize=17, leading=22, spaceAfter=12)
    def clean(text):
        return escape(re.sub("[\x00-\x08\x0b\x0c\x0e-\x1f]", "", str(text)))
    story = [Paragraph(clean(msg.get("Subject", "(No subject)")), heading)]
    for key in ("From","To","Cc","Date","Reply-To"):
        if msg.get(key): story.append(Paragraph(key + ": " + clean(msg[key]), normal))
    names = [part.get_filename() or "(unnamed attachment)" for part in msg.iter_attachments()]
    if names: story.append(Paragraph("Attachments: " + clean(", ".join(names)), normal))
    story.append(Spacer(1, 10))
    for line in body.splitlines():
        story.append(Paragraph(clean(line), normal) if line.strip() else Spacer(1, 6))
    out = BytesIO(); SimpleDocTemplate(out, pagesize=A4, leftMargin=42, rightMargin=42,
                                       topMargin=42, bottomMargin=42).build(story)
    return out.getvalue()


CONVERTERS = {"ics-to-csv":calendar_csv, "fit-to-gpx":fit_gpx, "pes-to-svg":pes_svg,
              "msg-to-eml":msg_eml, "eml-to-pdf":eml_pdf}


def main():
    import resource
    resource.setrlimit(resource.RLIMIT_CPU, (16, 18))
    resource.setrlimit(resource.RLIMIT_AS, (768 * 1024**2, 768 * 1024**2))
    result = CONVERTERS[sys.argv[1]](sys.stdin.buffer.read(), json.loads(sys.argv[2]))
    if len(result) > 48 * 1024**2:
        raise FileProblem("The output exceeds 48 MB. Try a smaller file.")
    sys.stdout.buffer.write(result)


if __name__ == "__main__":
    try:
        main()
    except FileProblem as exc:
        sys.stderr.write("INPUT:" + str(exc)); sys.exit(2)
    except ModuleNotFoundError:
        sys.exit(3)
    except Exception:
        sys.exit(2)
