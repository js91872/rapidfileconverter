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

export const guidePractice = {
  "heic-vs-jpg": [
    "A 4032 × 3024 photo contains 12,192,768 pixels. Changing format alone need not reduce those dimensions. If a portal imposes a pixel limit, resize a separate copy in an image editor.",
    "heic-to-jpg",
    "avif-to-jpg"
  ],
  "avif-vs-png": [
    "A 64 × 48 RGBA image has 12,288 bytes of raw pixel data at eight bits per channel. Compressed file sizes cannot be inferred from that figure. Test transparent artwork separately from opaque photographs.",
    "avif-to-png",
    "avif-to-jpg"
  ],
  "avif-vs-jpg": [
    "For a product photo on a white page, white is a sensible flattening background. For a logo used on multiple backgrounds, retain an alpha-capable format instead. Compare edges against the actual destination background.",
    "avif-to-jpg",
    "avif-to-png"
  ],
  "jfif-vs-jpeg": [
    "A filename change preserves every byte of the original file. A fresh JPEG encode does not necessarily do so. If the renamed copy opens and uploads successfully, there may be no need for another lossy encode.",
    "jfif-to-jpg",
    "webp-to-jpg"
  ],
  "webp-and-jpeg-xl": [
    "A still JPEG cannot carry the frame timing of an animated WebP. If the recipient needs motion, send the original or use a supported animation format rather than treating a single frame as a complete conversion.",
    "webp-to-jpg",
    "jxl-to-jpg"
  ],
  "step-vs-stl": [
    "A 12 mm hole interpreted as 12 inches becomes 304.8 mm. Check a known dimension before adjusting mesh quality: scale errors and faceting are separate problems.",
    "step-to-stl",
    "step-to-obj"
  ],
  "interactive-3d-pdf": [
    "For a supplier review, send the PDF for visual discussion and the controlled STEP revision for geometry exchange. A screenshot of the PDF cannot substitute for the interactive model or approved drawing.",
    "step-to-3d-pdf",
    "step-to-stl"
  ],
  "glb-for-3d-printing": [
    "The sample triangle has 0.01 m legs, equivalent to 10 mm. A one-triangle binary STL has 134 bytes. This checks scale and structure, but the open triangle is not a printable volume.",
    "glb-to-stl",
    "3mf-to-stl"
  ],
  "svg-dxf-cutting": [
    "A square with coordinates from 0 to 10 at 1 mm per unit should have 10 mm sides and a 40 mm perimeter. Check both before using the same scale for a larger drawing.",
    "svg-to-dxf",
    "dxf-to-svg"
  ],
  "3mf-vs-stl": [
    "For a two-part assembly, compare the relative position of both parts after export. A correct overall size does not establish that component placement, material assignments or print settings survived.",
    "3mf-to-stl",
    "glb-to-stl"
  ],
  "pdf-markdown-ai": [
    "Keep a page identifier alongside each extracted section so a retrieved answer can be checked against its source. A table with part numbers and quantities should be compared row by row before ingestion.",
    "pdf-to-markdown",
    "pdf-to-text"
  ],
  "word-markdown": [
    "A heading styled as Heading 2 should remain subordinate to Heading 1. A visually bold paragraph may not become a Markdown heading. Inspect the hierarchy rather than only the rendered font size.",
    "docx-to-markdown",
    "pdf-to-markdown"
  ],
  "pdf-text-extraction": [
    "Search for a distinctive part number before and after extraction. If the number is present but its description appears in another column, the text exists but its reading order needs correction.",
    "pdf-to-text",
    "pdf-to-markdown"
  ],
  "email-pdf-records": [
    "The fictional delivery sample contains order SAMPLE-001. Verify the subject and order reference in the PDF. Preserve the EML separately because message headers and attachments may matter later.",
    "eml-to-pdf",
    "pdf-to-text"
  ],
  "csv-json-identifiers": [
    "The sample inventory contains 001 and 002. These are identifiers, not quantities. JSON strings preserve the leading zeros; converting them to numbers changes their meaning.",
    "csv-to-json",
    "json-to-yaml"
  ],
  "json-vs-yaml": [
    "In the supplied configuration, enabled is a boolean and quantity is a number. Quoting either value changes its type in JSON. Compare parsed values rather than comparing indentation or line order.",
    "json-to-yaml",
    "yaml-to-json"
  ],
  "parquet-vs-csv": [
    "An empty string and a missing value can become indistinguishable in a CSV export. Record the source schema and null convention before moving the data into a spreadsheet.",
    "parquet-to-csv",
    "csv-to-json"
  ],
  "pdf-coreldraw-editing": [
    "A scanned logo is pixels, not editable vector paths. A native CDR save can contain that bitmap without reconstructing the original artwork. Test object selection and text editability in CorelDRAW; the online writer requires a configured native engine.",
    "pdf-to-cdr",
    "cdr-to-svg"
  ],
  "cdr-print-proof": [
    "For an A4 job with 3 mm bleed on every edge, the artwork including bleed spans 216 × 303 mm. Confirm the actual printer specification and PDF page boxes; a larger page alone does not establish correct bleed.",
    "cdr-to-pdf",
    "cdr-to-svg"
  ],
  "caf-mp3-recordings": [
    "At 128 kbit/s, one minute of constant-bitrate audio is approximately 960,000 bytes before metadata. Actual size varies with encoding mode. Compare duration and playback, not size alone.",
    "caf-to-mp3",
    "caf-to-mp3"
  ]
};


