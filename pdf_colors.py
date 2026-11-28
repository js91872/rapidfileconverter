"""Inspect colors referenced by PDF page drawing instructions in a bounded worker."""
import io
import json
import sys
from collections import Counter
from copy import copy

from pypdf import PdfReader
from pypdf.generic import ContentStream


def inspect_pdf_colors(data):
    if not data.startswith(b"%PDF-"):
        raise ValueError("Choose a PDF file.")
    reader = PdfReader(io.BytesIO(data), strict=False)
    if reader.is_encrypted:
        raise ValueError("Export an unencrypted copy before inspecting the PDF.")
    if len(reader.pages) > 100:
        raise ValueError("This tool supports up to 100 pages per file.")
    spaces = Counter()
    incomplete = set()
    seen_ops = 0

    def space_name(space, resources, depth=0):
        if depth > 8 or space is None:
            return "Unknown"
        if hasattr(space, "get_object"):
            space = space.get_object()
        if isinstance(space, list):
            name = str(space[0]) if space else ""
            if name == "/ICCBased":
                count = space[1].get_object().get("/N")
                # N=4 alone does not identify CMYK. Read the ICC header's data space.
                profile = space[1].get_object().get_data()
                signature = profile[16:20] if len(profile) >= 128 and profile[36:40] == b"acsp" else b""
                return {b"RGB ": "RGB", b"CMYK": "CMYK", b"GRAY": "Gray"}.get(signature, f"ICC ({count} channels)")
            if name == "/Indexed" and len(space) > 1:
                return space_name(space[1], resources, depth+1)
            if name in ("/Separation", "/DeviceN"):
                return "Named inks"
            return name.lstrip("/") or "Unknown"
        name = str(space)
        alias = {"/DeviceCMYK":"CMYK", "/CMYK":"CMYK", "/DeviceRGB":"RGB", "/RGB":"RGB", "/DeviceGray":"Gray", "/G":"Gray"}
        if name in alias:
            default = {"RGB": "/DefaultRGB", "CMYK": "/DefaultCMYK", "Gray": "/DefaultGray"}[alias[name]]
            spaces_resource = resources.get("/ColorSpace", {})
            mapped = spaces_resource.get_object().get(default) if hasattr(spaces_resource, "get_object") else None
            return space_name(mapped, resources, depth+1) if mapped is not None else alias[name]
        table = resources.get("/ColorSpace", {})
        table = table.get_object() if hasattr(table, "get_object") else table
        if name in table:
            return space_name(table[name], resources, depth+1)
        return {"/Pattern":"Pattern","/CalRGB":"RGB","/CalGray":"Gray","/Lab":"Lab"}.get(name, "Unknown")

    def use(name):
        spaces[name] += 1
        if name in ("Pattern","Unknown"):
            incomplete.add("patterns or unidentified color spaces")

    def resource(resources, key, name):
        table = resources.get(key, {})
        if hasattr(table, "get_object"):
            table = table.get_object()
        value = table.get(name)
        return value.get_object() if value is not None else {}

    def visit(stream, resources, state, path=()):
        nonlocal seen_ops
        if len(path) > 16:
            raise ValueError("Nested form limit exceeded.")
        stack = []
        for args, op in ContentStream(stream, reader).operations:
            seen_ops += 1
            if seen_ops > 500_000:
                raise ValueError("Drawing complexity exceeds the inspection limit.")
            if op == b"q":
                stack.append(copy(state))
            elif op == b"Q":
                if stack:
                    state = stack.pop()
            elif op in (b"g", b"G", b"rg", b"RG", b"k", b"K"):
                name = {b"g":"/DeviceGray", b"rg":"/DeviceRGB", b"k":"/DeviceCMYK"}[op.lower()]
                state["fill" if op.islower() else "stroke"] = space_name(name,resources)
            elif op in (b"cs", b"CS"):
                state["fill" if op==b"cs" else "stroke"] = space_name(args[0],resources)
            elif op == b"Tr":
                state["text"] = int(args[0])
            elif op in (b"f", b"F", b"f*", b"B", b"B*", b"b", b"b*", b"S", b"s"):
                if op not in (b"S", b"s"):
                    use(state["fill"])
                if op not in (b"f", b"F", b"f*"):
                    use(state["stroke"])
            elif op in (b"Tj", b"TJ", b"'", b'"'):
                if state["text"] in (0,2,4,6):
                    use(state["fill"])
                if state["text"] in (1,2,5,6):
                    use(state["stroke"])
            elif op == b"Do":
                obj = resource(resources,"/XObject",args[0])
                kind = obj.get("/Subtype")
                if kind == "/Image":
                    use(state["fill"] if obj.get("/ImageMask") else space_name(obj.get("/ColorSpace"), resources))
                elif kind == "/Form":
                    ref = getattr(obj,"indirect_reference",None)
                    key = (ref.idnum, ref.generation) if ref else id(obj)
                    if key in path:
                        raise ValueError("Circular form reference found.")
                    sub = obj.get("/Resources")
                    visit(obj, sub.get_object() if sub is not None else resources, copy(state), (*path,key))
                else:
                    incomplete.add("an unsupported drawing object")
            elif op == b"INLINE IMAGE":
                settings = args["settings"]
                use(state["fill"] if settings.get("/IM",settings.get("/ImageMask")) else space_name(settings.get("/CS",settings.get("/ColorSpace")),resources))
            elif op == b"sh":
                shade = resource(resources,"/Shading",args[0])
                use(space_name(shade.get("/ColorSpace"),resources))
            elif op == b"gs":
                ext = resource(resources,"/ExtGState",args[0])
                if "/SMask" in ext and ext["/SMask"] != "/None":
                    incomplete.add("a soft mask")
            elif op == b"Tf":
                font = resource(resources,"/Font",args[0])
                if font.get("/Subtype") == "/Type3":
                    incomplete.add("a Type 3 font")

    for page in reader.pages:
        resources = page.get("/Resources",{})
        if hasattr(resources,"get_object"):
            resources = resources.get_object()
        gray = space_name("/DeviceGray",resources)
        if page.get("/Annots"):
            incomplete.add("annotations")
        if "/Contents" in page:
            visit(page["/Contents"], resources, {"fill":gray,"stroke":gray,"text":0})

    catalog = reader.trailer["/Root"]
    intents = catalog.get("/OutputIntents", [])
    if hasattr(intents,"get_object"):
        intents=intents.get_object()
    intent_names = [str(item.get_object().get("/OutputConditionIdentifier", "Unlabelled output intent"))[:120] for item in intents[:12]]
    modes = ", ".join(sorted(spaces)) or "No paint operations detected"
    return {"Pages inspected": len(reader.pages), "Detected painting colors": modes,
            "CMYK drawing operations": "Detected" if "CMYK" in spaces else "None detected",
            "RGB drawing operations": "Detected" if "RGB" in spaces else "None detected",
            "PDF output intent": ", ".join(intent_names) or "No output intent declared",
            "Additional review": "Check "+", ".join(sorted(incomplete))+" separately." if incomplete else "Check transparency, overprint and final separations in a print preflight tool."}


if __name__ == "__main__":
    # The isolated process limits compressed streams, deep object graphs and CPU use.
    import resource
    resource.setrlimit(resource.RLIMIT_AS,(650*1024*1024,650*1024*1024))
    resource.setrlimit(resource.RLIMIT_CPU,(10,11))
    try:
        result = inspect_pdf_colors(sys.stdin.buffer.read(16*1024*1024+1))
        print(json.dumps(result))
    except ValueError as error:
        print(json.dumps({"error": str(error)[:200]}))
        sys.exit(1)
    except Exception:
        print(json.dumps({"error":"The PDF could not be read within the inspection limits."}))
        sys.exit(1)
