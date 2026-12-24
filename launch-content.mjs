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

export const evidence = {
  "avif-to-png": [
    "Use PNG for editing transparent artwork; retain AVIF for compact delivery.",
    "The supplied chart has 64 × 48 = 3,072 pixels. An uncompressed 8-bit RGBA representation requires 12,288 bytes before container overhead; the actual PNG size depends on compression.",
    "Compare decoded dimensions and alpha in an editor; the opaque chart checks dimensions but not transparency."
  ],
  "jfif-to-jpg": [
    "Try renaming a copy first if the receiving application only checks the extension. Re-encode when a fresh JPEG is required.",
    "The supplied JFIF fixture is a JPEG file copied with a .jfif extension. Compare the original and renamed copy byte for byte before deciding to re-encode.",
    "Check the JPEG signature and dimensions. Do not interpret a smaller output as proof of unchanged quality."
  ],
  "step-to-stl": [
    "Use STEP for exact surface exchange and STL for a slicer that needs triangles.",
    "The supplied clevis has a 12 mm bore. If a slicer interprets millimetres as inches, that feature becomes 304.8 mm, a 25.4-fold scale error.",
    "Measure the bore and bounding box; inspect curved surfaces and mesh closure before printing."
  ],
  "csv-to-json": [
    "Keep CSV for tabular exchange; use JSON when the receiving system expects named fields.",
    "The supplied inventory should yield two objects, with id values \"001\" and \"002\" and qty values \"4\" and \"8\" as strings.",
    "Parse the output and check record count, keys and exact string values. A spreadsheet may remove leading zeros when reopened."
  ],
  "glb-to-stl": [
    "Use GLB for textured scenes and STL for triangle-based printing workflows.",
    "The supplied triangle has two perpendicular 0.01 m edges, equivalent to 10 mm. A binary STL with one triangle occupies 134 bytes: 80-byte header, 4-byte count and 50-byte record.",
    "Check both dimensions and triangle count. This open triangle is a scale fixture, not a printable solid."
  ],
  "svg-to-dxf": [
    "Use SVG for illustration and DXF for geometry exchange with CAD or cutting software.",
    "The supplied square has four 10-unit sides. At 1 mm per unit its perimeter is 40 mm. The expected DXF contains four line segments.",
    "Measure the sides in CAD and check closure. Screen coordinates may be reflected vertically during conversion."
  ],
  "pdf-to-markdown": [
    "Use Markdown for searchable notes and retrieval pipelines, and retain PDF for authoritative layout.",
    "A page with two columns may extract text in an unexpected order. Compare a known sentence and its adjacent text rather than relying on the presence of a heading.",
    "Inspect table rows and page boundaries before indexing; do not use extracted text as an authoritative replacement for the original."
  ],
  "parquet-to-csv": [
    "Keep Parquet for typed analytical data; use CSV for simple spreadsheet interchange.",
    "A nullable integer column and a text identifier column may look similar after CSV export, but CSV does not preserve the original type schema.",
    "Compare row counts and null handling with the original query. Import identifiers explicitly as text."
  ],
  "pdf-to-cdr": [
    "Use native CorelDRAW when editable artwork is required. PDF is a delivery format, not a guarantee of editable objects.",
    "A PDF containing a raster logo cannot recover the original vector paths simply by saving to CDR. Outlined text may remain shapes rather than editable text.",
    "Open the output in CorelDRAW and inspect objects, fonts and page dimensions. The online writer requires a configured native engine; the Windows script requires installed CorelDRAW."
  ],
  "step-to-3d-pdf": [
    "Use interactive PDF for review and STEP for engineering exchange.",
    "The supplied clevis PDF is intended for a compatible desktop viewer. A static browser preview is not evidence that the embedded model is missing.",
    "Inspect the PDF for a 3D annotation and PRC stream, then rotate the model in a compatible viewer. Keep the original STEP for dimensional approval."
  ]
};