export const guideDepth = {
  "step-vs-stl": [
    [
      "What actually changes during export",
      "STEP can describe curved surfaces and solid boundaries mathematically. STL approximates those surfaces with flat triangles. A circular bore therefore becomes a polygonal boundary, even when the original CAD model contains an exact circle. Keep STEP as the master when another engineer needs to modify geometry. A mesh export is a separate deliverable, not a replacement for the CAD model."
    ],
    [
      "Selecting mesh resolution",
      "Start with standard resolution and inspect curved features rather than assuming the largest file is best. Fine tessellation increases triangle count, processing time and file size. Flat faces need fewer triangles than curved surfaces. For a small bore, compare the exported diameter and the appearance of its circumference in the destination software. The appropriate deviation depends on the intended use and manufacturing tolerance."
    ],
    [
      "Checking a supplier handoff",
      "Record the source revision, intended units and one known overall dimension. Import the STL into the slicer and check the bounding dimensions, then examine internal holes and thin walls. If a slicer reports non-manifold edges or missing surfaces, return to the CAD source and inspect whether the model is a closed solid. Automatic mesh repair can change geometry; compare the repaired result before accepting it."
    ],
    [
      "When STL is the wrong deliverable",
      "For CNC machining or editable mechanical design, ask the recipient whether STEP is accepted. An STL cannot reliably recover exact cylindrical surfaces, design constraints or feature history. Even STEP may not preserve the original application’s parametric history. Provide the approved drawing separately when tolerances, material and finish matter."
    ]
  ],
  "interactive-3d-pdf": [
    [
      "What makes the PDF interactive",
      "A 3D PDF can contain an embedded model alongside a normal page representation. A compatible viewer can display and rotate that model, whereas an ordinary PDF containing screenshots cannot. The sample on this site is intended to demonstrate the difference. Embedded geometry is useful for communication but should not be assumed to retain every property of the source CAD assembly."
    ],
    [
      "Prepare the model before sharing",
      "Remove components and internal geometry that the recipient does not need to see, using your authorized CAD application. Check the assembly revision and orientation. A review copy should contain only information approved for release; a hidden component or an internal model detail may still be present in the embedded data. Do not treat a static preview as proof that confidential geometry was removed."
    ],
    [
      "Review the file on the receiving computer",
      "Open the PDF in a compatible desktop viewer, not just a browser tab. Follow the viewer’s security guidance for trusted 3D documents. Rotate the model, zoom into the clevis bore and inspect the available model controls. If the recipient cannot access interactive content, supply approved static views as a fallback. Do not ask recipients to disable security globally."
    ],
    [
      "Use in technical publications",
      "A service instruction can use a 3D model to clarify component orientation or access, while numbered illustrations and written instructions explain the actual procedure. Keep revision identifiers consistent between the model, drawing and publication. An interactive review file does not establish torque values, assembly clearances or service procedures; those must come from approved technical information."
    ]
  ],
  "glb-for-3d-printing": [
    [
      "Visual appearance versus printable shape",
      "GLB can contain mesh geometry, textures, materials, transforms and animation. A painted bolt head or a normal-map detail may look three-dimensional on screen without adding physical geometry. STL records triangles only. If a detail must appear on the printed part, it needs to exist in the actual mesh."
    ],
    [
      "Units and transforms",
      "glTF uses metres for linear distances. Slicers commonly interpret STL coordinates as millimetres. A model spanning 0.25 metres should therefore span 250 millimetres when the conversion is intended to preserve physical scale. Check the imported bounding box and a known feature. Scene transforms can affect placement and orientation, so inspect the assembled output rather than relying on individual mesh dimensions."
    ],
    [
      "Prepare a printable volume",
      "Look for open boundaries, intersecting surfaces, reversed faces and walls thinner than the intended printing process can reproduce. A visually convincing scene can consist of disconnected surfaces. Use mesh inspection in the destination slicer and repair deliberately. Inspect the layer preview for missing regions and unexpected internal walls."
    ],
    [
      "Choose the right source",
      "For a decorative object, a mesh may be adequate. For a dimension-critical mechanical part, obtain the original CAD geometry where possible. Converting GLB to STL does not add engineering tolerances or turn a visual model into a validated mechanical design."
    ]
  ],
  "svg-dxf-cutting": [
    [
      "Separate appearance from cutting geometry",
      "SVG may use fills, strokes, clipping masks and text to describe an illustration. A cutting workflow usually needs explicit paths. A thick stroke on screen is not necessarily a pair of cutting contours. Decide whether the intended cut follows the centreline or the outline, and prepare the artwork accordingly before conversion."
    ],
    [
      "Establish scale with a calibration shape",
      "An SVG viewBox defines a coordinate system, not by itself a physical cutting size. Use a known reference shape and choose the conversion scale deliberately. For example, a 10-unit square at one millimetre per unit should import as 10 by 10 millimetres. If the machine software reports a different size, correct the scale before preparing the production job."
    ],
    [
      "Inspect paths before sending to the machine",
      "Convert lettering to outlines in the source editor when required. Remove duplicate paths, hidden objects and unsupported effects. Check whether contours that should be closed actually meet at their endpoints. Curves may be represented by short line segments in this converter; inspect smoothness and entity count in the destination application."
    ],
    [
      "Prepare the cutting job separately",
      "DXF conversion does not determine kerf compensation, cutting order, material settings or safe machine operation. Set these in the approved machine software and follow its operating instructions. Inspect a preview and use an appropriate test piece before committing valuable material."
    ]
  ],
  "3mf-vs-stl": [
    [
      "What is inside a 3MF project",
      "3MF is a package format that can describe meshes, objects, units and build placement. Some applications also store slicer-specific settings or additional project information. STL has no equivalent project structure. A successful geometry export therefore does not mean the original printing project has been reproduced."
    ],
    [
      "Multiple objects and placement",
      "Before converting a multi-object file, record the number of parts and their relative placement. A combined STL may contain disconnected shells without preserving separate object identities. If each part needs its own material or orientation, use the original project or export separate meshes in a compatible application."
    ],
    [
      "Verify physical dimensions",
      "3MF can declare a unit, whereas STL does not carry an explicit unit declaration. Check the imported dimensions in the slicer. Compare the height of a known feature and the overall bounding box. A correct bounding box alone cannot establish that every component is in the correct position."
    ],
    [
      "Rebuild the print setup",
      "Review supports, layer height, material assignments and orientation in the destination slicer. Inspect the layer preview for missing or merged features. Keep the original 3MF because it may contain settings that cannot be recovered from the STL."
    ]
  ],
  "pdf-coreldraw-editing": [
    [
      "Identify the PDF contents first",
      "A PDF page may contain text objects, vector paths, raster images or a mixture. Zooming in can reveal pixelation but is not a complete test of editability. In a suitable PDF or drawing application, inspect whether text and individual objects can be selected. A scanned document normally contains a raster representation rather than the original drawing objects."
    ],
    [
      "Native CDR versus an intermediate format",
      "A native CDR file must be written by software that supports the format. Renaming a PDF or SVG to .cdr does not create a valid CorelDRAW document. Rapid File Converter offers a Windows-assisted method using an installed licensed copy of CorelDRAW. The online native writer is not available unless a compatible worker has been configured."
    ],
    [
      "A practical editing workflow",
      "Keep the source PDF unchanged. Open a copy in CorelDRAW, review the import options available in your version, and save under a new CDR filename. Check text, clipping, gradients and page dimensions before editing. If fonts are missing, obtain authorized fonts or ask for artwork with outlined lettering; outlines preserve appearance but remove ordinary text editing."
    ],
    [
      "When to request original artwork",
      "If a logo is flattened into a bitmap, importing it into CDR will not recreate the original layers. Vector tracing can approximate shapes but requires inspection and cleanup. For packaging, technical illustrations or brand-critical work, request the original editable artwork whenever possible. Compare a fresh PDF proof against the supplied PDF before approving the result."
    ]
  ],
  "cdr-print-proof": [
    [
      "Start with the printer’s specification",
      "Ask for the required trim size, bleed, color profile, font handling and PDF standard before exporting. Requirements differ by printing process and supplier. A PDF that opens correctly on screen is not automatically ready for press. Keep the original CDR as the editable master."
    ],
    [
      "Check page geometry",
      "For an A4 document with 3 mm bleed on each side, the artwork including bleed spans 216 by 303 mm. Check the PDF page boxes in a suitable preflight application, not just the visible page size. Artwork intended to reach the trim edge must extend into the required bleed region. Crop marks and safe margins are separate considerations."
    ],
    [
      "Inspect fonts, images and color",
      "Compare each exported page with the source. Look for substituted fonts, missing symbols, shifted text, clipped artwork and unexpected transparency changes. Check image resolution at the final printed size. A screen preview cannot establish correct CMYK separations, spot colors or output intent; use suitable preflight software and the printer’s requirements."
    ],
    [
      "Understand the online conversion limits",
      "This site uses a server-side drawing import and PDF export workflow rather than a native CorelDRAW installation for CDR to PDF. Compatibility varies by CDR version and drawing features. The upload limit is 20 MiB and compressed drawing packages must unpack to no more than 192 MiB. Large or complex artwork may need local export in CorelDRAW. Treat the result as a review copy until its fidelity and print requirements have been checked."
    ]
  ]
};

