export const guides = [
  {
    "slug": "heic-vs-jpg",
    "title": "HEIC vs JPG: choosing a format for iPhone photos",
    "tool": "heic-to-jpg",
    "intro": "HEIC can store photographs efficiently, while JPEG is widely accepted by older applications.",
    "example": "For a photo submission, check the recipient's accepted extensions and maximum size. Convert a copy, inspect orientation and dimensions, and retain the HEIC original.",
    "limit": "A JPEG export may discard HDR, depth information and metadata. A Live Photo also has a separate motion component."
  },
  {
    "slug": "avif-vs-png",
    "title": "AVIF vs PNG for transparent images",
    "tool": "avif-to-png",
    "intro": "AVIF supports efficient compression and transparency; PNG preserves decoded pixel values without further lossy compression.",
    "example": "For a transparent logo, compare the exported PNG over white and dark backgrounds. Check edge halos and dimensions.",
    "limit": "PNG cannot reconstruct detail already lost during AVIF encoding."
  },
  {
    "slug": "avif-vs-jpg",
    "title": "AVIF vs JPEG for photographs",
    "tool": "avif-to-jpg",
    "intro": "JPEG offers broad compatibility, whereas AVIF can offer better compression at comparable visual quality.",
    "example": "Export a photograph at two JPEG quality settings. Compare fine texture and gradients at actual size, then choose the smaller acceptable file.",
    "limit": "JPEG cannot preserve alpha transparency; HDR and color appearance may change."
  },
  {
    "slug": "jfif-vs-jpeg",
    "title": "Why downloaded JPEG images have a JFIF extension",
    "tool": "jfif-to-jpg",
    "intro": "JFIF specifies a common interchange structure for JPEG-compressed images.",
    "example": "Try opening the original in a JPEG-compatible viewer. If an upload form rejects the extension, a JPEG export can help. Compare dimensions afterward.",
    "limit": "Renaming a genuine JPEG may suffice; re-encoding introduces potential quality loss."
  },
  {
    "slug": "webp-and-jpeg-xl",
    "title": "WebP and JPEG XL compatibility guide",
    "tool": "webp-to-jpg",
    "intro": "Modern image formats can reduce storage or bandwidth but support varies by application.",
    "example": "Keep the original and export a JPEG copy for an older editor. Compare image dimensions and inspect fine lettering.",
    "limit": "JPEG does not retain animation or transparency. JPEG XL may also contain HDR information."
  },
  {
    "slug": "step-vs-stl",
    "title": "STEP vs STL for manufacturing and 3D printing",
    "tool": "step-to-stl",
    "intro": "STEP represents CAD geometry; STL represents a triangulated surface.",
    "example": "For a bracket with a 12 mm bore, measure the imported mesh in your slicer. Inspect the circular edge for visible faceting.",
    "limit": "STL has no inherent unit declaration and does not preserve editable CAD features."
  },
  {
    "slug": "interactive-3d-pdf",
    "title": "How to share an interactive 3D PDF",
    "tool": "step-to-3d-pdf",
    "intro": "Interactive 3D PDFs let recipients inspect a model without a full CAD application when their viewer supports 3D content.",
    "example": "Download the clevis sample from the converter, open it in a compatible desktop viewer, rotate the model and inspect the bore.",
    "limit": "Browser PDF viewers may display only a static poster. A review PDF is not a released manufacturing drawing."
  },
  {
    "slug": "glb-for-3d-printing",
    "title": "Preparing GLB models for 3D printing",
    "tool": "glb-to-stl",
    "intro": "GLB packages scene geometry and appearance; STL carries surface triangles.",
    "example": "A 0.01 metre edge should measure 10 mm after metre-to-millimetre conversion. Inspect mesh closure and wall thickness in the slicer.",
    "limit": "Textures, animation and materials do not transfer to STL. Conversion does not guarantee printability."
  },
  {
    "slug": "svg-dxf-cutting",
    "title": "SVG vs DXF for laser cutting",
    "tool": "svg-to-dxf",
    "intro": "SVG describes vector graphics; DXF exchanges CAD drawing entities.",
    "example": "Use a 10-unit calibration square at 1 mm per unit. Measure the resulting DXF and check for duplicate lines before cutting.",
    "limit": "Convert text to paths first. Curve segmentation affects smoothness and machine motion."
  },
  {
    "slug": "3mf-vs-stl",
    "title": "3MF vs STL for slicer compatibility",
    "tool": "3mf-to-stl",
    "intro": "3MF can package multiple objects, units and print-related metadata; STL stores triangles.",
    "example": "Compare the number of imported objects and their overall dimensions after export. Recheck orientation and slicer settings.",
    "limit": "STL does not preserve the full 3MF project or material assignments."
  },
  {
    "slug": "pdf-markdown-ai",
    "title": "Preparing PDF documents for AI with Markdown",
    "tool": "pdf-to-markdown",
    "intro": "Selectable text can be extracted into a compact text representation for search or AI workflows.",
    "example": "Extract a technical report and compare part numbers, headings and table values against the source before indexing.",
    "limit": "Scanned PDFs require OCR. Extracted reading order is not guaranteed in multi-column documents."
  },
  {
    "slug": "word-markdown",
    "title": "Word vs Markdown for technical documentation",
    "tool": "docx-to-markdown",
    "intro": "Word supports rich page layout; Markdown expresses document structure using plain text.",
    "example": "Convert a procedure containing headings, lists and links. Compare the hierarchy and verify each hyperlink.",
    "limit": "Page breaks, tracked changes, images and complex tables may not survive."
  },
  {
    "slug": "pdf-text-extraction",
    "title": "Extracting text from PDFs without losing meaning",
    "tool": "pdf-to-text",
    "intro": "PDF text extraction reads available text objects rather than interpreting the visual page as a person would.",
    "example": "Search the output for a known reference number, then compare nearby sentences and column order.",
    "limit": "A scanned page may have no selectable text. OCR and manual review are separate tasks."
  },
  {
    "slug": "email-pdf-records",
    "title": "Saving email messages as PDF records",
    "tool": "eml-to-pdf",
    "intro": "A PDF is useful for reading and sharing a message; EML retains the original message structure.",
    "example": "Compare sender, recipient, subject, date and body after conversion. Keep the original EML alongside the PDF.",
    "limit": "A PDF is not a complete substitute for original headers, attachments or message authentication information."
  },
  {
    "slug": "csv-json-identifiers",
    "title": "CSV to JSON without losing leading zeros",
    "tool": "csv-to-json",
    "intro": "CSV columns have no inherent type information, while JSON distinguishes strings and numbers.",
    "example": "Use a row with id 001 and name bolt. Verify the JSON identifier is a string, not numeric 1.",
    "limit": "Check duplicate headers, empty fields and delimiter detection before importing."
  },
  {
    "slug": "json-vs-yaml",
    "title": "JSON vs YAML for configuration files",
    "tool": "json-to-yaml",
    "intro": "JSON uses explicit punctuation; YAML often uses indentation and is convenient for human editing.",
    "example": "Convert a nested mapping with a list and boolean. Parse both versions in the destination application and compare values.",
    "limit": "Comments and formatting do not round-trip through JSON. YAML-specific tags may not have JSON equivalents."
  },
  {
    "slug": "parquet-vs-csv",
    "title": "Parquet vs CSV for analytics and spreadsheets",
    "tool": "parquet-to-csv",
    "intro": "Parquet stores typed columnar data; CSV is a portable text table.",
    "example": "Export a small dataset and compare row counts, identifiers and timestamps before opening in a spreadsheet.",
    "limit": "CSV loses the typed schema and may represent nested values as text."
  },
  {
    "slug": "pdf-coreldraw-editing",
    "title": "What makes a PDF editable in CorelDRAW?",
    "tool": "pdf-to-cdr",
    "intro": "A PDF may contain vector paths, text, raster images or a mixture of these.",
    "example": "Open the converted artwork in CorelDRAW and select the objects you need to edit. Compare fonts and clipping.",
    "limit": "Flattened raster artwork cannot automatically become original editable vector objects."
  },
  {
    "slug": "cdr-print-proof",
    "title": "Checking CorelDRAW exports before printing",
    "tool": "cdr-to-pdf",
    "intro": "A PDF proof provides a portable view of artwork but does not automatically satisfy a print specification.",
    "example": "Compare every page, trim size, fonts and clipped artwork. Ask the printer about bleed and color requirements.",
    "limit": "A visually correct PDF may still need a specific output intent or PDF standard."
  },
  {
    "slug": "caf-mp3-recordings",
    "title": "Converting Apple CAF recordings for playback",
    "tool": "caf-to-mp3",
    "intro": "CAF is an audio container that can hold different codecs; MP3 is a widely supported lossy format.",
    "example": "Compare duration and listen to the first and last seconds of the export. Keep the original recording.",
    "limit": "Increasing MP3 bitrate cannot restore detail already lost in the source."
  }
];