export const converterDepth = {
  "avif-to-png": [
    [
      "Convert a transparent AVIF without adding a background",
      "Select an .avif image, click Convert and inspect the preview before downloading PNG. There is no JPEG-style quality slider because the output uses PNG compression. The converter draws the decoded image onto a browser canvas and exports PNG. It does not deliberately flatten transparent pixels onto a solid background."
    ],
    [
      "Check the output for your editing workflow",
      "Open the PNG in your editor and inspect the alpha channel, particularly around fine lettering and curved edges. The supplied 64 × 48 sample provides a small compatibility check: the output should retain those dimensions. For your own artwork, compare dimensions with the original and inspect partially transparent edges over contrasting backgrounds."
    ],
    [
      "Why the PNG may be larger",
      "PNG encodes decoded pixels losslessly, while AVIF can use efficient lossy compression. A larger output is not necessarily a conversion error. If you only need an opaque photograph for an older application, consider AVIF to JPG instead. PNG is preferable when transparency is required."
    ],
    [
      "If your AVIF cannot be decoded",
      "This converter relies on browser image decoding. Try a current browser or check the original in an application that supports AVIF. The tool accepts files up to 20 MiB and decoded images up to 16 million pixels. A compressed image below the upload-size limit can still exceed the pixel limit. Original HDR and metadata are not preserved."
    ]
  ],
  "avif-to-jpg": [
    [
      "Choose the JPEG settings",
      "Select an AVIF still image and start with the default quality setting of 85%. The slider ranges from 10 to 100; it controls the browser encoder, not a guaranteed percentage of retained detail. Choose a transparency background before converting. White is suitable for many document workflows, but use the actual destination background when possible."
    ],
    [
      "Compare two output files",
      "For a photograph intended for an upload form, download the default-quality result and check its size. If it exceeds the recipient's limit, try a lower quality setting and inspect the result at actual size. Open Optional output dimensions to fit within the recipient's maximum width and height without stretching. Keep the original AVIF while comparing exports."
    ],
    [
      "What happens to transparent pixels",
      "The browser canvas composites the chosen background behind the decoded image before encoding JPEG. Transparent areas become opaque, and the selected color can affect the appearance of partially transparent edges. For artwork that must remain transparent, use AVIF to PNG instead."
    ],
    [
      "Compatibility and processing limits",
      "AVIF decoding and JPEG encoding depend on browser support. File contents remain on your device. The maximum input is 20 MiB and the decoded image must not exceed 16 million pixels. HDR, original metadata and color-profile fidelity should not be assumed; inspect the output in the receiving application."
    ]
  ],
  "heic-to-jpg": [
    [
      "Convert an iPhone photograph for an upload form",
      "Choose a .heic or .heif file using the file selector. The browser converter uses heic2any to decode the image to an intermediate PNG, then uses a canvas to produce JPEG. Start at quality 85%, convert and download the previewed result. The output filename uses the .jpg extension."
    ],
    [
      "Check orientation before submitting",
      "Compare the downloaded photograph with the original in your photo application. Check portrait or landscape orientation, dimensions and visible color. The converter does not promise to retain EXIF, location information, HDR or the motion component of a Live Photo. Keep the original if those features matter."
    ],
    [
      "Meet the recipient's actual requirements",
      "A form may impose both a byte limit and a maximum pixel dimension. Adjust JPEG quality if file size is the issue; open Optional output dimensions if dimensions are the issue. A 4032 × 3024 photograph contains about 12.2 million pixels, within the tool's pixel limit, but its compressed input must also be within 20 MiB."
    ],
    [
      "When a HEIC file is rejected",
      "The tool is intended for single still images and rejects multi-image decoder results. Some HEIF configurations may not be supported. If conversion fails, export a JPEG from the originating photo application or use an authorized desktop decoder. No file contents are sent to the conversion server."
    ]
  ],
  "jfif-to-jpg": [
    [
      "Decide whether you need conversion at all",
      "A genuine JFIF image is usually already JPEG-compressed. If the only problem is a filename restriction, make a copy and rename it with a .jpg extension. This preserves the original bytes. Use this converter when you need a freshly encoded JPEG rather than a filename-only change."
    ],
    [
      "What this tool actually does",
      "Select a .jfif file and keep the default Keep original JPEG data method for a byte-preserving JPG download. The browser checks the JPEG signature and decodes the source for preview. Choose Re-encode JPEG when you need different dimensions or compression quality. Keep mode retains all original metadata, including any location information."
    ],
    [
      "Verify a fresh JPEG",
      "Open the result in the receiving application and compare dimensions, small text and fine detail. Re-encoding can change file size, metadata and image quality even if the source and output use the same compression family. A higher quality setting cannot restore information already lost in the source."
    ],
    [
      "If the upload still fails",
      "Check the destination's size and dimension restrictions and confirm that the original opens in a JPEG-compatible viewer. A damaged or incorrectly named file may fail decoding. The converter works locally with inputs up to 20 MiB and decoded images up to 16 million pixels."
    ]
  ],
  "webp-to-jpg": [
    [
      "Prepare a still WebP for a legacy application",
      "Choose a .webp image and set JPEG quality, starting at 85%. Select the background color if the source has transparency. Convert, inspect the preview and download the JPG. The browser decodes the source and re-encodes the canvas pixels as JPEG."
    ],
    [
      "Check whether your source is animated",
      "This tool exports a still image, not an animation. It does not provide a frame-selection or animation-export control. If the WebP contains motion that the recipient needs, retain the original or use a dedicated animation workflow. A JPEG cannot store the animation sequence."
    ],
    [
      "Inspect diagrams and screenshots carefully",
      "WebP images can contain sharp text and flat graphics as well as photographs. JPEG compression may introduce artifacts around lettering and high-contrast lines. Compare the output at actual size and use a higher quality setting if needed. If transparency or lossless editing is essential, choose a suitable alpha-capable or lossless format instead."
    ],
    [
      "Understand local conversion limits",
      "The browser must support decoding the input. Files are limited to 20 MiB and decoded images to 16 million pixels. Optional output dimensions can reduce pixel dimensions without enlarging or stretching the image; re-encoding does not preserve original metadata. The selected background becomes part of the JPEG, so check its appearance in the final document."
    ]
  ],
  "jxl-to-jpg": [
    [
      "Convert JPEG XL without installing a desktop decoder",
      "Select a .jxl image. The converter loads the jsquash JPEG XL WebAssembly decoder from this website, decodes the image and draws the pixels onto a browser canvas. Choose JPEG quality and a background, then convert and download the result. The input contents remain on your device."
    ],
    [
      "Distinguish JPEG export from exact reconstruction",
      "JPEG XL can support lossless reconstruction of certain original JPEG bitstreams, but this converter does not implement that reconstruction workflow. It decodes pixels and creates a new JPEG using the browser encoder. If you require the exact original JPEG bytes, use a dedicated reconstruction-capable application and keep the JXL source."
    ],
    [
      "Check color, transparency and fine detail",
      "Compare the output dimensions and visible appearance with the original in a compatible viewer. JPEG does not support alpha transparency, so the selected background is composited behind the decoded pixels. HDR, original metadata and advanced source color information are not guaranteed to survive this workflow."
    ],
    [
      "Troubleshoot decoder and memory errors",
      "The first conversion may need to load the WebAssembly decoder. If loading fails, check the connection and retry in a current browser. The input limit is 20 MiB and the decoded-image limit is 16 million pixels. A 4000 × 4000 RGBA image alone requires about 64 MB for one eight-bit pixel buffer, before additional working memory. Use an appropriate desktop application for larger images."
    ]
  ]
};