Object.assign(guideDepth, {
  "heic-vs-jpg": [
    [
      "Why an iPhone photo may not upload",
      "HEIC is a common filename extension for images stored in the HEIF container using HEVC compression. A website that accepts JPEG may reject HEIC even when the photograph opens normally on your phone. Check the accepted formats, maximum file size and pixel dimensions separately. Converting the format does not automatically satisfy all three requirements."
    ],
    [
      "Choose between compatibility and preservation",
      "JPEG is useful for sending a photograph to an older application or submitting it to a form that explicitly requires JPG. Keep the HEIC original in your photo archive. Depending on the source and decoder, a JPEG copy may lose wide-gamut color, HDR information, depth data or metadata. A still-image export does not preserve the motion component of a Live Photo."
    ],
    [
      "A practical upload example",
      "Suppose a form accepts JPEG files below 2 MB and your original photograph measures 4032 by 3024 pixels. First convert a copy and inspect its downloaded size. If it remains above the limit, use a lower JPEG quality setting or resize it separately if the form permits. Reducing quality and reducing dimensions are different operations. Never overwrite the original just to satisfy an upload restriction."
    ],
    [
      "Check orientation and color",
      "Open the downloaded image in the application that will receive it. Compare the direction of the photograph, skin tones, bright highlights and fine text with the original. Some source images rely on orientation metadata or color information that may be handled differently during decoding. Do not assume that metadata survives a browser-based re-encode."
    ],
    [
      "When conversion fails",
      "Check whether the original opens in its originating photo application. A HEIC extension does not guarantee that every internal image configuration is supported by every decoder. If browser conversion fails, try exporting a JPEG from the original photo application. Very large decoded images can exceed available browser memory even when their compressed files are small."
    ]
  ],
  "avif-vs-png": [
    [
      "Transparency is more than a missing background",
      "Both AVIF and PNG can represent alpha transparency. A logo may contain fully transparent pixels as well as partially transparent pixels along curved edges. These intermediate alpha values help the logo blend smoothly into a page. Inspect the converted PNG over both light and dark backgrounds rather than judging it only on a white preview."
    ],
    [
      "What lossless PNG actually preserves",
      "PNG uses lossless compression for the pixel representation being encoded. If the AVIF was previously encoded with lossy compression, converting its decoded pixels to PNG cannot recover discarded detail. Browser decoding and canvas export can also change bit depth or color representation. Lossless output compression is not the same as a bit-for-bit preservation of the original image."
    ],
    [
      "A size comparison that makes sense",
      "An 800 by 600 image with four eight-bit channels contains 1,920,000 bytes of uncompressed pixel data. Its actual PNG size depends on the image content and compression. Flat artwork often compresses differently from a photograph with fine texture. Compare downloaded files rather than estimating PNG size from the AVIF file size."
    ],
    [
      "Prepare assets for editing and web delivery",
      "Use PNG when the destination editor requires it or when a transparent raster asset must be edited without another lossy encoding step. Keep AVIF when the intended delivery system supports it and its size advantage matters. Retain the original vector artwork for logos whenever available, because raster conversion cannot restore editable paths."
    ],
    [
      "Diagnose halos and unexpected backgrounds",
      "If edges look pale on a dark background, compare the source and output at the same zoom level. Check whether the destination application is compositing transparency correctly. If the output has a solid background, confirm that the chosen converter actually exports PNG with alpha. A checkerboard displayed by an editor is normally a preview aid, not part of the saved artwork."
    ]
  ],
  "avif-vs-jpg": [
    [
      "When JPEG is the better delivery format",
      "AVIF is designed for efficient image compression, but the receiving application determines whether it is usable. JPEG is often the practical choice for legacy image editors, document workflows and upload forms that explicitly list JPG. Keep the AVIF original if it is the only available source; repeated JPEG exports can introduce additional artifacts."
    ],
    [
      "Choose a background before converting",
      "JPEG does not support an alpha channel. Transparent portions of an AVIF must be composited onto a background when exporting JPEG. For a product photograph intended for a white catalogue page, white may be appropriate. For a graphic that will appear on several different backgrounds, PNG is usually a better exchange format. Inspect semi-transparent edges against the actual intended background."
    ],
    [
      "Compare quality at the same dimensions",
      "Export two copies using different quality settings and open them at 100 percent zoom. Inspect small lettering, hair, foliage and smooth gradients. A quality slider is an encoder setting, not a measured percentage of original detail. Different encoders can produce different results at similar displayed settings. Choose the smallest output that remains acceptable for the actual task."
    ],
    [
      "Avoid unnecessary re-encoding",
      "If the JPEG will be cropped or edited several times, keep a working master in a suitable lossless or native editing format. Export the final JPEG once the edits are complete. Converting a low-quality source to a higher JPEG setting does not restore missing texture. It may simply produce a larger file."
    ],
    [
      "Check color and upload requirements",
      "AVIF can contain HDR and wide-gamut information that an ordinary browser JPEG export may not preserve. Compare bright highlights and saturated colors in the receiving application. For a print workflow, obtain the required color profile and resolution from the printer. A successful JPEG download does not establish press-ready color or compliance with a particular upload limit."
    ]
  ],
  "jfif-vs-jpeg": [
    [
      "Why the extension differs",
      "JFIF defines an interchange convention for JPEG-compressed images. Many files named .jfif are already ordinary JPEG images and can be opened by JPEG-compatible applications. The filename extension is a label; it does not itself determine the internal encoding. A file downloaded with a .jfif extension is not necessarily damaged."
    ],
    [
      "Try a filename-only fix first",
      "Make a copy of the original and change its extension to .jpg using a file manager that displays full extensions. Open the copy in an image viewer and try the intended upload. This approach preserves the original bytes and avoids a new lossy encoding. Make sure the filename does not accidentally become photo.jpg.jfif because extensions are hidden."
    ],
    [
      "When a real conversion is useful",
      "Some receiving systems inspect the internal file structure rather than just the filename. If a renamed genuine JPEG still fails, a fresh JPEG export may help when the source can be decoded. Re-encoding may change metadata and image quality. It cannot repair every damaged file, and renaming an unrelated image format does not turn it into JPEG."
    ],
    [
      "Verify the result without relying on the icon",
      "Check that the downloaded file opens, has the expected dimensions and displays the complete photograph. A JPEG normally starts with the hexadecimal bytes FF D8, but this signature alone does not prove the entire file is valid. An application must still be able to decode it. Keep the source until the receiving system accepts the result."
    ],
    [
      "Troubleshoot persistent upload rejection",
      "If both the renamed copy and a fresh JPEG fail, check the receiving service's file-size limit, pixel dimensions and filename restrictions. Test with a known working JPEG to distinguish an input-file problem from a service problem. Do not repeatedly recompress a photograph when the actual restriction is unrelated to its format."
    ]
  ],
  "webp-and-jpeg-xl": [
    [
      "Two modern formats with different use cases",
      "WebP supports lossy and lossless still images, transparency and animation. JPEG XL supports lossy and lossless compression and can represent high-fidelity image content, including features beyond ordinary JPEG. Support depends on the specific browser, operating system and editor. Check the application that will actually receive the file rather than assuming that support in one viewer implies support everywhere."
    ],
    [
      "Decide whether you need a still image or motion",
      "A JPEG export is a still photograph. It cannot preserve the timing and sequence of an animated WebP or JPEG XL image. If animation is important, use an application that supports the original or an appropriate animated output format. A single exported frame should be treated as a preview, not as a complete replacement for the animated source."
    ],
    [
      "Choose the output based on the artwork",
      "For an opaque photograph intended for an older editor, JPEG is a reasonable compatibility copy. For transparent artwork, use an alpha-capable format such as PNG. For technical diagrams with fine lines and lettering, compare the visibility of those details after conversion. JPEG compression can introduce ringing around sharp edges, so a photograph-friendly setting may be unsuitable for diagrams."
    ],
    [
      "Understand JPEG XL and original JPEG recovery",
      "JPEG XL supports a special lossless recompression mechanism for compatible JPEG bitstreams. That capability is different from decoding a JPEG XL image and encoding its pixels as a new JPEG. Do not assume this site's browser converter reconstructs the original JPEG bytes. Keep the source and use a dedicated reconstruction-capable tool if exact recovery is required."
    ],
    [
      "Check large images and browser memory",
      "Compressed file size is not a reliable estimate of decoded memory use. A 4000 by 4000 image requires about 64 MB for a single eight-bit RGBA pixel buffer, before decoder overhead and additional working copies. This site's image tools have input and decoded-image limits. If a large file fails, use a suitable desktop application or prepare a smaller copy without overwriting the master."
    ]
  ]
});

