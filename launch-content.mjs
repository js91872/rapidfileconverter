export const launchContent = {
  "avif-to-png": {
    "title": "AVIF to PNG: transparency and editing",
    "example": "A transparent product image",
    "check": "Open the PNG over a dark and a light background. Compare width and height with the source.",
    "limit": "PNG is lossless for decoded pixels, not a recovery of detail lost in AVIF.",
    "faqs": [
      [
        "Will PNG be smaller?",
        "Not necessarily; photographic PNG files can be much larger."
      ]
    ]
  },
  "avif-to-jpg": {
    "title": "AVIF to JPEG: compatibility",
    "example": "A photograph for an older application",
    "check": "Check skin tones, gradients and edges at 100% zoom.",
    "limit": "JPEG cannot retain alpha transparency.",
    "faqs": [
      [
        "Can JPEG retain transparent edges?",
        "No. Choose a background or use PNG."
      ]
    ]
  },
  "heic-to-jpg": {
    "title": "iPhone HEIC photos to JPEG",
    "example": "A photo for an application that rejects HEIC",
    "check": "Compare orientation and dimensions before sharing.",
    "limit": "A still-image conversion does not preserve Live Photo video or all metadata.",
    "faqs": [
      [
        "Will my Live Photo remain animated?",
        "No, this converter produces a still image."
      ]
    ]
  },
  "jfif-to-jpg": {
    "title": "JFIF and JPEG compatibility",
    "example": "A downloaded picture with a .jfif extension",
    "check": "Open the resulting JPEG and compare dimensions and fine detail.",
    "limit": "JFIF is a JPEG interchange format; re-encoding can introduce loss.",
    "faqs": [
      [
        "Is JFIF a different compression format?",
        "Usually no; JFIF describes how JPEG image data is packaged."
      ]
    ]
  },
  "webp-to-jpg": {
    "title": "WebP to JPEG for older software",
    "example": "A web photograph for a desktop editor",
    "check": "Inspect the background and fine text after export.",
    "limit": "JPEG is lossy and does not retain animation or alpha.",
    "faqs": [
      [
        "Does animation survive?",
        "No. Use the original WebP for animation."
      ]
    ]
  },
  "jxl-to-jpg": {
    "title": "JPEG XL to JPEG for sharing",
    "example": "A JXL photograph that a recipient cannot open",
    "check": "Check dimensions and color appearance in the recipient's viewer.",
    "limit": "JPEG output may lose HDR, metadata and transparency.",
    "faqs": [
      [
        "Is this a lossless JPEG reconstruction?",
        "No. This workflow decodes and re-encodes pixels."
      ]
    ]
  },
  "step-to-stl": {
    "title": "STEP versus STL for 3D printing",
    "example": "A bracket with a 12 mm bore",
    "check": "Measure the bore and overall dimensions in the slicer.",
    "limit": "STL approximates curved surfaces with triangles and has no inherent unit declaration.",
    "faqs": [
      [
        "Can I edit the original CAD features in STL?",
        "No. Keep the STEP or native CAD source."
      ]
    ]
  },
  "step-to-3d-pdf": {
    "title": "Sharing an interactive CAD review",
    "example": "A supplier reviewing a clevis bracket",
    "check": "Open the sample in a compatible desktop PDF viewer and rotate the model.",
    "limit": "A 3D PDF is a review deliverable, not a manufacturing release.",
    "faqs": [
      [
        "Why is the model static in my browser?",
        "Many browser PDF viewers do not support interactive 3D content."
      ]
    ]
  },
  "step-to-obj": {
    "title": "STEP to OBJ for visualization",
    "example": "A mechanical part for a rendering scene",
    "check": "Compare scale, orientation and curved surfaces in the destination application.",
    "limit": "OBJ meshes do not preserve parametric CAD features.",
    "faqs": [
      [
        "Does OBJ retain exact CAD surfaces?",
        "No. The export represents geometry as a mesh."
      ]
    ]
  },
  "glb-to-stl": {
    "title": "GLB to STL for printing",
    "example": "A model authored in metres",
    "check": "A 0.01 metre edge should measure 10 mm when metre-to-millimetre scaling is selected.",
    "limit": "STL discards textures and materials; a mesh may still need repair.",
    "faqs": [
      [
        "Does conversion make a model watertight?",
        "No. Inspect and repair the mesh in a slicer."
      ]
    ]
  },
  "svg-to-dxf": {
    "title": "SVG to DXF for cutting",
    "example": "A 10 by 10 coordinate square",
    "check": "At 1 mm per coordinate unit, measure a 10 mm side in CAD.",
    "limit": "Curves are approximated by line segments; unsupported artwork needs simplification.",
    "faqs": [
      [
        "Can text be cut directly?",
        "Convert text to paths in the original vector editor first."
      ]
    ]
  },
  "dxf-to-svg": {
    "title": "DXF to SVG for documentation",
    "example": "A drawing for a technical manual",
    "check": "Check a known dimension and inspect line visibility at the intended display size.",
    "limit": "SVG is not a replacement for the released CAD drawing.",
    "faqs": [
      [
        "Should I manufacture from the SVG?",
        "Use the approved CAD drawing and its tolerances instead."
      ]
    ]
  },
  "3mf-to-stl": {
    "title": "3MF to STL compatibility",
    "example": "A print model for a slicer that accepts STL",
    "check": "Compare overall dimensions and the number of parts after import.",
    "limit": "STL cannot preserve 3MF material and print metadata.",
    "faqs": [
      [
        "Will slicer settings transfer?",
        "Do not rely on STL to retain print settings."
      ]
    ]
  },
  "pdf-to-markdown": {
    "title": "PDF to Markdown for AI workflows",
    "example": "A text-based technical report",
    "check": "Compare headings, table values and column order with the original before ingestion.",
    "limit": "Selectable text extraction is not OCR or semantic layout reconstruction.",
    "faqs": [
      [
        "Can it read scanned PDFs?",
        "No. Scanned pages require OCR."
      ]
    ]
  },
  "docx-to-markdown": {
    "title": "Word to Markdown for documentation",
    "example": "A procedure with headings and numbered steps",
    "check": "Compare heading hierarchy, lists and links against Word.",
    "limit": "Complex layout, tracked changes and images may not survive.",
    "faqs": [
      [
        "Does it preserve page layout?",
        "Markdown describes structure rather than fixed page layout."
      ]
    ]
  },
  "pdf-to-text": {
    "title": "PDF to plain text for search",
    "example": "A searchable service bulletin",
    "check": "Search the output for a known part number and compare surrounding text.",
    "limit": "Reading order can differ in multi-column PDFs; scanned pages need OCR.",
    "faqs": [
      [
        "Does TXT preserve formatting?",
        "No. It retains extracted text rather than visual layout."
      ]
    ]
  },
  "eml-to-pdf": {
    "title": "Saving an email as a PDF record",
    "example": "A message containing a delivery confirmation",
    "check": "Compare sender, date, subject and body against the original email.",
    "limit": "Keep the EML for original headers and attachments.",
    "faqs": [
      [
        "Is PDF a complete email archive?",
        "No. Retain the original message for evidence and attachments."
      ]
    ]
  },
  "csv-to-json": {
    "title": "CSV to JSON without losing identifiers",
    "example": "An inventory row with identifier 001",
    "check": "Check that the identifier is the string 001, not the number 1.",
    "limit": "CSV has no intrinsic data types; this converter retains field values as strings where possible.",
    "faqs": [
      [
        "What becomes a JSON field name?",
        "The first CSV row supplies the column names."
      ]
    ]
  },
  "json-to-yaml": {
    "title": "JSON to YAML configuration",
    "example": "A configuration containing a list and a boolean",
    "check": "Parse the result in the destination application and compare values.",
    "limit": "Formatting changes; application-specific YAML tags are not created.",
    "faqs": [
      [
        "Does indentation matter?",
        "Yes. YAML uses indentation to express structure."
      ]
    ]
  },
  "yaml-to-json": {
    "title": "YAML to JSON configuration",
    "example": "A YAML mapping with nested lists",
    "check": "Compare parsed values, not whitespace or comments.",
    "limit": "JSON cannot retain YAML comments or every YAML-specific feature.",
    "faqs": [
      [
        "Are duplicate keys accepted?",
        "The converter rejects duplicate mapping keys."
      ]
    ]
  },
  "parquet-to-csv": {
    "title": "Parquet to CSV for spreadsheets",
    "example": "A dataset containing identifiers and timestamps",
    "check": "Compare row counts, dates and leading zeros after importing the CSV.",
    "limit": "CSV loses typed schema and nested data representation may change.",
    "faqs": [
      [
        "Does CSV retain Parquet column types?",
        "No. Keep the Parquet file for typed analytical work."
      ]
    ]
  },
  "pdf-to-cdr": {
    "title": "PDF to CDR for artwork editing",
    "example": "A print proof requiring a text correction",
    "check": "Open the output in CorelDRAW and check whether the intended objects are editable.",
    "limit": "A PDF may contain flattened artwork, outlined text or embedded raster images.",
    "faqs": [
      [
        "Will every object become editable?",
        "No. Editability depends on the original PDF and conversion method."
      ]
    ]
  },
  "cdr-to-pdf": {
    "title": "CorelDRAW to PDF for proofing",
    "example": "A multi-page brochure",
    "check": "Compare page sizes, fonts, clipping and artwork against the approved source.",
    "limit": "Print-ready output requires checking the printer's profile and PDF requirements.",
    "faqs": [
      [
        "Is every PDF automatically press-ready?",
        "No. Confirm the required print specification."
      ]
    ]
  },
  "cdr-to-svg": {
    "title": "CorelDRAW to SVG for web artwork",
    "example": "A vector logo",
    "check": "Inspect paths, lettering and clipping at several zoom levels.",
    "limit": "CorelDRAW-specific effects may render differently or be flattened.",
    "faqs": [
      [
        "Can SVG preserve all CorelDRAW effects?",
        "No. Check the output against the original artwork."
      ]
    ]
  },
  "caf-to-mp3": {
    "title": "CAF to MP3 for playback",
    "example": "A short Apple audio recording",
    "check": "Listen to the beginning and end and compare duration with the source.",
    "limit": "MP3 is lossy; keep CAF for archival or editing work.",
    "faqs": [
      [
        "Does higher bitrate restore missing detail?",
        "No. It can reduce additional encoding loss."
      ]
    ]
  }
};