Object.assign(converterDepth, {
  "step-to-stl": [
    [
      "Select and inspect the source",
      "Choose an uncompressed .step or .stp file up to 20 MB (20,000,000 bytes). The interface checks the STEP exchange header and requests a draft preview from the CAD server immediately after selection. Inspect the model orientation and displayed dimensions before starting the final conversion. Do not select confidential models unless external processing is authorized."
    ],
    [
      "Choose mesh quality for the feature size",
      "The available settings are Draft (0.5 mm), Standard (0.12 mm) and Fine (0.035 mm). These are tessellation settings, not certified dimensional tolerances. Start with Standard for a general mechanical part. Compare a circular feature at Fine if visible faceting matters; finer meshes can increase processing time and output size."
    ],
    [
      "Understand the units selector",
      "The dimensions selector changes the displayed measurements, not the STL coordinate scale. The exported coordinates use millimetres. Import the result using millimetres in the slicer. For the supplied clevis, compare the 64 × 40 × 49 mm overall dimensions and the nominal 12 mm bore against the source."
    ],
    [
      "Inspect the downloaded mesh",
      "Review triangle count and dimensions where reported, then open the STL in the intended slicer. Check for missing surfaces, open boundaries and thin features. A preview is a sampled representation, not a complete mesh inspection. Retain the STEP master for exact CAD geometry and use the approved drawing for tolerances."
    ]
  ],
  "step-to-3d-pdf": [
    [
      "Create a review copy from STEP",
      "Select a .step or .stp file no larger than 20 MB. Selection triggers a server-side draft preview, so the file is transmitted before the Create 3D PDF button is pressed. Check the model and choose the desired mesh quality. The resulting PDF includes interactive PRC geometry and a shaded illustration for ordinary viewers."
    ],
    [
      "Choose the appropriate representation",
      "Draft, Standard and Fine use the displayed mesh settings of 0.5, 0.12 and 0.035 mm respectively. Use the supplied clevis sample to compare the review experience before sending your own model. Finer settings are not a guarantee of manufacturing accuracy. The dimensions selector changes the readout between millimetres and inches."
    ],
    [
      "Verify interactive viewing",
      "Download the PDF and open it in a compatible desktop PDF reader. Activate the 3D content only for a trusted file, following the reader's security guidance. Rotate the model and inspect the intended features. A static shaded illustration in a browser does not by itself mean that the embedded model is absent."
    ],
    [
      "Prepare a controlled engineering handoff",
      "Share only geometry approved for disclosure. An embedded model may expose more detail than its initial illustration. Include the controlled STEP and engineering drawing separately when the recipient needs exact geometry, material or tolerance information. A 3D PDF is useful for review, not a substitute for an approved manufacturing release."
    ]
  ],
  "step-to-obj": [
    [
      "Prepare a model for visualization",
      "Select an uncompressed STEP or STP model within the 20 MB input limit. The server prepares a draft preview upon selection. Check the orientation and dimensions before conversion. OBJ is appropriate for polygon-based visualization and illustration, not for transferring editable CAD features."
    ],
    [
      "Select mesh detail for the intended view",
      "Use Draft for an initial scene layout, Standard for general visualization and Fine when curved edges need closer inspection. The displayed tessellation settings are 0.5, 0.12 and 0.035 mm. A finer mesh can increase the number of faces and make a rendering scene heavier without improving flat surfaces appreciably."
    ],
    [
      "Import using the correct physical scale",
      "The OBJ exporter writes millimetre coordinates. A 100 mm edge therefore spans 100 coordinate units. If the receiving scene interprets one unit as one metre, use its millimetre import option or apply a 0.001 scale factor. Changing the converter's dimension readout does not rescale the OBJ."
    ],
    [
      "Check geometry before adding materials",
      "Inspect curved surfaces, orientation and relative component placement in the destination application. Assign appropriate materials there; do not expect native CAD feature history or complete appearance information to transfer. Keep the STEP source for engineering edits and use the OBJ as a separate visualization asset."
    ]
  ],
  "glb-to-stl": [
    [
      "Choose a self-contained static model",
      "Select a binary glTF 2.0 .glb file up to 20 MiB. The browser checks its header and rejects external model resource references. The Three.js loader processes the scene locally. Skinned, instanced and morph-target meshes are rejected rather than silently exporting an unintended pose."
    ],
    [
      "Set the coordinate scale before exporting",
      "Choose Metres to millimetres for a typical millimetre-based slicer, or Keep metre coordinates when that is what the receiving workflow expects. The first option multiplies scene coordinates by 1000. The supplied sample triangle has 0.01 m edges, which should become 10 mm edges with millimetre scaling."
    ],
    [
      "Check the result summary",
      "The converter reports triangle count and bounding dimensions and exports binary STL. Supported models must contain between one and one million triangles. Check the reported dimensions against a known feature, then inspect the downloaded mesh in your slicer. STL does not declare a physical unit, so the import setting still matters."
    ],
    [
      "Distinguish conversion from mesh repair",
      "Textures, materials and animation do not become physical geometry in STL. The sample triangle demonstrates scale but is not a closed printable solid. Inspect open edges, wall thickness and layer previews before printing. If the source uses unsupported scene features, prepare a static polygon mesh in the original modelling application."
    ]
  ],
  "svg-to-dxf": [
    [
      "Simplify the source artwork",
      "Choose an SVG up to 20 MiB containing supported geometric outlines. Convert lettering to paths in the original editor and remove embedded images, reusable symbols, clipping, masks and unsupported styling. The converter rejects these features rather than claiming that every visible SVG element can become CAD linework."
    ],
    [
      "Set scale and curve segment length",
      "The default scale is approximately 0.2645833333 mm per SVG coordinate unit, corresponding to 96 units per inch. Set it to 1 for the supplied 10-unit calibration square if you want a 10 mm side. The default approximate curve segment length is 0.25 mm; shorter segments can increase detail and entity count."
    ],
    [
      "Understand the exported DXF",
      "The browser uses the Three.js SVG loader and writes DXF LINE entities on layer 0 with millimetre units. It reverses the SVG vertical coordinate direction for CAD coordinates. Curves are sampled into segments, not preserved as native arcs. The converter limits the output to 200,000 line segments and rejects excessively large individual curve subdivisions."
    ],
    [
      "Validate before using the drawing",
      "Open the DXF in CAD and measure the calibration square. Inspect closed contours, overlapping lines and orientation. If the output contains too many segments, simplify the source or increase the segment length while checking acceptable geometry. Cutting settings, kerf compensation and machine safety remain separate from conversion."
    ]
  ],
  "dxf-to-svg": [
    [
      "Prepare a clean model-space drawing",
      "Select a .dxf file up to 20 MB. This server converter renders model-space linework into scalable SVG artwork. Remove unintended construction geometry and distant objects in the source CAD application, since they can affect the visible drawing extent. Keep the original drawing for engineering use."
    ],
    [
      "Check the drawing unit",
      "The export follows the DXF drawing unit; a unitless drawing is treated as one millimetre per drawing unit. Include a known reference such as a 50 mm square when scale matters. Measure it in the receiving application rather than assuming that an SVG displayed on screen has a particular physical size."
    ],
    [
      "Prepare the SVG for a technical illustration",
      "The converter renders black vector linework. Inspect holes, labels, small features and line visibility at the intended publication size. If your workflow distinguishes cutting and engraving by color, configure that separately in the destination application. Do not assume that CAD layers and plotting conventions remain editable as original CAD entities."
    ],
    [
      "Troubleshoot incomplete or tiny artwork",
      "Check whether the intended geometry is in model space and whether distant entities enlarge the drawing extent. Compare the SVG against the original in an appropriate viewer. If a required layout or entity is missing, prepare a simplified model-space copy or use the original CAD application's export function. The SVG is not a controlled manufacturing drawing."
    ]
  ],
  "3mf-to-stl": [
    [
      "Select the intended build",
      "Choose a .3mf package up to 20 MB. The interface checks for a ZIP package signature before conversion. The server combines core 3MF build items into one STL, applying their build placements. Keep the original project when individual objects or slicer-specific settings are needed."
    ],
    [
      "Verify dimensions and placement",
      "The exporter converts supported source units to millimetres. The dimensions selector changes the displayed readout rather than the output coordinate scale. Compare the three overall dimensions and inspect relative placement of separate parts after import. A combined STL can contain multiple disconnected shells."
    ],
    [
      "Understand which project information is lost",
      "STL stores surface triangles rather than the complete 3MF project. Material assignments, filament settings, painted supports and per-object slicing profiles are not preserved. For a multicolor job or a model using external references, prepare the intended geometry in the originating slicer before exporting."
    ],
    [
      "Rebuild and inspect the print setup",
      "Open the STL in the destination slicer using millimetres. Check orientation, object placement and layer previews, then restore required print settings. If separate objects need independent handling, export them individually from the source application. A successful STL download does not establish that the model is watertight or printable."
    ]
  ]
});