Object.assign(guideDepth, {
  "pdf-markdown-ai": [
    [
      "Why Markdown is useful for document retrieval",
      "PDF is designed to preserve the appearance of a page, whereas Markdown expresses text structure using headings, lists and links. For a search or retrieval-augmented generation workflow, a readable text representation can be easier to divide into meaningful sections. However, Markdown is not inherently more accurate than PDF. The quality of the extracted text, its organization and its connection to the original document determine whether it is useful."
    ],
    [
      "Check the PDF before extracting",
      "Try selecting a sentence and copying it into a plain text editor. If nothing is selectable, the document may consist of scanned images. If the pasted text contains unexpected characters, the PDF may have incomplete font mappings. The Rapid File Converter tool extracts available text using PDF.js; it does not perform OCR or reconstruct every table and diagram. Use an appropriate OCR workflow for scanned documents and review the recognized text separately."
    ],
    [
      "Preserve technical identifiers and units",
      "Consider a fictional spare-parts table containing part number 00124, quantity 2 and tightening torque 45 N·m. If the extracted text loses the leading zeros or separates the torque from its associated component, the resulting knowledge base can return misleading answers. Compare identifiers, decimal separators, symbols and units against the source. Keep each value associated with its original heading or table row."
    ],
    [
      "Prepare sections for indexing",
      "Divide the reviewed text at meaningful topic boundaries rather than cutting every fixed number of characters without regard to context. Keep a section title, source filename, revision and page reference with each passage. If a warning applies to the procedure that follows, preserve that relationship. Remove repeated running headers only when they do not carry useful revision or identification information."
    ],
    [
      "Handle tables and illustrations deliberately",
      "A two-column service procedure may extract in the wrong order, and a table may appear as a sequence of unrelated words. Reconstruct important tables manually or use a specialized extraction method, then compare the result with the PDF. Preserve references to figures when an illustration is needed to understand the instructions. Do not invent captions or describe unseen diagram details."
    ],
    [
      "Validate before using the document with AI",
      "Choose several questions whose answers you can verify directly in the original PDF. Check whether the extracted text contains the complete supporting passage and whether the retrieval system returns the correct revision. Keep the PDF available for citation and visual review. A successful Markdown download is only the beginning of a reliable knowledge-base workflow, not proof that an AI system will answer correctly."
    ]
  ],
  "word-markdown": [
    [
      "Prepare the Word document using styles",
      "Markdown represents semantic structure rather than fixed page layout. In Word, use Heading 1, Heading 2 and Heading 3 styles for the actual hierarchy instead of manually increasing font size or applying bold. Use real numbered lists and bullet lists rather than typing numbers or symbols into ordinary paragraphs. This gives the conversion engine more useful structural information."
    ],
    [
      "Understand what happens to formatting",
      "A DOCX file can contain headers, footers, page breaks, floating images, text boxes, comments and tracked changes. Markdown has no universal equivalent for many of these features. The site's browser conversion uses Mammoth and Turndown to transform supported document content into Markdown. Do not expect a page-perfect copy or assume that every embedded object is retained."
    ],
    [
      "A worked technical procedure",
      "Imagine a fictional instruction titled Inspection, with a subordinate heading Preparation, followed by three numbered steps and a warning paragraph. After conversion, confirm that Preparation remains subordinate to Inspection, that the steps remain in their intended order and that the warning is still associated with the relevant procedure. If the source relies on a colored text box to identify a warning, add an explicit textual label in the reviewed Markdown."
    ],
    [
      "Manage illustrations and references",
      "Technical publications often depend on numbered figures, callouts and cross-references. Keep the original DOCX and its approved illustrations. Check whether image references in the Markdown resolve to usable files in the destination system. If images are missing or represented differently, export authorized illustrations separately and restore their references. Do not assume that Word's automatic figure numbering remains dynamic in Markdown."
    ],
    [
      "Check tables and links in the destination",
      "Simple tables can be represented by Markdown extensions, but merged cells, nested tables and complex layouts may not translate cleanly. CommonMark itself does not define pipe-table syntax. Preview the output in the actual documentation platform and verify every important table value and hyperlink. If the platform does not support the required structure, use a supported alternative rather than relying on appearance in another editor."
    ],
    [
      "Keep revision control separate from conversion",
      "Use the converted Markdown as a reviewed working copy, not as an automatically approved replacement for a released manual. Record the source revision and compare changes before publishing. Resolve tracked changes and comments in the authorized source workflow first. Review warnings, part numbers and procedure order with the responsible document owner before releasing the new format."
    ]
  ],
  "pdf-text-extraction": [
    [
      "Selectable text is not the same as reading order",
      "A PDF may store individual text fragments at positions on a page rather than as a continuous paragraph. A viewer can display those fragments in the correct visual arrangement while an extractor returns them in a different sequence. Multi-column pages, sidebars and tables are especially susceptible. Always compare the extracted sequence with the visible document."
    ],
    [
      "Distinguish scanned and digitally generated documents",
      "Try selecting a known sentence in the PDF viewer. A scanned page may contain only an image, or it may contain an invisible OCR text layer. The presence of selectable text does not establish that recognition is accurate. This converter reads available text objects and does not add an OCR layer. If OCR is needed, use an appropriate tool and verify the recognized content."
    ],
    [
      "Find errors using known reference values",
      "Choose a distinctive reference number, a date and a measurement from the original document. Search for them in the extracted text and inspect their surrounding sentences. A fictional identifier such as AB-0012 must not become AB-001Z or lose its leading zeros. Compare minus signs, decimal points, degree symbols and accented characters when they affect meaning."
    ],
    [
      "Deal with columns, headers and broken words",
      "Repeated page headers may interrupt sentences, while a word split at the end of a printed line may appear as two fragments. Repair these only after checking the source. A hyphen in a part number may be meaningful and must not be removed by a blanket cleanup rule. Keep page boundaries or source references when the text will be used for search or citation."
    ],
    [
      "Choose a suitable output for the next task",
      "Plain text is convenient for keyword search, text comparison and simple processing. Markdown can add explicit section structure when the extracted material will be edited or indexed. Retain the PDF when exact visual arrangement, signatures, illustrations or page layout matter. Neither text format automatically preserves the complete visual or legal meaning of the source."
    ],
    [
      "Troubleshoot empty or garbled output",
      "If extraction returns no useful text, check for scanned pages, password restrictions or unsupported document structures. If characters are garbled, compare the same passage in another authorized viewer or extraction application. OCR may help with missing character mappings but can introduce new recognition errors. Do not treat a readable-looking result as verified until critical values have been checked."
    ]
  ],
  "email-pdf-records": [
    [
      "Understand the difference between EML and PDF",
      "An EML file can preserve an Internet message's headers, MIME body parts and attachments. A PDF is a presentation-oriented copy that can be convenient for reading, printing and sharing. The PDF does not necessarily retain every header, attachment or authentication-related field. Keep the original EML when the message may need to be examined later."
    ],
    [
      "Prepare a message for conversion",
      "Export the message as EML using the options provided by your email application. A screenshot or copied body text is not the same as an original message file. Confirm that you are authorized to process the message, especially when it contains customer information or confidential attachments. This site's EML to PDF tool uses server processing, so consult the privacy policy before uploading sensitive records."
    ],
    [
      "Verify the message fields",
      "Compare the sender, recipients, subject, displayed date and body with the original message. For the fictional delivery sample on this site, check that order reference SAMPLE-001 and the stated quantities remain readable. Pay attention to the displayed time zone when chronology matters. A visible From field alone does not establish the sender's identity or prove message authenticity."
    ],
    [
      "Handle attachments and inline images separately",
      "An email can include attached documents, embedded images and links to remote content. A PDF rendering may omit some of these items or represent them differently. Save authorized attachments separately and record their relationship to the original message. Avoid opening unexpected attachments or enabling remote content simply to reproduce the original appearance."
    ],
    [
      "Organize a business record",
      "For a fictional purchase-order correspondence, retain the EML and its associated attachments in the approved records system, then create a PDF reading copy if useful. Use a consistent filename containing a non-sensitive reference and date. Keep related messages in chronological order. Follow your organization's retention and access rules rather than assuming that a converted PDF replaces the original record."
    ],
    [
      "When the PDF is not enough",
      "If a dispute, audit or formal investigation requires original message metadata, consult the responsible records or legal professional about preservation requirements. Do not modify the original EML to make its PDF easier to read. For confidential correspondence that cannot leave an approved environment, use an authorized local email or PDF application instead of an online server converter."
    ]
  ]
});

