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

export const guideDetails = {
  "heic-vs-jpg": {
    "choice": "Use JPEG for upload forms and older editors; retain HEIC for the original photo archive.",
    "steps": [
      "Check the original pixel dimensions",
      "export a copy",
      "open it in the recipient's application",
      "compare orientation and skin tones."
    ],
    "trouble": "If the upload still fails, check its byte limit rather than repeatedly converting the same JPEG.",
    "label": "Apple image format guidance",
    "url": "https://support.apple.com/en-us/116944"
  },
  "avif-vs-png": {
    "choice": "Choose PNG for transparent assets in editors that cannot open AVIF; retain AVIF for supported web delivery.",
    "steps": [
      "Open the PNG over a checkerboard",
      "inspect semi-transparent edges",
      "compare dimensions",
      "check file size."
    ],
    "trouble": "A larger PNG is normal because lossless storage is different from AVIF compression.",
    "label": "MDN image format guide",
    "url": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"
  },
  "avif-vs-jpg": {
    "choice": "Choose JPEG for photo compatibility, PNG when transparency is required.",
    "steps": [
      "Export at two quality settings",
      "compare fine detail at 100% zoom",
      "inspect shadows",
      "retain the smaller acceptable copy."
    ],
    "trouble": "A solid background replacing transparency is expected in JPEG; select a suitable background before conversion.",
    "label": "MDN image format guide",
    "url": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"
  },
  "jfif-vs-jpeg": {
    "choice": "If the file is already JPEG encoded, changing the extension may be sufficient; convert only when a recipient needs a newly encoded image.",
    "steps": [
      "Keep a copy",
      "check that the original opens",
      "try a .jpg extension on the copy",
      "use conversion if necessary."
    ],
    "trouble": "Renaming does not repair corrupt data or turn an unrelated format into JPEG.",
    "label": "JPEG standards overview",
    "url": "https://jpeg.org/jpeg/"
  },
  "webp-and-jpeg-xl": {
    "choice": "Keep modern originals for storage; choose JPEG for older software and PNG for transparent still images.",
    "steps": [
      "Check whether the source is animated",
      "export a still image",
      "compare dimensions and background",
      "open in the target editor."
    ],
    "trouble": "Missing animation is expected in a still JPEG export, not evidence that the original was damaged.",
    "label": "MDN image format guide",
    "url": "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"
  },
  "step-vs-stl": {
    "choice": "Use STEP for CAD handoff and STL for mesh-based slicing.",
    "steps": [
      "Open the STEP model",
      "note a known dimension",
      "export STL",
      "select the correct units in the slicer and inspect the mesh."
    ],
    "trouble": "A 12 mm feature appearing as 0.012 mm indicates a likely metre-to-millimetre mismatch. Faceting requires a finer mesh export.",
    "label": "Library of Congress STEP format description",
    "url": "https://www.loc.gov/preservation/digital/formats/fdd/fdd000448.shtml"
  },
  "interactive-3d-pdf": {
    "choice": "Use an interactive PDF for review and STEP for downstream CAD editing.",
    "steps": [
      "Download the sample PDF",
      "open in a trusted compatible desktop viewer",
      "inspect the model tree and rotation controls",
      "share the original STEP separately if editing is needed."
    ],
    "trouble": "If only a poster appears, check viewer support and its 3D security settings. Do not enable active content in untrusted files.",
    "label": "Adobe 3D PDF help",
    "url": "https://helpx.adobe.com/acrobat/using/displaying-3d-models-pdfs.html"
  },
  "glb-for-3d-printing": {
    "choice": "Use GLB for visual scenes and STL for static printable geometry.",
    "steps": [
      "Identify the intended static model",
      "select millimetre scaling",
      "export",
      "run the slicer's mesh repair and wall-thickness checks."
    ],
    "trouble": "A textured surface may look detailed in GLB but print smooth if that detail exists only in the texture.",
    "label": "Khronos glTF specification",
    "url": "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
  },
  "svg-dxf-cutting": {
    "choice": "Use SVG for vector artwork and DXF for CAD linework accepted by the machine software.",
    "steps": [
      "Convert lettering to outlines",
      "remove unsupported masks and symbols",
      "export a calibration square",
      "inspect closed contours and scale."
    ],
    "trouble": "If the cutter traverses a line twice, inspect overlapping entities. Test on scrap material before committing a job.",
    "label": "W3C SVG specification",
    "url": "https://www.w3.org/TR/SVG2/"
  },
  "3mf-vs-stl": {
    "choice": "Prefer 3MF when your slicer supports the project information; use STL for simple mesh exchange.",
    "steps": [
      "Record object count and units",
      "export",
      "import into the destination slicer",
      "restore required material and print settings."
    ],
    "trouble": "If separate objects become one mesh, return to the original 3MF and export the objects separately using compatible software.",
    "label": "3MF specifications",
    "url": "https://3mf.io/specification/"
  },
  "pdf-markdown-ai": {
    "choice": "Use Markdown for text-oriented retrieval, retaining PDF for page layout and figures.",
    "steps": [
      "Extract text",
      "compare page headings and reference numbers",
      "repair broken tables",
      "keep source page references in the indexed material."
    ],
    "trouble": "If the output is empty, inspect whether the PDF contains scanned images. Use OCR separately and verify its output.",
    "label": "PDF.js project",
    "url": "https://mozilla.github.io/pdf.js/"
  },
  "word-markdown": {
    "choice": "Use DOCX for rich layout and Markdown for version-controlled text documentation.",
    "steps": [
      "Apply heading styles in Word",
      "convert a copy",
      "inspect nested lists and links",
      "restore missing image references manually."
    ],
    "trouble": "Bold paragraphs are not necessarily structural headings. Correct the source styles before repeating conversion.",
    "label": "CommonMark specification",
    "url": "https://spec.commonmark.org/"
  },
  "pdf-text-extraction": {
    "choice": "Choose plain text for search and text processing, PDF for the visual record.",
    "steps": [
      "Select a known sentence in the PDF",
      "extract",
      "search for it",
      "compare columns and page boundaries."
    ],
    "trouble": "Garbled characters may indicate missing font character mappings; OCR or another extraction method may be necessary.",
    "label": "PDF.js project",
    "url": "https://mozilla.github.io/pdf.js/"
  },
  "email-pdf-records": {
    "choice": "Use PDF for reading and EML for original message preservation.",
    "steps": [
      "Save the original EML",
      "convert a permitted copy",
      "verify sender, date and body",
      "archive attachments separately."
    ],
    "trouble": "Missing inline images or attachments may reflect the export method. Never assume a PDF preserves complete message evidence.",
    "label": "RFC 5322 message format",
    "url": "https://www.rfc-editor.org/rfc/rfc5322"
  },
  "csv-json-identifiers": {
    "choice": "Use strings for identifiers and explicit numeric conversion only for fields that represent quantities.",
    "steps": [
      "Download the inventory sample",
      "convert",
      "inspect quoted identifiers",
      "compare record counts and field names."
    ],
    "trouble": "If 001 becomes 1 in a spreadsheet, import the identifier column as text. Formatting cannot reliably restore unknown leading zeros.",
    "label": "RFC 8259 JSON",
    "url": "https://www.rfc-editor.org/rfc/rfc8259"
  },
  "json-vs-yaml": {
    "choice": "Use JSON for strict interchange and YAML for human-edited configuration when supported.",
    "steps": [
      "Convert the sample",
      "inspect booleans and arrays",
      "parse the output with the destination application",
      "compare values."
    ],
    "trouble": "Tabs, duplicate keys and ambiguous scalar types can cause failures. Use consistent spaces and explicit quoting.",
    "label": "YAML specification",
    "url": "https://yaml.org/spec/1.2.2/"
  },
  "parquet-vs-csv": {
    "choice": "Keep Parquet for typed analytical storage and use CSV for portable tabular exchange.",
    "steps": [
      "Export a small file",
      "compare row counts",
      "inspect nulls, timestamps and identifiers",
      "import using explicit spreadsheet column types."
    ],
    "trouble": "CSV cannot preserve nested schemas or distinguish all null and empty-string representations. Keep the Parquet source.",
    "label": "Apache Parquet documentation",
    "url": "https://parquet.apache.org/docs/"
  },
  "pdf-coreldraw-editing": {
    "choice": "Use native CDR for ongoing editing and PDF for exchange or review.",
    "steps": [
      "Identify whether the PDF contains selectable text or vector objects",
      "convert a copy",
      "open in CorelDRAW",
      "inspect object selection and fonts."
    ],
    "trouble": "A flattened image cannot recover original layers. Use the original artwork or manually reconstruct necessary vectors.",
    "label": "CorelDRAW documentation",
    "url": "https://product.corel.com/help/CorelDRAW/"
  },
  "cdr-print-proof": {
    "choice": "Use PDF for proofing while keeping the original CDR for corrections.",
    "steps": [
      "Ask the printer for trim, bleed and color requirements",
      "export",
      "inspect every page",
      "confirm fonts and output intent in a suitable preflight tool."
    ],
    "trouble": "A screen preview cannot establish press-ready color or bleed compliance. Obtain printer approval.",
    "label": "Adobe print production guidance",
    "url": "https://helpx.adobe.com/acrobat/using/print-production-tools-overview.html"
  },
  "caf-mp3-recordings": {
    "choice": "Keep CAF as the source and use MP3 for compatible listening copies.",
    "steps": [
      "Select a suitable bitrate",
      "convert",
      "compare duration",
      "listen at the beginning, middle and end."
    ],
    "trouble": "An unsupported codec inside CAF may prevent conversion. Use the originating application to export PCM WAV if available.",
    "label": "Apple CAF specification",
    "url": "https://developer.apple.com/library/archive/documentation/MusicAudio/Reference/CAFSpec/CAF_intro/CAF_intro.html"
  }
};