Object.assign(converterDepth, {
  "pdf-to-markdown": [
    [
      "Extract text with page references",
      "Choose a PDF up to 25 MiB and 300 pages. The browser loads PDF.js and extracts available text objects page by page, adding a Markdown heading such as ## Page 1. These headings identify source pages; they are not reconstructed chapter titles. Review the output and download the .md file. File contents remain on your device."
    ],
    [
      "Check the preview and full download",
      "The preview shows only the first 20,000 characters or bytes. Download the complete result to inspect later pages. Search for a known reference number on the final page and compare it with the PDF. Pages without selectable text receive a placeholder; a document with no selectable text is rejected."
    ],
    [
      "Prepare the output for AI or documentation",
      "Review reading order, especially in multi-column manuals. For a table containing part numbers and quantities, check that each quantity remains associated with its correct identifier. Add meaningful section headings and retain page references before indexing the text. The converter does not reconstruct semantic tables, figures or equations."
    ],
    [
      "When OCR or another method is needed",
      "Try selecting a sentence in the original PDF. If the page is scanned, use a separate OCR application and verify the recognized text. Garbled characters may reflect font mappings. Keep the original PDF as the authoritative visual reference and do not treat the Markdown as an approved replacement for a controlled technical publication."
    ]
  ],
  "docx-to-markdown": [
    [
      "Prepare and convert a Word document",
      "Choose a .docx file up to 10 MiB. The browser loads Mammoth to extract document structure as HTML and Turndown to convert that representation to Markdown. Use actual Word heading and list styles before exporting. The converter works locally and produces a downloadable .md file rather than a fixed-layout replica."
    ],
    [
      "Review the document warnings",
      "The status message reports the number of document warnings when Mammoth returns them. A conversion without warnings does not establish that all content survived. Compare heading hierarchy, numbered steps and links with the source. The output uses hash-prefixed headings and fenced code blocks where applicable."
    ],
    [
      "Handle illustrations and complex layout",
      "This implementation removes image elements during Markdown conversion. Export authorized illustrations separately and restore their references if needed. Headers, footers, floating objects, merged cells and tracked changes may not transfer faithfully. Review important tables in the intended Markdown renderer because table support differs between platforms."
    ],
    [
      "Verify a technical procedure before release",
      "For a fictional maintenance instruction, compare the order of steps, warning labels and associated figure references. Check that a subordinate heading remains below its parent heading. Preserve the approved DOCX revision and review the converted copy before publishing. If the recipient needs the original page layout, use the source document or an approved PDF export instead."
    ]
  ],
  "pdf-to-text": [
    [
      "Extract a searchable text copy",
      "Choose a PDF up to 25 MiB and 300 pages. PDF.js extracts selectable text locally and the converter adds plain Page 1, Page 2 and subsequent page labels. It groups text fragments into lines using their vertical positions and available line-ending information. This is approximate text extraction rather than visual page reconstruction."
    ],
    [
      "Inspect the complete TXT file",
      "The on-page preview is limited to the first 20,000 characters or bytes. Download the full .txt file and search for a known identifier near the end of the source document. Compare dates, decimal points, minus signs and units. A part number appearing in the text does not prove that its associated description is in the correct reading order."
    ],
    [
      "Recognize pages that need OCR",
      "Pages without selectable text are marked with a placeholder. If no selectable text exists anywhere in the document, the converter reports an error. A scanned PDF with an existing OCR layer may yield text, but that text can contain recognition mistakes. This tool does not perform OCR itself."
    ],
    [
      "Choose plain text for the right purpose",
      "TXT is useful for searching, comparing text and simple data processing. It does not retain the original fonts, illustrations or table layout. For structured text preparation, consider PDF to Markdown; for visual or formal records, keep the original PDF. Review column order and critical values before relying on the extracted content."
    ]
  ],
  "eml-to-pdf": [
    [
      "Create a printable message copy",
      "Export an .eml file from your mail application, select or drop it into the converter and click Convert. The maximum input is 8 MiB. Unlike the browser-local document tools, this converter sends the message to the server when conversion starts. Check your organization's confidentiality rules before submitting business correspondence."
    ],
    [
      "Understand what the PDF contains",
      "The converter prioritizes the plain-text message body. HTML-only messages are reduced to readable text rather than reproduced as a full visual email layout. Remote images and tracking pixels are not fetched in this workflow. Attachments are listed by name; their contents are not included as a complete archive."
    ],
    [
      "Check the supplied fictional email",
      "Use the delivery example to check the workflow without uploading private correspondence. Download the PDF and compare the sender, recipient, subject, date and body with the EML. Look for order reference SAMPLE-001 and the stated quantities. This is an expected verification exercise, not a claim that every email format has been tested."
    ],
    [
      "Preserve the original record",
      "Keep the EML and authorized attachments separately when original headers, message signatures or authentication information matter. The PDF is a reading copy, not proof of sender authenticity. If conversion fails, check that the input is an actual EML export and within the size limit. Use an approved local application when the message cannot be processed on an external server."
    ]
  ]
});

Object.assign(converterDepth, {
  "csv-to-json": [
    [
      "Convert a table without guessing field types",
      "Choose a CSV file up to 25 MiB and select Convert. DuckDB WebAssembly reads the header and uses its all_varchar option to preserve non-null field values as strings. The result is a JSON array of records. Processing takes place in the browser; the conversion engine is downloaded from this website."
    ],
    [
      "Try the inventory sample",
      "The supplied inventory CSV contains identifiers 001 and 002, names bolt and nut, and quantities 4 and 8. Check that the JSON contains the string identifier \"001\" rather than numeric 1. Quantities are also read as strings. If your destination requires numbers, explicitly validate and transform those fields afterwards."
    ],
    [
      "Check headers, delimiters and empty fields",
      "The reader detects CSV structure automatically and uses the first row as headers. Inspect quoted descriptions containing commas and check the resulting field names, especially if the source has duplicate or blank headers. Empty fields may become null. Compare the record count and representative values against the source before importing."
    ],
    [
      "Review the complete output",
      "The preview is limited to the first 20,000 characters or bytes. Download the complete JSON and parse it in the receiving application. The data exporter rejects output larger than 100 MiB after generating it; browser memory may impose a lower practical limit. For larger datasets, use a suitable local data-processing application."
    ]
  ],
  "json-to-yaml": [
    [
      "Convert a file or pasted configuration",
      "Select a JSON file or paste JSON into the source field. The converter uses JavaScript JSON.parse and the yaml library to serialize the parsed value. The file limit is 10 MiB; pasted text is checked against a limit of 10,485,760 JavaScript string units. Review the output and download the YAML file. Processing remains local."
    ],
    [
      "Check strings, numbers and booleans",
      "Try the supplied configuration sample containing enabled: true, an items list and quantity: 4. Compare the parsed YAML values with the original JSON. An identifier such as \"001\" should remain a string, not become a numeric quantity. Formatting and quotation style may change without changing the represented value."
    ],
    [
      "Be careful with large integers",
      "JavaScript numbers cannot represent every integer above 9,007,199,254,740,991 exactly. Because this converter uses JSON.parse, large numeric identifiers or high-precision decimal values can change during parsing. Use strings when the destination schema permits them, or a precision-preserving application when exact numeric representation is required. Duplicate JSON keys may also be collapsed by parsing."
    ],
    [
      "Validate the configuration before use",
      "Invalid JSON syntax, such as trailing commas or unquoted property names, can cause conversion errors. Correct the source and retry. JSON does not carry standard comments, so the converter cannot reconstruct explanatory comments from an earlier YAML file. Validate the output against the receiving application's configuration schema before replacing a working file."
    ]
  ],
  "yaml-to-json": [
    [
      "Convert one YAML document",
      "Choose a YAML file up to 10 MiB or paste source text. The browser uses the yaml library with the core schema, unique mapping keys and an alias expansion limit of 50, then formats the result with two-space JSON indentation. The tool is intended for a single document rather than a multi-document YAML stream."
    ],
    [
      "Check the meaning of scalar values",
      "For example, a mapping containing code: \"001\", enabled: true and quantity: 4 should produce a string, boolean and number respectively. Review the output types rather than comparing only visual formatting. YAML parser versions and schemas can interpret some unquoted values differently, so verify the destination's expectations."
    ],
    [
      "Understand what JSON cannot retain",
      "Comments, anchor names and YAML formatting do not survive JSON serialization. Supported aliases may become repeated data. Duplicate mapping keys and excessive alias expansion can cause errors. Advanced tags and non-string mapping keys may not have faithful JSON equivalents. JavaScript numeric precision can also affect very large integers."
    ],
    [
      "Troubleshoot and validate",
      "Check indentation, duplicate keys and document separators if conversion fails. Use spaces rather than tabs for indentation. Download the result and parse it using the receiving application, then validate required fields and types. Keep the original YAML, especially when it contains comments explaining important settings. Avoid sharing configuration secrets in support requests."
    ]
  ],
  "parquet-to-csv": [
    [
      "Export records using the browser data engine",
      "Choose a Parquet file up to 25 MiB and click Convert. DuckDB WebAssembly reads the dataset and exports its records as CSV with a header row. No spreadsheet software is required for conversion. The file contents remain on your device, although the browser downloads the conversion engine."
    ],
    [
      "Check the complete CSV rather than only the preview",
      "The preview displays the first 20,000 characters or bytes. Download the complete CSV and compare its row count and column names against the Parquet source using an appropriate data application. The exporter checks a 100 MiB output limit after generating the file. Highly compressed inputs may require substantial working memory or produce unexpectedly large CSV files."
    ],
    [
      "Protect identifiers, decimals and timestamps",
      "CSV does not retain the Parquet typed schema. Import identifier columns as text in your spreadsheet to avoid losing leading zeros or converting long numbers to scientific notation. Compare decimal values and timestamp representations with the original dataset. Record the source time-zone convention and check how the receiving application interprets it."
    ],
    [
      "Handle missing and nested values deliberately",
      "Inspect nulls, empty strings, lists and nested records before relying on the CSV. A flat text table cannot preserve every typed distinction in Parquet. If the receiving application requires a particular null marker or flattened structure, prepare that transformation explicitly in an appropriate data engine. Retain the Parquet master and schema for future analytical work."
    ]
  ]
});