Object.assign(guideDepth, {
  "csv-json-identifiers": [
    [
      "Decide which columns are identifiers",
      "A CSV field containing 00124 could represent a part number, postal code or quantity. The characters alone do not establish its meaning. Preserve identifiers as strings, even when they contain only digits. Convert quantities to numbers only when the receiving system requires that type. The browser converter preserves CSV values as strings rather than guessing their intended types."
    ],
    [
      "A worked inventory example",
      "Consider a CSV with header id,name,qty and a row 001,bolt,4. A string-preserving JSON representation is {\"id\":\"001\",\"name\":\"bolt\",\"qty\":\"4\"}. If the destination schema requires a numeric quantity, explicitly change qty to 4 after validating the field. Changing id to numeric 1 would lose information that cannot reliably be recovered later."
    ],
    [
      "Handle delimiters and quoted fields",
      "A description such as Bolt, zinc plated contains a comma that belongs inside the field. In comma-separated CSV it must be quoted. Embedded double quotes are normally escaped by doubling them. A parser that simply splits each line at commas will misinterpret these records. Check the detected delimiter and inspect descriptions containing punctuation or line breaks."
    ],
    [
      "Check empty values and headers",
      "An empty field is not necessarily a missing value or numeric zero. Agree on the destination convention before transforming it. Duplicate column names can cause ambiguous JSON object keys; rename them deliberately in the source. Compare the number of records and field names with the original, allowing for the header row."
    ],
    [
      "Avoid spreadsheet type conversion",
      "Opening CSV directly in a spreadsheet can remove leading zeros, interpret identifiers as dates or display long numbers in scientific notation. Import the file with identifier columns explicitly set to text. If the spreadsheet has already altered a value, return to the original export rather than guessing the missing characters."
    ],
    [
      "Validate the destination schema",
      "Parse the JSON and inspect representative records including the first and last rows, blank fields and identifiers. Confirm that strings, numbers and null values match the receiving application's schema. Keep the original CSV and document any intentional type changes so that the conversion can be repeated consistently."
    ]
  ],
  "json-vs-yaml": [
    [
      "Choose a format for the receiving application",
      "JSON uses explicit braces, brackets and quoted property names. YAML can represent mappings and sequences with indentation and supports comments. Both are commonly used for configuration, but the application determines which syntax and schema it accepts. A valid YAML document is not necessarily a valid configuration for a particular service."
    ],
    [
      "Preserve scalar types deliberately",
      "In JSON, {\"enabled\":true,\"quantity\":4,\"code\":\"001\"} contains a boolean, a number and a string. An equivalent YAML mapping can use enabled: true, quantity: 4 and code: \"001\" on separate lines. Keep the identifier quoted. YAML parsers and schema versions can differ in how they interpret unquoted scalars, especially values resembling dates or booleans."
    ],
    [
      "Understand comments and advanced YAML features",
      "JSON has no standard comment syntax. Converting a commented YAML configuration to JSON therefore loses those comments unless they are stored as explicit data. YAML anchors, aliases, custom tags and non-string mapping keys may not have direct JSON equivalents. Do not assume that converting back to YAML will recreate the original formatting or structure."
    ],
    [
      "Troubleshoot indentation and duplicate keys",
      "Use consistent spaces for indentation and inspect nested mappings and lists. Tabs are not permitted for YAML indentation. Duplicate keys can be rejected or handled differently by parsers; resolve them explicitly rather than relying on whichever value happens to survive. For JSON, check trailing commas, unquoted keys and unmatched brackets."
    ],
    [
      "Protect configuration secrets",
      "Configuration files may contain access tokens, passwords and internal service addresses. This site's JSON and YAML converters process file contents in the browser, but local processing does not make sharing the output safe. Use sanitized examples when reporting problems and never paste credentials into a public issue tracker."
    ],
    [
      "Test before replacing a live configuration",
      "Keep a backup of the original. Parse the converted file using the actual destination application or its configuration validator, then compare the resulting values and types. Test changes in a non-production environment when available. Syntax validity alone does not establish that required settings, permissions or service dependencies are correct."
    ]
  ],
  "parquet-vs-csv": [
    [
      "Why analytical storage differs from text exchange",
      "Parquet is a typed columnar format designed for efficient storage and analytical reading. CSV is a text representation of rows and fields that many spreadsheet and database applications accept. Parquet can preserve schema information and support efficient reads of selected columns. CSV is convenient for exchange but does not carry an equivalent typed schema."
    ],
    [
      "Estimate the export without assuming a compression ratio",
      "A Parquet file may be much smaller than its CSV export because of encoding, compression and repeated values. There is no universal size multiplier. Export a representative subset in an appropriate analytical application when planning a large job. This site's browser converter uses DuckDB WebAssembly and has input and output limits; compressed input size alone does not predict browser memory consumption."
    ],
    [
      "Preserve identifiers and precise values",
      "A dataset may contain a string identifier 00042 alongside a decimal amount and a timestamp. CSV can represent their textual values, but the receiving application may infer different types. Import identifier columns as text and check decimal precision. Avoid relying on spreadsheet display formatting to establish that the underlying values are unchanged."
    ],
    [
      "Handle timestamps and null values",
      "Record the source timestamp type and intended time-zone interpretation before export. CSV does not provide a universal typed representation of timestamps or missing values. An empty string and a null may become difficult to distinguish depending on export settings. Agree on a null convention and compare representative values with the source schema."
    ],
    [
      "Nested data needs a separate decision",
      "Parquet can represent nested structures such as lists and records. A flat CSV table has no standard nested type system. Depending on the exporter, nested values may be serialized as text or require flattening. Decide whether to retain a structured format, create separate related tables or flatten specific fields before exchanging the data."
    ],
    [
      "Verify the exported dataset",
      "Compare row counts, column names, null counts and representative minimum and maximum values using an appropriate data tool. Check long identifiers, non-ASCII text and timestamps. Keep the Parquet master and its schema. If the export is too large for the browser, use an authorized local analytical application rather than splitting records without preserving their relationships."
    ]
  ],
  "caf-mp3-recordings": [
    [
      "A container is not an audio codec",
      "CAF is Apple's Core Audio Format, a container that can hold audio encoded with different codecs. Two files with the same .caf extension may therefore have different decoding requirements. MP3 is a widely supported lossy audio format. Converting CAF to MP3 requires decoding the source audio and encoding a new output; changing the filename is not sufficient."
    ],
    [
      "Choose bitrate for the recording's purpose",
      "For spoken notes, intelligibility is often more important than preserving a stereo music recording's spatial detail. Compare available bitrate and channel settings using a short representative recording. Higher bitrate generally allows more information to be retained by the encoder, but it cannot restore detail missing from the source. Keep the original when archival fidelity matters."
    ],
    [
      "Estimate download size",
      "At a constant 128 kilobits per second, a ten-minute recording contains approximately 128000 × 600 ÷ 8 = 9600000 bytes of encoded audio, or 9.6 MB in decimal units, before metadata and container overhead. Variable-bitrate encoding can produce a different size. Use this estimate for planning, then check the actual download."
    ],
    [
      "Check duration and channel layout",
      "Compare the source and output duration in a suitable player. Listen to the beginning, middle and end, including quiet speech or complex music. Check whether both channels are present when stereo matters. Small timing differences can arise from encoding delay or padding; a substantially shortened recording requires investigation."
    ],
    [
      "Troubleshoot unsupported CAF recordings",
      "The source codec may not be supported by the browser conversion engine even when the CAF container is recognized. Try opening the original in its originating application. If available, export a PCM WAV copy and use an appropriate audio conversion workflow. Do not repeatedly encode an already lossy MP3 when a higher-quality original is available."
    ],
    [
      "Understand browser processing limits",
      "The site's CAF converter runs an FFmpeg-based engine in the browser. Audio decoding and encoding require working memory in addition to the compressed input. Large recordings can exceed the tool's limits or the device's available resources. Keep the original file and use an authorized desktop application for recordings that cannot be processed reliably on the device."
    ]
  ]
});

for (const [slug,sections] of Object.entries({
  "step-vs-stl": [
    [
      "Diagnose a 25.4-fold scale error",
      "If a nominal 12 mm bore measures 304.8 mm after importing a mesh, the receiving application may have interpreted millimetre coordinates as inches. Conversely, a measurement near 0.4724 mm suggests the opposite unit conversion. Check import units before changing geometry. Measure at least two independent features to distinguish a uniform scale error from a damaged model."
    ],
    [
      "Compare mesh quality using the same part",
      "Export the sample bracket using Draft, Standard and Fine settings. Record the file size and inspect the circular bore in the same viewer at the same zoom. A smaller chord deviation can improve surface approximation while increasing triangle count. Choose the coarsest mesh that satisfies the actual downstream requirement; do not infer a manufacturing tolerance from the quality label."
    ],
    [
      "Prepare a controlled engineering handoff",
      "Include the part number, revision, intended units and approved drawing with the STEP master. If supplying an STL for printing, identify it as a derived mesh. The recipient should confirm dimensions and intended use before accepting the file. A mesh repair that closes a gap may change geometry, so compare the repaired result against the original before using it."
    ]
  ],
  "interactive-3d-pdf": [
    [
      "Separate viewer problems from conversion problems",
      "A PDF may show its static poster while interactive content is disabled or unsupported. Download it and open it in a compatible desktop reader rather than relying on a browser tab. Follow the reader's security guidance and enable interactive content only for a trusted file. If the model is still unavailable, test the known sample in the same reader before blaming the source STEP."
    ],
    [
      "Create a useful supplier review package",
      "For a fictional bracket quotation, include the part reference, revision and a separate dimensioned drawing. Ask the supplier to rotate the interactive model and identify the mounting faces and bore. A 3D PDF helps explain shape but does not replace the STEP master or released tolerances. Agree on which file governs production."
    ],
    [
      "Check what the recipient actually receives",
      "Open the downloaded PDF on a second machine or in the recipient's intended reader. Verify the static view, model rotation and visibility of important features. If the recipient cannot use interactive content, provide a conventional drawing or screenshots as a separate fallback. Do not assume that a mobile PDF reader supports PRC."
    ]
  ],
  "glb-for-3d-printing": [
    [
      "Calculate the intended print scale",
      "A model with a bounding-box width of 0.12 metres should become 120 mm with metre-to-millimetre conversion. If a slicer reports 0.12 mm, the model is one thousand times too small. Confirm the source scene's scale before applying a correction, since some authoring workflows use unconventional units."
    ],
    [
      "Identify geometry that needs preparation",
      "A game asset can use a single plane for a leaf, transparent textures for holes or animation for a moving assembly. These visual techniques do not create printable solid volume. Bake the intended static geometry in a suitable editor, add physical wall thickness where necessary and inspect disconnected components before exporting."
    ],
    [
      "Check the mesh in the slicer",
      "Inspect layer previews through thin features and internal cavities. Look for missing walls, unsupported islands and unexpected filled holes. If the slicer repairs the mesh automatically, compare the repaired shape with the intended model. The conversion tool's triangle limit protects processing resources; it does not establish that the resulting model is printable."
    ]
  ],
  "svg-dxf-cutting": [
    [
      "Calculate the scale from a reference feature",
      "A 100-unit-wide SVG outline intended to measure 25 mm needs a scale of 0.25 mm per unit if those are the coordinates being converted. Check the viewBox and transformations first. The converter's default CSS-pixel scale is approximately 0.26458 mm per unit. Measure the resulting DXF in the destination application rather than relying on the source screen size."
    ],
    [
      "Check the effect of curve segmentation",
      "A circular path represented by short straight segments can appear smooth at ordinary zoom but produce faceted edges or excessive machine moves. Compare the exported contour with the original at the intended physical size. Choose segmentation appropriate to the machine and material, and use a CAD-native curve workflow when exact arcs are required."
    ],
    [
      "Prepare a cutting acceptance checklist",
      "Convert text to paths, remove hidden or duplicate geometry and decide whether thick strokes represent centerlines or outlines. Inspect closed contours, units and mirrored orientation in the destination application. Run the machine's approved simulation and test-cut procedure before using production material."
    ]
  ],
  "3mf-vs-stl": [
    [
      "Recognize a project that should stay in 3MF",
      "A multicolor print project may contain several objects, material assignments and slicer-specific settings. An STL export cannot preserve that complete project. Keep the 3MF master when another user needs to modify the print setup; use STL only when the destination needs the derived surface geometry."
    ],
    [
      "Check repeated parts and placements",
      "Consider a build plate containing two copies of a bracket, with one rotated. After export, compare the number of visible components and their positions against the source. The converter processes build placements, but STL cannot identify separate project objects in the same way as 3MF. Recheck orientation and spacing in the receiving slicer."
    ],
    [
      "Verify units and slice again",
      "3MF declares units, while STL does not. Confirm millimetre interpretation in the receiving application and measure a known feature. Reapply layer height, support and material settings as appropriate. Compare the new layer preview against the intended print before starting a job."
    ]
  ],
  "pdf-coreldraw-editing": [
    [
      "Determine the source object type before editing",
      "Zoom into a PDF and try selecting text in a compatible reader. Selectable text suggests that text objects may exist, but does not guarantee editable text after import. A sharp vector outline may already have been converted to curves. A scanned page may be a single bitmap. Inspect the imported objects in CorelDRAW to determine which case applies."
    ],
    [
      "Worked example: change a product label",
      "Suppose a label requires a new model number. Import a copy of the PDF and select the model number with the Text tool. If it is editable, confirm the correct font and spacing. If it consists of curves, obtain the original artwork or recreate the text with authorized fonts. If the label is rasterized, editing requires reconstruction rather than a simple format conversion."
    ],
    [
      "Save for the recipient's CorelDRAW version",
      "The assisted conversion uses installed CorelDRAW, not a renamed PDF. Save a copy using a version supported by the recipient, then reopen that CDR and inspect the modified objects, page size and clipping. Export a fresh PDF proof and compare it with the intended design. Keep the original PDF and any editable source artwork."
    ]
  ],
  "cdr-print-proof": [
    [
      "Build a page-by-page approval record",
      "For a fictional four-page brochure, record the expected page order, finished trim dimensions and revision before export. Compare each page with the approved artwork and note any differences in fonts, photos or linework. A correct first page does not establish that the remaining pages imported correctly."
    ],
    [
      "Check trim and bleed separately",
      "For a 210 × 297 mm finished sheet with a printer-requested 3 mm bleed on every edge, the artwork needs coverage extending to 216 × 303 mm. This is an illustrative requirement, not a universal print standard. Ask the printer which PDF page boxes, marks and output profile are required. A larger PDF page alone does not prove that artwork extends into the bleed."
    ],
    [
      "Escalate color-critical or complex artwork",
      "Check spot-color names, overprint behavior and separations using an appropriate prepress application. A browser preview or saved CDR miniature cannot validate those properties. If LibreOffice import changes a clipped photograph or typeface, use the original CorelDRAW installation and the printer's approved export settings. Retain the signed-off proof and source revision."
    ]
  ]
})) guideDepth[slug].push(...sections);