Object.assign(converterDepth, {
  "pdf-to-cdr": [
    [
      "Choose the available conversion method",
      "The online button requires a configured native CorelDRAW writer. The standard Linux deployment does not provide that writer. If the page reports that it is unavailable, use the local Windows method instead. This requires an installed, licensed copy of CorelDRAW; downloading the script alone does not install a conversion engine."
    ],
    [
      "Create a native CDR locally",
      "Download the Windows conversion script from the workspace, review it and run it only on a trusted computer with CorelDRAW installed. Drop one PDF onto the script in File Explorer. It opens the document through CorelDRAW and saves a CDR alongside the source without overwriting an existing destination. Alternatively, import the PDF manually and use Save As to select CDR and the required version."
    ],
    [
      "Check editability rather than the extension",
      "A PDF containing vector outlines may yield editable shapes, while a scanned page remains raster artwork. Text converted to curves is not ordinary editable text. Reopen the saved CDR and inspect text, individual paths, clipping and page count. If a product label needs a wording change, confirm that the relevant lettering is editable or obtain the original artwork."
    ],
    [
      "Resolve import and compatibility problems",
      "Check that the installed CorelDRAW version can import the source PDF and save the recipient's required CDR version. If fonts or effects differ, compare the import against the approved PDF. The optional online writer has a 20 MiB input limit; the local workflow depends on your installation and available resources. A renamed PDF or SVG is not a native CDR and is not offered as a substitute."
    ]
  ],
  "cdr-to-pdf": [
    [
      "Create a multipage proof",
      "Select a CDR file and click Convert when the drawing service is ready. The server uses LibreOffice Draw to import the drawing and export PDF, including all pages it can read. The file is sent when conversion starts. If a saved CorelDRAW miniature is available, the browser can display it locally before uploading."
    ],
    [
      "Understand the file and processing limits",
      "The compressed input must be at most 20 MiB. ZIP-based CDR packages must also contain no more than 5,000 entries and expand to at most 192 MiB. The PDF output is limited to 64 MiB. Individual drawing-engine subprocesses have a 55-second timeout. A small compressed file can still be too complex for the worker; split the drawing in CorelDRAW or export locally if necessary."
    ],
    [
      "Compare every page with the approved artwork",
      "Check page count, sheet dimensions, fonts, clipped images, transparency and fine linework. The service may issue a layout warning when the first rendered page differs from its saved miniature. This is a coarse comparison, not a complete fidelity check; the absence of a warning does not establish that every page is correct. Review all pages against an approved proof."
    ],
    [
      "Use the correct workflow for commercial printing",
      "A readable PDF is not automatically PDF/X compliant or press-ready. Obtain the printer's requirements for bleed, color profiles, spot inks and separations. If the server output differs from the source, use the provided local Windows PDF export script or export directly from the original CorelDRAW installation. Retain the CDR master and have the final proof approved before production."
    ]
  ],
  "cdr-to-svg": [
    [
      "Select the drawing page",
      "Choose a CDR file, set Drawing page to the required page number and click Convert. The server first imports the drawing into LibreOffice Draw and creates an intermediate PDF, then uses Poppler pdftocairo to export the selected page as SVG. Each download represents one page, not the complete multipage drawing."
    ],
    [
      "Understand the resulting vector artwork",
      "Printable vector geometry may survive as paths, but native CorelDRAW layers, editable text and live effects are not guaranteed to transfer. Embedded raster images may remain raster images within the SVG. Open the downloaded file in a vector editor and inspect its objects rather than assuming that every visible element is an editable vector path."
    ],
    [
      "Check scale and outlines before cutting",
      "Measure a known feature in the destination application. Inspect the inner contours of letters, clipping boundaries and overlapping paths in outline view. A thick stroke may become two contours rather than one centerline. For a cutting workflow, remove unintended duplicates and use the original centerline artwork where required. Do not treat a visually correct SVG as a verified machine-ready file."
    ],
    [
      "Resolve size and rendering problems",
      "The server accepts inputs up to 20 MiB, with ZIP-based CDR packages limited to 192 MiB expanded and 5,000 entries. Output is limited to 64 MiB. If the selected page exceeds the drawing's page count, choose a valid page. If fonts, effects or artwork are missing, export the intended page from the original CorelDRAW application. A saved miniature or layout warning can help identify discrepancies but cannot certify fidelity."
    ]
  ],
  "caf-to-mp3": [
    [
      "Choose the audio settings",
      "Select a CAF recording up to 25 MiB. The browser loads FFmpeg WebAssembly and encodes the first audio stream using libmp3lame. Available bitrates are 64, 96, 128, 192, 256 and 320 kbps, with 192 kbps selected initially. Choose mono for suitable speech recordings or stereo when channel separation matters. Automatic channels currently produces stereo for MP3."
    ],
    [
      "Select a sample rate and estimate size",
      "Leave sample rate on Automatic unless the receiving application requires a specific rate. The available explicit settings are 22,050, 44,100 and 48,000 Hz. At 192 kbps, five minutes of audio is approximately 7.2 MB before overhead. Lower bitrate can reduce file size, but neither a higher bitrate nor a higher sample rate restores information lost in the original recording."
    ],
    [
      "Listen before downloading",
      "The converter provides an audio player after successful encoding. Compare the beginning, middle and end with the original, check duration and listen for missing channels or audible distortion. The conversion selects the first audio stream, excludes video and removes source metadata. Retain the CAF master if metadata or original audio fidelity is important."
    ],
    [
      "Handle unsupported recordings and slow devices",
      "CAF is a container and may hold codecs unsupported by the browser engine. The conversion execution has a three-minute limit and output is checked against a 100 MiB maximum after encoding. The Cancel button terminates the active engine. If conversion fails, try a shorter authorized recording or export PCM WAV from the originating application and use a suitable desktop encoder. File contents are processed locally."
    ]
  ]
});