for (const [slug,sections] of Object.entries({
  "heic-vs-jpg": [
    [
      "Check upload requirements separately from image quality",
      "A portal may require JPEG, a maximum file size and minimum pixel dimensions. Converting a 4032 × 3024 photograph changes its encoding but does not necessarily reduce its dimensions. Check the downloaded size against the portal limit. If resizing is required, use a separate image editor and retain the original."
    ],
    [
      "Inspect orientation and appearance",
      "Compare the original and JPEG in the same display environment. Check portrait orientation, bright highlights and skin tones. Modern phone images may contain HDR or auxiliary information that ordinary JPEG cannot retain. For an important photograph, keep the original HEIC and any associated motion component."
    ]
  ],
  "avif-vs-png": [
    [
      "Test transparency on two backgrounds",
      "Place the exported PNG over white and dark backgrounds in an image editor. Inspect partially transparent edges around lettering and shadows. A white fringe that is invisible on a white page can become obvious on a dark interface. Compare against the decoded source before approving the asset."
    ],
    [
      "Estimate decoded memory rather than compressed size",
      "A 4000 × 3000 image contains 12 million pixels. A single four-byte-per-pixel RGBA buffer requires about 48 MB, excluding decoder and encoder buffers. Even a small compressed AVIF can require substantial memory. Use a smaller source when the device cannot complete the conversion."
    ]
  ],
  "avif-vs-jpg": [
    [
      "Choose a quality setting using a representative crop",
      "Export the same photograph at two JPEG quality settings and compare hair, foliage, small text and smooth gradients at 100 percent zoom. Record actual output sizes rather than assuming a fixed compression ratio. Choose the smaller acceptable result for the intended display."
    ],
    [
      "Separate compatibility from archival fidelity",
      "JPEG is useful for recipients with older software, but it cannot retain transparency or all HDR characteristics. For an AVIF graphic with transparent corners, choose a background deliberately or use PNG instead. Keep the AVIF master rather than treating the JPEG as a lossless replacement."
    ]
  ],
  "jfif-vs-jpeg": [
    [
      "When renaming is enough",
      "If a trusted viewer confirms that a JFIF file already contains valid JPEG data, an extension-only change on a copy may satisfy a form that checks filenames. This does not alter the encoded image. If the application rejects the actual file structure, a fresh JPEG export may help, but introduces another lossy encoding step."
    ],
    [
      "Check physical size separately from pixels",
      "A 1200-pixel-wide image printed at four inches corresponds to 300 pixels per inch. The same image printed at eight inches corresponds to 150 pixels per inch. Inspect the print application's placement size rather than relying on a density tag that may change during re-encoding."
    ]
  ],
  "webp-and-jpeg-xl": [
    [
      "Identify animation before converting",
      "Open the source in a viewer that supports its format and check whether it contains moving frames. A still JPEG cannot reproduce animation. If the movement is important, keep the original or use a suitable animation conversion workflow rather than accepting a single still image."
    ],
    [
      "Plan a compatible delivery copy",
      "For an older publishing application, export a JPEG and check fine lettering, dimensions and background appearance. Keep the WebP or JPEG XL master for future delivery. Compare actual file sizes because a modern compressed image can become substantially larger after JPEG encoding."
    ]
  ],
  "pdf-markdown-ai": [
    [
      "Create traceable document chunks",
      "For a fictional maintenance manual, retain the document identifier, revision and source page reference alongside extracted text. Split at meaningful section boundaries after checking reading order. A warning separated from the procedure it governs can produce misleading retrieval results."
    ],
    [
      "Test retrieval with known answers",
      "Choose a few questions whose answers are visible in the original document, including a part number, a numeric limit and an exception. Compare retrieved text against the source. If a table row loses its column association, correct the extraction before indexing. Do not treat a successful text export as evidence of accurate AI answers."
    ]
  ],
  "word-markdown": [
    [
      "Check numbered procedures and references",
      "A procedure may refer to Figure 3 or Step 7 even after images or automatic numbering are lost. Compare the converted list against the approved document and repair broken references. Preserve warnings beside their associated steps rather than moving them into a detached notes section."
    ],
    [
      "Review the Markdown in its destination renderer",
      "Different Markdown implementations support different table, list and HTML extensions. Open the output in the intended documentation system, verify heading hierarchy and links, and check code blocks for accidental formatting. Keep the DOCX master until the converted document is approved."
    ]
  ],
  "pdf-text-extraction": [
    [
      "Diagnose an apparently empty page",
      "Try selecting a known word in the original PDF viewer. If the page is only a scanned image, text extraction cannot recover its words without OCR. If selection works but extraction produces unexpected characters, font encoding or reading order may be involved. Compare with an approved OCR or extraction workflow."
    ],
    [
      "Check numeric context",
      "In a two-column specification table, a value such as 25 may become detached from its unit or row heading. Search for the complete reference in the extracted text and compare neighboring entries against the original page. Preserve page references and manually correct critical associations before using the text as a record."
    ]
  ],
  "email-pdf-records": [
    [
      "Distinguish readable copies from original evidence",
      "For a fictional purchase confirmation, retain the EML and authorized attachments alongside the PDF. The PDF helps colleagues read the correspondence, while the original preserves message structure and headers. A printed sender address alone does not authenticate the sender."
    ],
    [
      "Use a consistent filing convention",
      "Store the original and derived PDF under a shared record identifier, such as SAMPLE-001, with an appropriate date and revision. Check the subject, recipients and attachment names before filing. Apply your organization's access and retention rules to both files, not just the original message."
    ]
  ],
  "csv-json-identifiers": [
    [
      "Distinguish identifier fields from quantities",
      "An inventory record can contain code 001 and quantity 4. The code should remain a string even if it consists entirely of digits. The quantity may need conversion to a number for arithmetic. Define those rules explicitly in the receiving application instead of applying automatic numeric conversion to every field."
    ],
    [
      "Test difficult records before importing",
      "Include a quoted description containing a comma, an empty field and a non-ASCII name in a sanitized test file. Parse the resulting JSON and compare each field against the expected value. Check null handling and record counts. Keep a copy of the source and the agreed destination schema."
    ]
  ],
  "json-vs-yaml": [
    [
      "Test precision-sensitive configuration values",
      "A numeric identifier of 9007199254740993 cannot be represented exactly by ordinary JavaScript numbers. If exact digits matter, use a string where the receiving schema permits it or a precision-preserving parser. Compare parsed values rather than trusting visually similar formatting."
    ],
    [
      "Validate a configuration change in isolation",
      "Convert a sanitized copy, check required keys and types with the receiving application's validator, and test it outside production when possible. A successful syntax conversion does not prove that service addresses, permissions or dependencies are correct. Retain the previous working configuration for recovery."
    ]
  ],
  "parquet-vs-csv": [
    [
      "Compare a representative subset",
      "Before exporting a large dataset, identify columns with long identifiers, decimal amounts, timestamps and missing values. Compare representative records in both formats using an appropriate data engine. Do not infer that a spreadsheet's rounded display represents the exact underlying value."
    ],
    [
      "Keep a schema alongside the exchange file",
      "Document the source column types, timestamp convention and missing-value representation when sharing CSV. If nested records need flattening, define the transformation and preserve parent identifiers. Keep the Parquet master so the original typed structure remains available for later analysis."
    ]
  ],
  "caf-mp3-recordings": [
    [
      "Compare speech and music settings",
      "For a five-minute recording, 64 kbps corresponds to approximately 2.4 MB and 192 kbps to 7.2 MB before overhead. Try mono for speech when stereo separation is unnecessary. For music, listen for changes in cymbals, quiet passages and spatial detail before choosing a lower bitrate."
    ],
    [
      "Preserve the recording master",
      "Keep the original CAF if it contains important metadata, higher-resolution audio or multiple streams. The browser MP3 converter selects the first audio stream and removes source metadata. Compare duration and representative playback before sharing, and use the original rather than repeatedly re-encoding an MP3."
    ]
  ]
})) guideDepth[slug].push(...sections);

// Informational search intent; existing guide URLs and tool associations remain unchanged.
for (const [slug,title,heading,paragraph] of [
  [
    "heic-vs-jpg",
    "HEIC vs JPG: which image format is better for iPhone photos?",
    "When to convert HEIC to JPG",
    "Convert HEIC to JPG when a website, Windows application or recipient cannot open the original iPhone image. Keep HEIC for your photo archive; JPEG compatibility comes at the cost of some image information."
  ],
  [
    "avif-vs-png",
    "AVIF vs PNG: image quality, transparency and file size",
    "When to convert AVIF to PNG",
    "Convert AVIF to PNG for transparent graphics in an editor that lacks AVIF support. Compare the alpha channel and dimensions rather than expecting a smaller file."
  ],
  [
    "avif-vs-jpg",
    "AVIF vs JPG: compression, quality and compatibility",
    "When to convert AVIF to JPG",
    "Convert AVIF to JPG for a photo upload that accepts JPEG but not AVIF. Select a suitable background if the original has transparency."
  ],
  [
    "jfif-vs-jpeg",
    "JFIF vs JPG: what is a JFIF file and how do you open it?",
    "How to change JFIF to JPG",
    "Try changing the extension of a copy of a valid JPEG first. Use a JFIF to JPG converter when the receiving software requires a newly encoded image."
  ],
  [
    "webp-and-jpeg-xl",
    "WebP vs JPEG XL: image compatibility and JPG conversion",
    "Opening WebP and JXL files in older editors",
    "Convert WebP to JPG or JXL to JPG when a recipient needs a conventional JPEG still image. Retain the original for transparency, animation or HDR information."
  ],
  [
    "step-vs-stl",
    "STEP vs STL: CAD files and 3D printing differences",
    "How to prepare a STEP file for an STL slicer",
    "A STEP to STL converter creates a triangle mesh from CAD geometry. Select an appropriate mesh quality and verify dimensions in millimetres before slicing."
  ],
  [
    "interactive-3d-pdf",
    "How to create and open an interactive 3D PDF from STEP",
    "Sharing STEP models as 3D PDF files",
    "Use STEP to 3D PDF conversion when a reviewer needs to rotate a model rather than edit CAD geometry. Confirm that the recipient has a compatible desktop PDF viewer."
  ],
  [
    "glb-for-3d-printing",
    "How to convert GLB models for 3D printing",
    "Preparing GLB to STL geometry",
    "Before GLB to STL conversion, distinguish actual surface geometry from visual textures. Verify scale, closed surfaces and wall thickness in the slicer."
  ],
  [
    "svg-dxf-cutting",
    "SVG vs DXF: choosing files for laser cutting and CAD",
    "How to prepare SVG for DXF conversion",
    "Before converting SVG to DXF, turn lettering into paths and simplify unsupported effects. Measure a calibration shape in the exported CAD drawing before cutting."
  ],
  [
    "3mf-vs-stl",
    "3MF vs STL: which format is better for 3D printing?",
    "When to convert 3MF to STL",
    "Convert 3MF to STL for a workflow that cannot import 3MF. Recheck part placement, scale and print settings because STL does not store the complete print project."
  ],
  [
    "pdf-markdown-ai",
    "How to convert PDF to Markdown for AI and RAG",
    "Preparing PDF text for Markdown retrieval",
    "PDF to Markdown conversion can make selectable text easier to index in a retrieval-augmented generation system. Review column order and tables before splitting text into chunks."
  ],
  [
    "word-markdown",
    "Word to Markdown: DOCX conversion for technical documentation",
    "Preparing DOCX files for Markdown conversion",
    "Use Word heading styles and ordinary lists before DOCX to Markdown conversion. Verify links and heading levels in the resulting Markdown document."
  ],
  [
    "pdf-text-extraction",
    "How to extract text from PDF files: TXT and OCR explained",
    "PDF to TXT versus OCR",
    "Use PDF to text conversion when the document already contains selectable text. A scanned image needs OCR before its words can be extracted reliably."
  ],
  [
    "email-pdf-records",
    "How to save EML email files as PDF records",
    "Converting EML to PDF for record keeping",
    "Use EML to PDF conversion for a readable copy of an email. Retain the original EML when attachments, message headers or authentication details matter."
  ],
  [
    "csv-json-identifiers",
    "How to convert CSV to JSON without losing leading zeros",
    "Preserving CSV identifiers in JSON",
    "When converting CSV to JSON, treat account codes and part numbers as strings rather than numeric quantities. Verify that leading zeros survive parsing in the destination application."
  ],
  [
    "json-vs-yaml",
    "JSON vs YAML: differences in configuration files",
    "Converting JSON to YAML and back",
    "Use JSON to YAML conversion for a more human-readable configuration, or YAML to JSON when an API requires JSON. Compare parsed values and check large integers."
  ],
  [
    "parquet-vs-csv",
    "Parquet vs CSV: file size, schema and spreadsheet compatibility",
    "When to convert Parquet to CSV for Excel",
    "Use Parquet to CSV conversion to exchange a dataset with spreadsheet users. Retain the original Parquet file because CSV cannot preserve the typed column schema."
  ],
  [
    "pdf-coreldraw-editing",
    "How to edit a PDF in CorelDRAW: PDF to CDR explained",
    "Preparing a PDF for native CDR conversion",
    "PDF to CDR conversion requires a native writer or the supported Windows method with CorelDRAW installed. Inspect text, vectors and raster artwork separately after opening the file."
  ],
  [
    "cdr-print-proof",
    "How to convert CDR to PDF and check print quality",
    "Checking a CorelDRAW PDF export",
    "After CDR to PDF conversion, compare page dimensions, fonts and artwork with the original drawing. Confirm bleed, color and PDF requirements with the printer."
  ],
  [
    "caf-mp3-recordings",
    "How to convert Apple CAF audio to MP3",
    "Choosing MP3 settings for a CAF recording",
    "CAF to MP3 conversion makes a recording easier to share with ordinary audio players. Choose a suitable bitrate and compare playback duration with the original."
  ]
]) {
  const guide = guides.find(g => g.slug === slug);
  guide.title = title;
  guideDepth[slug].unshift([heading,paragraph]);
}

for (const [slug,intro] of [
  [
    "heic-vs-jpg",
    "HEIC vs JPG: compare compatibility, compression and photo quality before exporting iPhone images."
  ],
  [
    "avif-vs-png",
    "AVIF vs PNG: compare transparency, compression and image quality for editing and web delivery."
  ],
  [
    "avif-vs-jpg",
    "AVIF vs JPG: compare photo compression, compatibility and quality when choosing an image format."
  ],
  [
    "jfif-vs-jpeg",
    "JFIF vs JPG: understand JPEG file extensions, when renaming works and when to convert an image."
  ],
  [
    "webp-and-jpeg-xl",
    "Compare WebP and JPEG XL compatibility, transparency and image quality before exporting a JPEG copy."
  ],
  [
    "step-vs-stl",
    "STEP vs STL: understand CAD geometry, mesh quality and scale before preparing a model for 3D printing."
  ],
  [
    "interactive-3d-pdf",
    "Learn how to create an interactive 3D PDF from STEP and check viewer compatibility before sharing CAD models."
  ],
  [
    "glb-for-3d-printing",
    "Prepare GLB models for 3D printing by checking mesh geometry, scale and material limitations."
  ],
  [
    "svg-dxf-cutting",
    "SVG vs DXF: compare vector and CAD formats for laser cutting, including scale and curve accuracy."
  ],
  [
    "3mf-vs-stl",
    "3MF vs STL: compare print settings, geometry and slicer compatibility before converting a 3D model."
  ],
  [
    "pdf-markdown-ai",
    "Learn how PDF to Markdown extraction can prepare selectable text for AI and RAG, and how to check reading order."
  ],
  [
    "word-markdown",
    "Word to Markdown: prepare DOCX headings, lists and links for text-based technical documentation."
  ],
  [
    "pdf-text-extraction",
    "Learn how to extract text from PDF files, check reading order and identify when scanned pages require OCR."
  ],
  [
    "email-pdf-records",
    "Learn how to save EML email files as PDF records while retaining original headers and attachments."
  ],
  [
    "csv-json-identifiers",
    "Learn how CSV to JSON conversion can preserve leading zeros in identifiers and how to validate exported records."
  ],
  [
    "json-vs-yaml",
    "JSON vs YAML: compare syntax, configuration structure and conversion limitations."
  ],
  [
    "parquet-vs-csv",
    "Parquet vs CSV: compare typed schemas, file size and spreadsheet compatibility before exporting data."
  ],
  [
    "pdf-coreldraw-editing",
    "Learn how PDF to CDR conversion works in CorelDRAW and why flattened artwork may remain uneditable."
  ],
  [
    "cdr-print-proof",
    "Learn how to check CDR to PDF exports for page dimensions, fonts, artwork and print requirements."
  ],
  [
    "caf-mp3-recordings",
    "Learn how CAF to MP3 conversion works and choose bitrate settings for sharing Apple audio recordings."
  ]
]) guides.find(g=>g.slug===slug).intro=intro;
guides.find(g=>g.slug==='caf-mp3-recordings').title='CAF to MP3: how to convert Apple audio recordings';
guideDepth['caf-mp3-recordings'][0][0]='CAF to MP3 bitrate settings';
guideDepth['pdf-coreldraw-editing'][0][0]='Preparing artwork for PDF to CDR conversion';