// Additional workflow-specific examples; illustrative calculations, not benchmark claims.
for (const [slug, sections] of Object.entries({
  "avif-to-png": [
    [
      "When PNG is the better delivery format",
      "A transparent product illustration intended for a slide deck or image editor benefits from PNG compatibility. A photograph destined for a website may be better left in AVIF. Converting every image to PNG can increase page weight without improving the visible image. Keep the original AVIF and use the PNG as an editing or compatibility copy."
    ],
    [
      "Check transparent artwork with a real alpha test",
      "The supplied opaque chart cannot establish transparency preservation. For a separate test, use an AVIF containing a fully transparent corner and a partly transparent edge. Open the PNG over white and dark backgrounds, inspect the alpha channel and compare the original dimensions. A white background in a viewer alone does not prove that the image has lost transparency."
    ],
    [
      "Estimate memory before choosing a large file",
      "A 6000 × 4000 image has 24 million pixels and exceeds the current 16 million pixel limit even if the AVIF occupies only a few megabytes. A 4000 × 3000 image has 12 million pixels and needs about 48 MB for one eight-bit RGBA buffer, with additional memory needed for decoding and encoding. Use a desktop editor to reduce dimensions first when necessary."
    ]
  ],
  "jfif-to-jpg": [
    [
      "Renaming versus re-encoding: a practical decision",
      "Suppose a downloaded picture is called photo.jfif and a form accepts only .jpg. Copy the file, rename the copy to photo.jpg and try opening it. If it is already a valid JPEG, this avoids another compression cycle. If the application requires a newly encoded image, use the converter and compare the output. Renaming a non-JPEG file does not turn it into JPEG."
    ],
    [
      "Check the actual file rather than the icon",
      "A filename and operating-system icon do not establish the encoding. A JPEG normally begins with the hexadecimal bytes FF D8; a JFIF APP0 marker may appear near the start. Not every valid JPEG contains a JFIF marker. A matching signature is a useful preliminary check, not proof that the entire file is undamaged."
    ],
    [
      "Prepare a photo for a printed document",
      "If a picture is 1800 × 1200 pixels, placing it at 6 × 4 inches gives 300 pixels per inch. Changing the extension does not add pixels, and re-encoding does not increase detail. Set the intended physical size in the layout application and check the final proof; do not assume that the browser export retains the original print-density metadata."
    ]
  ],
  "step-to-stl": [
    [
      "Choose a mesh setting using a known feature",
      "For a bracket with a circular bore, compare Standard and Fine exports in the same slicer. Look at the outline of the bore, file size and triangle count if available. The tessellation setting controls approximation of geometry; it does not guarantee the finished hole diameter. Printer calibration, material shrinkage and slicing settings affect the manufactured part separately."
    ],
    [
      "Diagnose a 25.4-fold scale error",
      "If a nominal 12 mm bore measures 304.8 mm after import, the receiving application may have interpreted millimetre coordinates as inches. Conversely, a measurement near 0.472 mm can indicate the opposite unit mismatch. Correct the import units and recheck the overall dimensions rather than changing the original engineering model."
    ],
    [
      "Check assemblies and separate shells",
      "A STEP assembly can contain multiple bodies that appear together in the exported mesh. Inspect whether the slicer treats them as one object or separate shells, and check for overlapping geometry. For independently manufactured parts, export each intended part separately in the CAD application. Keep the exact STEP geometry and controlled drawing for engineering changes."
    ]
  ],
  "csv-to-json": [
    [
      "Example: identifiers and quantities in an API payload",
      "The inventory sample yields two records with id, name and qty keys. The identifier 001 remains a string and quantity 4 is also a string. If an API expects qty as an integer, convert that field explicitly after checking for blanks and invalid numbers. Do not convert every numeric-looking field: postal codes and part identifiers can depend on leading zeros."
    ],
    [
      "Test commas, quotes and multiline descriptions",
      "A CSV field such as \"bolt, zinc plated\" should be interpreted as one value when correctly quoted. Embedded double quotes are normally represented by doubled quotes inside a quoted field. Test a representative row containing punctuation and a multiline description before importing a large file. Compare parsed records rather than counting physical lines in the source."
    ],
    [
      "Validate the receiving schema",
      "Check required keys, duplicate identifiers, null handling and the number of records. A valid JSON array may still be rejected by an API that expects an object containing an items array. Wrap or transform the output in the receiving application as required. The converter does not infer your business schema or validate quantities against inventory rules."
    ]
  ],
  "svg-to-dxf": [
    [
      "Calibrate an illustration before exporting",
      "An SVG viewBox spanning 100 coordinate units can represent different physical widths depending on the intended drawing scale. To make that span 25 mm, set 0.25 mm per coordinate unit, then measure the resulting DXF. Do not assume that a CSS pixel, a viewBox unit and a millimetre are interchangeable."
    ],
    [
      "Understand the segment-length trade-off",
      "A curve represented by many short LINE entities can look smoother but produce a larger drawing and more work for the receiving application. Start with the default 0.25 mm approximate segment length and inspect the smallest important curve. Reduce the setting only when needed; this is not a guaranteed maximum geometric deviation."
    ],
    [
      "Prepare contours for the destination workflow",
      "Inspect the imported DXF for duplicate edges, gaps, overlapping contours and the correct scale. A filled SVG shape describes appearance, while a cutting application needs the intended path geometry. This converter writes LINE entities on layer 0; configure any required cutting or engraving layers separately. Do not run machinery from an unverified conversion."
    ]
  ],
  "glb-to-stl": [
    [
      "Example: a model authored in metres",
      "A GLB model with a bounding width of 0.12 m should have a width of 120 mm after metre-to-millimetre conversion. Compare that dimension in the result summary and slicer. If the original author used an unconventional scene scale, determine the intended physical dimension before selecting the export option."
    ],
    [
      "Distinguish visual detail from geometry",
      "A brick texture or normal map can make a flat wall appear to have relief, but it does not create printable triangles. STL exports actual mesh surfaces, not the visual effects of materials. Model the required relief in the source application and export a static mesh if it must appear in the printed object."
    ],
    [
      "Check the binary STL structure",
      "A binary STL has an 80-byte header, a four-byte triangle count and 50 bytes per triangle. A mesh with 100,000 triangles therefore occupies 5,000,084 bytes in this representation. A plausible size and matching triangle count help check the file structure, but do not establish watertightness, orientation or printability."
    ]
  ],
  "parquet-to-csv": [
    [
      "Estimate the expansion of a compressed dataset",
      "A small Parquet file can expand substantially when dictionary-encoded or compressed values become repeated text in CSV. For illustration, one million rows averaging 80 bytes per exported row would occupy about 80 MB before header overhead. The 100 MiB output check happens after generation, so memory can become limiting earlier. Use a local data engine for larger datasets."
    ],
    [
      "Check decimal and timestamp columns before spreadsheet import",
      "A spreadsheet may interpret long identifiers as numbers or display timestamps using a local convention. Import identifiers as text and compare representative decimal and timestamp values with a query against the Parquet source. CSV has no embedded typed schema that guarantees the receiving application's interpretation."
    ],
    [
      "Use a representative subset for downstream validation",
      "Before transferring a large dataset, prepare a small Parquet subset in the originating data application containing nulls, long identifiers, decimal values and any nested columns. Convert that subset and inspect the CSV in the intended destination. Document the chosen null and timestamp conventions separately and retain the original Parquet for typed analysis."
    ]
  ]
})) converterDepth[slug].push(...sections);

// Search-intent headings and format-specific questions.
for (const [slug, heading, question, answer] of [
  [
    "avif-to-png",
    "Convert AVIF to PNG online",
    "When should I convert AVIF to PNG instead of JPG?",
    "Choose PNG for transparent graphics or lossless storage of decoded pixels. JPG is often smaller for opaque photographs."
  ],
  [
    "avif-to-jpg",
    "Convert AVIF to JPG online",
    "Can I convert AVIF to JPEG for an upload form?",
    "Yes. Choose JPEG quality and check the resulting file size against the form's limit."
  ],
  [
    "heic-to-jpg",
    "Convert HEIC to JPG from iPhone photos",
    "Can I convert HEIF to JPEG as well?",
    "The converter accepts supported HEIC and HEIF still images. Keep the original for metadata and motion content."
  ],
  [
    "jfif-to-jpg",
    "Convert JFIF to JPG or JPEG",
    "Do I need a JFIF to JPG converter if renaming works?",
    "Renaming a copy may suffice when the recipient only checks extensions. Re-encoding creates a fresh JPEG but may introduce loss."
  ],
  [
    "webp-to-jpg",
    "Convert WebP images to JPG",
    "Will WebP to JPG retain transparency?",
    "No. Choose a background color before JPEG export."
  ],
  [
    "jxl-to-jpg",
    "Convert JPEG XL (JXL) to JPG",
    "Can I open the converted JXL image in a JPEG viewer?",
    "The output is a standard JPEG still image; check color and dimensions after export."
  ],
  [
    "step-to-stl",
    "Convert STEP or STP to STL for 3D printing",
    "Does STEP to STL conversion preserve millimetres?",
    "The export uses millimetre coordinates, but STL has no unit declaration. Set the slicer units and measure a known feature."
  ],
  [
    "step-to-3d-pdf",
    "Convert STEP to interactive 3D PDF",
    "Can I rotate a STEP model inside the converted PDF?",
    "Use a compatible desktop PDF viewer with 3D support enabled. Browser viewers may show only a static illustration."
  ],
  [
    "step-to-obj",
    "Convert STEP or STP files to OBJ meshes",
    "Is STEP to OBJ suitable for editing CAD features?",
    "OBJ is useful for mesh visualization, not preserving parametric CAD features."
  ],
  [
    "glb-to-stl",
    "Convert GLB to STL for 3D printing",
    "Will GLB to STL keep textures?",
    "No. STL contains triangle geometry rather than the original materials and textures."
  ],
  [
    "svg-to-dxf",
    "Convert SVG to DXF for CAD and laser cutting",
    "Does SVG to DXF preserve exact curves?",
    "This converter approximates curves with line segments. Check segment tolerance and dimensions before cutting."
  ],
  [
    "dxf-to-svg",
    "Convert DXF drawings to SVG",
    "Can I use DXF to SVG for a technical illustration?",
    "Yes, for supported drawing geometry. Inspect line visibility and retain the original CAD drawing for manufacturing."
  ],
  [
    "3mf-to-stl",
    "Convert 3MF files to STL",
    "Does 3MF to STL retain print settings?",
    "No. Keep the original 3MF project for materials and slicer settings."
  ],
  [
    "pdf-to-markdown",
    "Convert PDF to Markdown for AI and notes",
    "Can PDF to Markdown extract scanned documents?",
    "This tool extracts selectable text, not OCR. Scanned pages require a separate OCR workflow."
  ],
  [
    "docx-to-markdown",
    "Convert Word DOCX to Markdown",
    "Can DOCX to Markdown preserve Word headings?",
    "Supported document headings become Markdown structure. Check lists, links and complex formatting."
  ],
  [
    "pdf-to-text",
    "Convert PDF to TXT and extract text",
    "Can I extract text from a PDF without uploading it?",
    "This browser tool extracts selectable text locally. It does not recognize text in scanned images."
  ],
  [
    "eml-to-pdf",
    "Convert EML email files to PDF",
    "Does EML to PDF replace the original email?",
    "No. Keep the EML for original headers and attachments."
  ],
  [
    "csv-to-json",
    "Convert CSV files to JSON online",
    "Does CSV to JSON preserve leading zeros?",
    "The converter reads fields as strings where possible, preserving identifiers such as 001. Review empty fields and headers."
  ],
  [
    "json-to-yaml",
    "Convert JSON to YAML online",
    "Can JSON to YAML convert nested objects?",
    "Yes, valid JSON objects and arrays can be represented in YAML. Check numeric precision for large integers."
  ],
  [
    "yaml-to-json",
    "Convert YAML to JSON online",
    "Does YAML to JSON preserve comments?",
    "No. JSON has no comment syntax; compare parsed values instead."
  ],
  [
    "parquet-to-csv",
    "Convert Parquet files to CSV for Excel",
    "Does Parquet to CSV preserve column types?",
    "CSV does not retain the Parquet schema. Check dates, nulls and identifiers when importing into Excel."
  ],
  [
    "pdf-to-cdr",
    "Convert PDF to CDR for CorelDRAW editing",
    "Can I convert PDF to native CDR without CorelDRAW?",
    "The available Windows method requires installed CorelDRAW. Online native conversion requires a configured writer; check availability on this page."
  ],
  [
    "cdr-to-pdf",
    "Convert CorelDRAW CDR files to PDF",
    "Can CDR to PDF export multiple pages?",
    "The converter exports supported drawings to PDF. Compare all pages, fonts and layout with the original."
  ],
  [
    "cdr-to-svg",
    "Convert CDR vector artwork to SVG",
    "Can I convert a CDR logo to SVG?",
    "Supported drawings can be exported as SVG. Check the selected page, paths and lettering."
  ],
  [
    "caf-to-mp3",
    "Convert Apple CAF audio to MP3",
    "Does CAF to MP3 improve recording quality?",
    "No. MP3 is lossy; choose a suitable bitrate and retain the original recording."
  ]
]) {
  launchContent[slug].title = heading;
  launchContent[slug].faqs.push([question, answer]);
}

for (const [slug,heading,body] of [
  [
    "webp-to-jpg",
    "WebP to JPG for photo uploads",
    "Before WebP to JPG conversion, check whether the source contains transparent artwork. Select the background to match the destination document."
  ],
  [
    "step-to-obj",
    "STEP to OBJ for rendering",
    "After STEP to OBJ conversion, compare a known dimension and inspect curved edges under the lighting used in your rendering scene."
  ],
  [
    "dxf-to-svg",
    "DXF to SVG for technical illustrations",
    "After DXF to SVG conversion, inspect thin lines at the final display size and keep the original drawing for dimensional reference."
  ],
  [
    "3mf-to-stl",
    "3MF to STL for older slicers",
    "Before using a 3MF to STL export, compare the imported parts and their placement against the original print project."
  ],
  [
    "pdf-to-text",
    "PDF to text extraction without OCR",
    "Use PDF to text conversion for searchable documents. Compare extracted part numbers and punctuation with the original PDF before reusing the text."
  ],
  [
    "eml-to-pdf",
    "EML to PDF for email records",
    "After EML to PDF conversion, check the sender, subject and message body. Archive the original email separately."
  ],
  [
    "cdr-to-pdf",
    "CDR to PDF for print proofs",
    "A CDR to PDF export should be checked against the original drawing at its intended print size, particularly around fonts and clipped objects."
  ],
  [
    "cdr-to-svg",
    "CDR to SVG for vector illustrations",
    "After CDR to SVG conversion, inspect the selected page at several zoom levels. Confirm that lettering and clipping remain visually correct."
  ],
  [
    "caf-to-mp3",
    "CAF to MP3 for audio sharing",
    "Use CAF to MP3 conversion for playback compatibility. Compare duration and listen for unexpected silence or distortion."
  ],
  [
    "step-to-3d-pdf",
    "STEP to 3D PDF viewer compatibility",
    "Before sharing a STEP to 3D PDF export, confirm that the recipient can open interactive 3D content in a trusted desktop viewer. Retain the STEP model for engineering changes."
  ]
]) converterDepth[slug].push([heading,body]);

// Keep one answer for each repeated question.
for (const slug of ['3mf-to-stl','pdf-to-markdown','eml-to-pdf','parquet-to-csv']) launchContent[slug].faqs.shift();

// GSC-driven additions and verified benchmark evidence (24 December 2026).
launchContent['webp-to-jxl'] = {
  title: 'Convert WebP to JPEG XL (.jxl) locally',
  example: 'Drop sample-badge.webp (512 × 512 transparent badge, 2.1 KB) to test genuine JPEG XL encoding in your browser.',
  check: 'Select Lossless mode to preserve decoded RGBA pixels and alpha edges identically, or adjust Quality (10–100) and Effort (3, 5 or 7) for lossy compression.',
  limit: 'Browser decoding support for .jxl varies — Safari 17+ opens JXL natively, while some browsers require flags or an external viewer such as djxl or XnView MP. Animated WebP and original metadata are not preserved.',
  faqs: [
    ['Does WebP to JXL produce a real JPEG XL file?', 'Yes. It encodes decoded pixels using the bundled single-threaded libjxl WebAssembly encoder (@jsquash/jxl). Output starts with the valid FF 0A JPEG XL codestream signature and was verified with independent djxl decoding.'],
    ['Should I use lossy or lossless mode for WebP to JXL?', 'Use lossless mode for flat logos, screenshots and transparent graphics originally saved as lossless WebP. For already-lossy WebP photos, lossless JXL creates much larger files because it stores WebP’s decoded pixels verbatim.'],
    ['Does it preserve transparency?', 'Yes. Both lossless and lossy JPEG XL encoding support the full 8-bit alpha channel decoded from WebP.'],
    ['Are my WebP images uploaded to a server?', 'No. All decoding and JPEG XL WebAssembly encoding run locally in your browser. Zero image bytes are uploaded.']
  ]
};
converterDepth['webp-to-jxl'] = [
  ['Genuine JPEG XL encoding in the browser', 'Unlike tools that merely rename file extensions, this converter runs libjxl compiled to WebAssembly inside your browser tab. Single-threaded encoding works without cross-origin isolation headers so it remains compatible across standard desktop and mobile browsers.'],
  ['Choosing encoding effort', 'Effort 3 encodes quickly for large batches. Effort 5 is the balanced default used in our benchmark table. Effort 7 spends extra CPU time searching for smaller file sizes and is best for final web or archival exports.'],
  ['When to keep WebP or export JPG instead', 'Keep WebP if your target browsers do not yet decode JPEG XL natively. If an older application cannot open WebP or JXL, export a compatible copy with WebP to JPG or JXL to JPG.']
];
evidence['webp-to-jxl'] = [
  'Encoded all 6 original fixtures (800×600 photo, screenshot, 512×512 transparent logo, illustration, text image and 2400×1600 scene) with single-threaded @jsquash/jxl WASM and decoded all 12 outputs with independent djxl.',
  'sample-badge.webp (2,156 bytes, 512×512 RGBA)',
  'FF 0A JPEG XL codestream header, 1,750 bytes in lossless mode (effort 5), exact RGBA pixel and alpha (0–255) round-trip verified by djxl.'
];
evidence['pdf-to-text'] = [
  'Verified selectable text extraction against both clevis-bracket.pdf (1 page) and the original two-page sample-text-document.pdf using pdftotext -layout as an independent cross-check.',
  'sample-text-document.pdf (3,503 bytes, 2 pages, table and Unicode symbols)',
  'Both Page 1 and Page 2 markers, RFC-SAMPLE-2026-01, table values (001-BRK, ±0.15 mm, €14.50) and Unicode symbols (°, µ, Ø, é, ü, ñ) retained without Markdown headings.'
];
evidence['heic-to-jpg'] = [
  'Client-side HEIC/HEIF conversion uses heic2any plus browser image decoding with imageOrientation: from-image where supported. Real iPhone HDR/ProRAW device photos were not available in this Linux build environment.',
  'Synthetic 64×48 color-chart.heic (generated in CI with heif-enc)',
  'JPEG FF D8 header, dimensions preserved, and clear error messaging for unsupported multi-image or corrupted HEIC containers.'
];
evidence['avif-to-jpg'] = [
  'Verified with the bundled @jsquash/avif fixtures and canvas JPEG encoding with selectable background flattening for transparent sources.',
  'color-chart.avif (64×48)',
  'Valid JPEG FF D8 signature, matching pixel dimensions and no claim of transparency support in JPEG output.'
];
evidence['cdr-to-svg'] = [
  'Server worker converts CorelDRAW files via LibreOffice Draw to PDF and extracts the requested page as SVG via pdftocairo -svg. Genuine private CDR fixtures are tested only in authorized deployment environments.',
  'Use a simple logo or geometric emblem first and compare against the saved CDR miniature.',
  'Check inner counters of letters, closed cut paths and overall dimensions at high zoom.'
];
evidence['cdr-to-pdf'] = [
  'Server worker converts all pages via LibreOffice Draw draw_pdf_Export and compares rendered page thumbnails against embedded CorelDRAW preview thumbnails when present.',
  'Multi-page brochure or label proof with known sheet dimensions.',
  'Verify page count, paper size, font substitution, PowerClip edges and bleed before commercial printing.'
];
evidence['step-to-obj'] = [
  'Server worker reads STEP/STP with FreeCAD Part.read(), tessellates to Draft (0.5 mm), Standard (0.12 mm) or Fine (0.035 mm) and writes millimetre OBJ coordinates.',
  'clevis-bracket.step (64 × 40 × 49 mm, 12 mm bore)',
  'Import into Blender/MeshLab/CAD with millimetre scale and confirm the bounding box matches 64 × 40 × 49 units.'
];

// Expand high-priority converter FAQs without repeating existing answers.
launchContent['pdf-to-text'].faqs.push(
  ['Can I extract only specific pages from a PDF?', 'Yes. Enter a page range such as 1-3, 5 in the optional Page range field before clicking Convert. Leave it blank to extract every page.'],
  ['What happens if I upload a password-protected or scanned PDF?', 'Password-protected PDFs are detected locally and rejected with instructions to unlock the file first. Scanned/image-only pages with zero selectable text trigger a clear OCR warning instead of silently downloading an empty TXT file.'],
  ['Should I choose PDF to Text or PDF to Markdown?', 'Use PDF to Text for clean plain text without Markdown syntax. Choose PDF to Markdown if you want ## Page N headings for notes, documentation or AI/RAG ingestion.']
);
launchContent['heic-to-jpg'].faqs.push(
  ['Can I convert multiple HEIC photos at once on Windows?', 'Yes. Drag and drop up to 10 .heic or .heif files (20 MiB each, 50 MiB total) in any modern Windows browser, adjust JPEG quality and download all outputs together as one ZIP archive.'],
  ['Does converting HEIC to JPG preserve resolution and orientation?', 'Full pixel dimensions are preserved by default unless you set a maximum width or height. Browser decoding applies image orientation where supported; EXIF metadata, HDR gain maps and Live Photo video are not retained.']
);
launchContent['avif-to-png'].faqs.push(
  ['Why is the converted PNG larger than the AVIF file?', 'PNG uses lossless DEFLATE compression, while AVIF commonly uses lossy AV1 video compression. On our 800×600 synthetic photograph fixture, AVIF q=75 was 5.7 KB whereas lossless PNG was 666.2 KB.']
);
launchContent['step-to-3d-pdf'].faqs.push(
  ['Does STEP to 3D PDF preserve part colors and assembly trees?', 'No. Our CAD worker tessellates the STEP shape into a single light-gray PRC mesh with a CAD lighting scheme and millimetre bounding box. Keep the original STEP file and controlled drawing for colors, PMI tolerances and assembly hierarchy.'],
  ['Why does the 3D PDF look static inside Chrome or Edge?', 'Built-in browser PDF viewers do not run interactive PRC 3D annotations, so they display our static shaded isometric poster instead. Download the PDF and open it in desktop Adobe Acrobat Reader to rotate and zoom.']
);
launchContent['pdf-to-cdr'].faqs.push(
  ['Will every PDF become fully editable text and vectors in CorelDRAW?', 'No. Vector paths and live text with installed fonts remain editable, but missing fonts may substitute or become curves, complex gradients may band, and scanned PDFs remain flat raster images.'],
  ['What if I do not have CorelDRAW installed?', 'Use the SVG intermediate workflow when appropriate (convert vector artwork to SVG, inspect paths and share with a CorelDRAW user) or download the free Windows VBScript for a machine with licensed CorelDRAW installed.']
);

