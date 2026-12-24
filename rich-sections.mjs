// Original measured tables, comparison matrices and technical reference sections.
// All image benchmark values were measured on 24 December 2026 using the exact
// bundled @jsquash/avif and @jsquash/jxl WebAssembly encoders in this repository
// and verified against independent djxl decoding.

export const guideRichSections = {
  'avif-vs-png': `
<section aria-labelledby="avif-png-bench">
  <h2 id="avif-png-bench">Measured AVIF vs PNG benchmark (6 image categories)</h2>
  <p>The table below records actual file sizes and encoding durations from six original test fixtures generated in this repository and encoded with the bundled <code>@jsquash/avif</code> WebAssembly encoder (<code>speed=6</code>, lossy <code>quality=75</code> with <code>qualityAlpha=80</code>, and lossless mode).</p>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="AVIF vs PNG measured file sizes">
    <table>
      <caption>Measured output sizes (bytes / KB) and size change relative to PNG</caption>
      <thead>
        <tr>
          <th scope="col">Category</th>
          <th scope="col">Dimensions</th>
          <th scope="col">PNG (lossless)</th>
          <th scope="col">AVIF lossy (q=75)</th>
          <th scope="col">AVIF lossless</th>
          <th scope="col">JPG (q=85)</th>
          <th scope="col">Alpha</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">Photograph (synthetic landscape)</th><td>800×600</td><td>666.2 KB</td><td>5.7 KB (−99.1%, 1.1 s)</td><td>239.8 KB (−64.0%, 1.3 s)</td><td>35.5 KB</td><td>No</td></tr>
        <tr><th scope="row">UI screenshot</th><td>800×600</td><td>26.4 KB</td><td>9.1 KB (−65.5%, 3.3 s)</td><td>20.9 KB (−20.7%, 3.1 s)</td><td>48.1 KB (+82.3%)</td><td>No</td></tr>
        <tr><th scope="row">Transparent logo</th><td>512×512</td><td>6.1 KB</td><td>3.7 KB (−39.0%, 2.0 s)</td><td>5.2 KB (−14.4%, 2.3 s)</td><td>Not supported</td><td>Yes (0–255)</td></tr>
        <tr><th scope="row">Illustration (vector-style)</th><td>800×600</td><td>20.8 KB</td><td>4.9 KB (−76.2%, 0.4 s)</td><td>32.0 KB (+53.9%, 1.0 s)</td><td>19.3 KB</td><td>No</td></tr>
        <tr><th scope="row">Image containing text</th><td>800×400</td><td>32.8 KB</td><td>24.7 KB (−24.6%, 0.5 s)</td><td>56.1 KB (+70.8%, 0.6 s)</td><td>50.7 KB (+54.5%)</td><td>No</td></tr>
        <tr><th scope="row">High-resolution scene</th><td>2400×1600</td><td>5.09 MB</td><td>387.7 KB (−92.4%, 6.4 s)</td><td>2.15 MB (−57.7%, 7.2 s)</td><td>504.9 KB</td><td>No</td></tr>
      </tbody>
    </table>
  </div>
  <p class="benchmark-note">Key takeaway: AVIF lossy dramatically shrinks photographic and high-resolution images, while <strong>AVIF lossless can be larger than PNG</strong> on flat vector illustrations (+53.9%) and sharp text (+70.8%). Always measure actual output bytes for your specific asset class instead of assuming one format always wins. For synthetic smooth scenes, lossy compression ratios are higher than on noisy real-world DSLR photos.</p>
</section>
<section aria-labelledby="avif-png-matrix">
  <h2 id="avif-png-matrix">Format trade-offs: AVIF vs PNG vs JPG</h2>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="AVIF vs PNG vs JPG feature comparison">
    <table>
      <caption>Feature comparison across compression, transparency and compatibility</caption>
      <thead><tr><th scope="col">Attribute</th><th scope="col">AVIF</th><th scope="col">PNG</th><th scope="col">JPG</th></tr></thead>
      <tbody>
        <tr><th scope="row">Compression modes</th><td>Lossy and lossless (AV1-based)</td><td>Lossless only (DEFLATE)</td><td>Lossy only (DCT)</td></tr>
        <tr><th scope="row">Alpha transparency</th><td>Yes (8-bit, 10-bit or 12-bit)</td><td>Yes (full 8-bit / 16-bit)</td><td>No (flattens onto background)</td></tr>
        <tr><th scope="row">HDR / wide gamut</th><td>Yes (10-bit / 12-bit, PQ/HLG)</td><td>Limited / non-standard</td><td>Standard 8-bit SDR</td></tr>
        <tr><th scope="row">Browser support</th><td>All current major browsers (modern versions)</td><td>Universal across legacy &amp; modern software</td><td>Universal across legacy &amp; modern software</td></tr>
        <tr><th scope="row">Desktop editor support</th><td>Growing; older editors require conversion</td><td>Universal</td><td>Universal</td></tr>
        <tr><th scope="row">Best use case</th><td>Web photos, hero banners, transparent web cutouts</td><td>Screenshots, sharp UI graphics, editable lossless exports</td><td>Compatible photos without transparency</td></tr>
      </tbody>
    </table>
  </div>
  <p>Convert a transparent asset with <a href="/avif-to-png/">AVIF to PNG</a>, export an opaque photo with <a href="/avif-to-jpg/">AVIF to JPG</a>, or compare all image tools in the <a href="/hubs/color/">Images hub</a>.</p>
</section>`,

  'webp-and-jpeg-xl': `
<section aria-labelledby="webp-jxl-bench">
  <h2 id="webp-jxl-bench">Measured WebP to JPEG XL (.jxl) conversion results</h2>
  <p>Every WebP fixture below was converted using the single-threaded <code>@jsquash/jxl</code> WebAssembly encoder (<code>effort=5</code>) shipped in this site’s <a href="/webp-to-jxl/">WebP to JXL converter</a>. All 12 generated files started with the valid JPEG XL codestream signature (<code>FF 0A</code>) and were independently decoded with <code>djxl</code>. All 6 lossless outputs matched the decoded source RGBA pixels bit-for-bit.</p>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="WebP to JXL measured benchmark table">
    <table>
      <caption>WebP source size versus JPEG XL lossy (q=85) and lossless output</caption>
      <thead>
        <tr>
          <th scope="col">Fixture</th>
          <th scope="col">Dimensions</th>
          <th scope="col">WebP source</th>
          <th scope="col">JXL lossy (q=85)</th>
          <th scope="col">JXL lossless</th>
          <th scope="col">Independent djxl check</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">Photograph (q=85 WebP)</th><td>800×600</td><td>15.0 KB</td><td>15.1 KB (1.4 s)</td><td>121.7 KB (1.7 s)</td><td>Exact RGBA match</td></tr>
        <tr><th scope="row">UI screenshot (lossless WebP)</th><td>800×600</td><td>9.5 KB</td><td>23.2 KB (1.0 s)</td><td>14.7 KB (3.3 s)</td><td>Exact RGBA match</td></tr>
        <tr><th scope="row">Transparent logo (lossless WebP)</th><td>512×512</td><td>2.1 KB</td><td>17.7 KB (0.6 s)</td><td>1.7 KB (−18.8%, 0.3 s)</td><td>Exact RGBA + alpha 0–255</td></tr>
        <tr><th scope="row">Illustration (q=85 WebP)</th><td>800×600</td><td>7.6 KB</td><td>10.7 KB (0.9 s)</td><td>52.2 KB (1.3 s)</td><td>Exact RGBA match</td></tr>
        <tr><th scope="row">Text image (lossless WebP)</th><td>800×400</td><td>10.3 KB</td><td>31.7 KB (0.7 s)</td><td>12.0 KB (1.4 s)</td><td>Exact RGBA match</td></tr>
        <tr><th scope="row">High-res scene (q=85 WebP)</th><td>2400×1600</td><td>373.8 KB</td><td>397.0 KB (9.9 s)</td><td>2.75 MB (15.8 s)</td><td>Exact RGBA match</td></tr>
      </tbody>
    </table>
  </div>
  <p class="benchmark-note">Practical insight: re-encoding an already lossy WebP photograph to <strong>lossless</strong> JXL creates a much larger file because lossless mode preserves every decoded pixel including WebP’s compression artifacts. For already-lossless flat graphics with transparency, JXL lossless can shrink files below WebP lossless (1.7 KB vs 2.1 KB on our badge fixture). Keep the original master and test both settings.</p>
</section>
<section aria-labelledby="jxl-compat">
  <h2 id="jxl-compat">Browser and application compatibility</h2>
  <p>JPEG XL support varies significantly across platforms. Verify that your recipients and target browsers can open <code>.jxl</code> before replacing WebP, PNG or JPEG in production:</p>
  <ul>
    <li><strong>Apple Safari 17+ / macOS Sonoma+ / iOS 17+:</strong> native JPEG XL viewing support.</li>
    <li><strong>Firefox &amp; Chromium-based browsers:</strong> check current release flags and target audience analytics before serving <code>.jxl</code> as the sole image asset; provide WebP, AVIF or JPEG fallbacks with HTML <code>&lt;picture&gt;</code>.</li>
    <li><strong>Desktop tools:</strong> <code>djxl</code>/<code>cjxl</code> (<code>libjxl</code>), XnView MP, GIMP, Affinity Photo, Krita and ImageMagick support JXL import/export.</li>
  </ul>
  <p>Need universal compatibility instead? Use <a href="/webp-to-jpg/">WebP to JPG</a> or <a href="/jxl-to-jpg/">JXL to JPG</a>.</p>
</section>`,

  'heic-vs-jpg': `
<section aria-labelledby="heic-windows">
  <h2 id="heic-windows">How to convert HEIC to JPG on Windows</h2>
  <p>Windows computers do not always open iPhone <code>.heic</code> or <code>.heif</code> photos out of the box without installing extensions. Here are three verified ways to convert or open them safely:</p>
  <ol>
    <li><strong>Convert directly in your browser (no software install):</strong> Open the <a href="/heic-to-jpg/">HEIC to JPG converter</a>, drop up to 10 <code>.heic</code> or <code>.heif</code> photos (20 MiB each, 50 MiB total), adjust JPEG quality (85% default) and download individual JPGs or one ZIP archive. Processing runs locally in your browser without uploading photos to a server.</li>
    <li><strong>Use Windows Photos with Microsoft HEIF Image Extensions:</strong> On Windows 10/11, install the official <em>HEIF Image Extensions</em> (and <em>HEVC Video Extensions</em> where required for HEVC-encoded frames) from the Microsoft Store to view HEIC files natively and save copies as JPG.</li>
    <li><strong>Prevent future compatibility issues on iPhone:</strong> Go to <em>Settings → Camera → Formats</em> and choose <em>Most Compatible</em> to capture new photos as JPEG instead of HEIC (note: this increases photo storage size). To keep HEIC on the phone but transfer JPGs over USB, set <em>Settings → Photos → Transfer to Mac or PC</em> to <em>Automatic</em>.</li>
  </ol>
</section>
<section aria-labelledby="heic-checklist">
  <h2 id="heic-checklist">What HEIC to JPG preserves — and what changes</h2>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="HEIC vs JPG comparison">
    <table>
      <caption>What transfers during browser-based HEIC to JPG conversion</caption>
      <thead><tr><th scope="col">Property</th><th scope="col">HEIC original</th><th scope="col">Browser JPG export</th></tr></thead>
      <tbody>
        <tr><th scope="row">Pixel dimensions</th><td>Full still-frame resolution</td><td>Preserved (unless you set optional max width/height)</td></tr>
        <tr><th scope="row">Display orientation</th><td>Stored via EXIF orientation flag</td><td>Applied during browser decoding where supported</td></tr>
        <tr><th scope="row">Compression &amp; quality</th><td>HEVC-based (smaller files)</td><td>Lossy JPEG (adjustable 10–100%, 85% default)</td></tr>
        <tr><th scope="row">Live Photo video / depth map</th><td>May be bundled inside container</td><td>Not preserved (still frame only)</td></tr>
        <tr><th scope="row">EXIF metadata &amp; HDR gain map</th><td>Retained in original</td><td>Not retained by browser canvas export — keep the HEIC master</td></tr>
      </tbody>
    </table>
  </div>
</section>`,

  'pdf-text-extraction': `
<section aria-labelledby="pdf-compare">
  <h2 id="pdf-compare">PDF to TXT vs PDF to Word vs PDF to Markdown</h2>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="Compare PDF extraction output formats">
    <table>
      <caption>Choosing the right output format for extracted PDF content</caption>
      <thead><tr><th scope="col">Format</th><th scope="col">What it keeps</th><th scope="col">Best used for</th><th scope="col">Tool</th></tr></thead>
      <tbody>
        <tr><th scope="row">Plain text (TXT)</th><td>Raw selectable characters and line breaks</td><td>Quick copy/paste, search indexing, scripting, legacy systems</td><td><a href="/pdf-to-text/">PDF to Text</a></td></tr>
        <tr><th scope="row">Markdown (MD)</th><td>Plain text with page headings (<code>## Page N</code>)</td><td>Notes, documentation, AI prompts and RAG pipelines</td><td><a href="/pdf-to-markdown/">PDF to Markdown</a></td></tr>
        <tr><th scope="row">Word (DOCX)</th><td>Approximate layout, fonts, images and tables</td><td>Re-editing styled visual documents in Microsoft Word</td><td>Dedicated PDF-to-Word layout editor</td></tr>
      </tbody>
    </table>
  </div>
</section>
<section aria-labelledby="pdf-text-vs-scan">
  <h2 id="pdf-text-vs-scan">How to tell a text-based PDF from a scanned PDF</h2>
  <ol>
    <li>Open the PDF in any reader and try dragging your cursor across a single word.</li>
    <li>If individual letters highlight cleanly, the document stores selectable text objects and extracts accurately with <a href="/pdf-to-text/">PDF to Text</a>.</li>
    <li>If the whole page highlights like a photo (or nothing selects), the page is an image scan and requires OCR (optical character recognition) before plain-text extraction can succeed.</li>
  </ol>
  <p>Test our original two-page fixture (<a download href="/samples/sample-text-document.pdf">sample-text-document.pdf</a>) and compare the result against the reference extraction (<a download href="/samples/sample-text-document.txt">sample-text-document.txt</a>) to see how multiline paragraphs, aligned columns and Unicode symbols (<code>±</code>, <code>Ø</code>, <code>€</code>, <code>°C</code>, <code>µm</code>, <code>é</code>) behave.</p>
</section>`,

  'interactive-3d-pdf': `
<section aria-labelledby="pdf3d-viewers">
  <h2 id="pdf3d-viewers">Interactive 3D PDF viewer compatibility</h2>
  <p>An interactive 3D PDF embeds a genuine PRC (Product Representation Compact) 3D annotation alongside a static shaded fallback image. Not every PDF viewer executes 3D annotations — verify the recipient’s software before relying on rotation:</p>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="3D PDF viewer compatibility matrix">
    <table>
      <caption>Expected behavior across common PDF readers</caption>
      <thead><tr><th scope="col">Viewer</th><th scope="col">Interactive rotate / zoom</th><th scope="col">Static shaded preview</th></tr></thead>
      <tbody>
        <tr><th scope="row">Adobe Acrobat Reader (Windows / macOS desktop)</th><td>Yes (approve 3D content when prompted, then click the model)</td><td>Yes</td></tr>
        <tr><th scope="row">Chrome / Edge / Firefox built-in PDF viewer</th><td>No (browsers do not execute PRC 3D annotations)</td><td>Yes (shows shaded isometric poster)</td></tr>
        <tr><th scope="row">macOS Preview / most mobile PDF apps</th><td>No</td><td>Yes (shows shaded isometric poster)</td></tr>
        <tr><th scope="row">Locked-down enterprise Acrobat policies</th><td>Depends on IT 3D multimedia policy</td><td>Yes</td></tr>
      </tbody>
    </table>
  </div>
  <p class="benchmark-note">Architecture disclosure: our CAD worker (<code>cad/worker.py</code> + <code>cad/interactive_pdf.py</code>) converts STEP/STP solids via FreeCAD and Asymptote into a single light-gray tessellated PRC mesh (PDF 1.7 / ExtensionLevel 3) with a CAD lighting scheme and bounding box in millimetres. Part colors, feature history, assembly trees and PMI tolerances are not transferred — always keep the source STEP and released engineering drawing alongside the PDF.</p>
</section>`,

  'pdf-coreldraw-editing': `
<section aria-labelledby="pdf-cdr-editability">
  <h2 id="pdf-cdr-editability">What stays editable when converting PDF to CDR?</h2>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="PDF to CDR editability breakdown">
    <table>
      <caption>How different PDF content imports into CorelDRAW</caption>
      <thead><tr><th scope="col">Content inside the PDF</th><th scope="col">Expected result in CDR</th><th scope="col">Recommended action</th></tr></thead>
      <tbody>
        <tr><th scope="row">Vector shapes, lines &amp; Bezier curves</th><td>Editable vector paths and nodes</td><td>Ungroup and verify stroke widths and compound paths</td></tr>
        <tr><th scope="row">Live text with installed fonts</th><td>Editable text frames (if imported as Text)</td><td>Click with Text tool (F8) to verify cursor placement</td></tr>
        <tr><th scope="row">Text with missing fonts</th><td>Substituted font or outlined curves</td><td>Import as Curves to preserve exact letter shapes if editing wording is unnecessary</td></tr>
        <tr><th scope="row">Complex gradients &amp; transparency</th><td>May flatten or split into stepped bands</td><td>Rebuild fountain fills/transparency natively in CorelDRAW for print jobs</td></tr>
        <tr><th scope="row">Embedded photos / scanned PDFs</th><td>Bitmaps only (not editable vectors)</td><td>Obtain the original vector source or trace carefully as a separate step</td></tr>
      </tbody>
    </table>
  </div>
  <p>Test your own CorelDRAW import with our original vector fixture (<a download href="/samples/vector-logo-sample.pdf">vector-logo-sample.pdf</a>), which includes filled/stroked primitives, a cubic Bezier curve, stepped gradient bands, editable text and a <code>100.0 × 20.0 mm</code> calibration box. For artwork that already exists as CDR, use <a href="/cdr-to-svg/">CDR to SVG</a> or <a href="/cdr-to-pdf/">CDR to PDF</a>.</p>
</section>`
};

export const converterRichSections = {
  'pdf-to-text': `
<section aria-labelledby="pdf-txt-compare">
  <h2 id="pdf-txt-compare">Example input and extracted output</h2>
  <p>Download the original two-page fixture (<a download href="/samples/sample-text-document.pdf">sample-text-document.pdf</a>, 3.5 KB) and run it above, or inspect a short excerpt of what selectable extraction produces compared to <a download href="/samples/sample-text-document.txt">sample-text-document.txt</a>:</p>
  <pre><code>Page 1

RapidFileConverter Text Extraction Sample
Document ID: RFC-SAMPLE-2026-01 | Status: Public sample | Pages: 2
1. Overview
...
001-BRK Clevis bracket, 64 x 40 mm ±0.15 mm €14.50
002-PIN Hardened dowel pin, Ø12 mm ±0.02 mm €3.20
Operating temperature: -20°C to +85°C. Surface roughness: Ra 1.6 µm.</code></pre>
  <p><strong>Scanned PDFs &amp; OCR:</strong> This tool reads embedded PDF text objects locally using PDF.js with zero file uploads. If a PDF is image-only/scanned, extraction stops with a clear warning instead of silently downloading an empty TXT file. For scanned documents, run OCR in a desktop tool (such as Adobe Acrobat Pro, LibreOffice/OCRmyPDF, or Tesseract) before extracting plain text. For Markdown page headings aimed at AI/RAG notes, try <a href="/pdf-to-markdown/">PDF to Markdown</a>.</p>
</section>`,

  'webp-to-jxl': `
<section aria-labelledby="webp-jxl-quick">
  <h2 id="webp-jxl-quick">Lossy vs lossless JPEG XL — verified test results</h2>
  <p>Using this exact browser encoder (single-threaded <code>jxl_enc.wasm</code>, verified with independent <code>djxl</code> decoding), lossless mode preserved <strong>exact RGBA pixel values and alpha transparency</strong> across all six test fixtures:</p>
  <div class="benchmark-table-wrap" tabindex="0" role="region" aria-label="WebP to JXL quick comparison">
    <table>
      <caption>Representative WebP → JXL conversions (effort 5)</caption>
      <thead><tr><th scope="col">Test image</th><th scope="col">WebP size</th><th scope="col">JXL lossy (q=85)</th><th scope="col">JXL lossless</th></tr></thead>
      <tbody>
        <tr><th scope="row">Transparent badge (512×512)</th><td>2.1 KB</td><td>17.7 KB</td><td><strong>1.7 KB</strong> (exact RGBA)</td></tr>
        <tr><th scope="row">UI screenshot (800×600)</th><td>9.5 KB</td><td>23.2 KB</td><td>14.7 KB (exact RGBA)</td></tr>
        <tr><th scope="row">Synthetic photo (800×600)</th><td>15.0 KB</td><td>15.1 KB</td><td>121.7 KB (exact RGBA)</td></tr>
      </tbody>
    </table>
  </div>
  <p>See the full 6-category benchmark and compatibility notes in our <a href="/guides/webp-and-jpeg-xl/">WebP vs JPEG XL guide</a>. Need to convert back to a universal format? Use <a href="/jxl-to-jpg/">JXL to JPG</a> or <a href="/webp-to-jpg/">WebP to JPG</a>.</p>
</section>`,

  'avif-to-png': `
<section aria-labelledby="avif-png-summary">
  <h2 id="avif-png-summary">When to expect a larger PNG file</h2>
  <p>In our 6-category measured benchmark using <code>@jsquash/avif</code>, PNG outputs were substantially larger than lossy AVIF on photographs (666.2 KB PNG vs 5.7 KB AVIF q=75) and high-resolution images (5.09 MB PNG vs 387.7 KB AVIF q=75). On transparent flat graphics, PNG remains universally editable with exact 8-bit alpha preservation. Review the full numbers in the <a href="/guides/avif-vs-png/">AVIF vs PNG guide</a>, or choose <a href="/avif-to-jpg/">AVIF to JPG</a> when you do not need transparency.</p>
</section>`,

  'heic-to-jpg': `
<section aria-labelledby="heic-troubleshooting">
  <h2 id="heic-troubleshooting">Common HEIC conversion issues &amp; fixes</h2>
  <ul>
    <li><strong>Multiple files selected:</strong> Drop up to 10 <code>.heic</code> or <code>.heif</code> images (20 MiB each, 50 MiB total) and use <em>Download all as ZIP</em> after conversion.</li>
    <li><strong>Large photo or memory error:</strong> Decoded images are capped at 16 megapixels per file to keep browser memory safe. For very large ProRAW or high-megapixel bursts, export a smaller copy first.</li>
    <li><strong>Unsupported HEIC variant:</strong> Live Photo video streams, depth maps, 10-bit HDR gain maps and multi-image burst containers are not supported; export a single still photo first.</li>
    <li><strong>Windows viewing help:</strong> See step-by-step instructions in <a href="/guides/heic-vs-jpg/#heic-windows">How to convert HEIC to JPG on Windows</a>.</li>
  </ul>
</section>`,

  'step-to-3d-pdf': `
<section aria-labelledby="step-pdf-verify">
  <h2 id="step-pdf-verify">Technical verification of our 3D PDF output</h2>
  <p>Inspect the bundled output <a download href="/samples/clevis-bracket.pdf">clevis-bracket.pdf</a> (192 KB) generated from <a download href="/samples/clevis-bracket.step">clevis-bracket.step</a> (30.7 KB, AP214, 64 × 40 × 49 mm with a 12 mm bore). The PDF 1.7 structure contains an embedded <code>/Subtype /PRC</code> 3D stream, Adobe ExtensionLevel 3 declaration, isometric <code>/3DV</code> camera view, CAD lighting scheme, interactive activation toolbar and a rasterized shaded <code>/Poster</code> fallback for browsers that cannot run 3D annotations.</p>
  <p><strong>Viewer &amp; honesty note:</strong> Rotation works in desktop Adobe Acrobat Reader once 3D playback is approved for the file. Chrome, Edge, Firefox and macOS Preview show the static shaded illustration. Part colors, assembly hierarchy trees and PMI tolerances are not preserved in the PRC mesh. Review the full compatibility table in our <a href="/guides/interactive-3d-pdf/">interactive 3D PDF guide</a>.</p>
</section>`,

  'pdf-to-cdr': `
<section aria-labelledby="pdf-cdr-verify">
  <h2 id="pdf-cdr-verify">Honest scope: desktop script vs online writer</h2>
  <p>CDR is CorelDRAW’s proprietary format, and a genuine <code>.cdr</code> file cannot be generated reliably by renaming an SVG or PDF. On this standard Linux host, the online writer endpoint is offline unless backed by a dedicated Windows CorelDRAW worker. Use the downloadable <a download href="/downloads/pdf-to-cdr.vbs">pdf-to-cdr.vbs</a> Windows script with your licensed copy of CorelDRAW, or import an intermediate vector format directly inside CorelDRAW.</p>
  <p><strong>Verification note:</strong> Because proprietary CorelDRAW software is not available in our automated Linux build environment, we provide the original vector fixture (<a download href="/samples/vector-logo-sample.pdf">vector-logo-sample.pdf</a>) for your own local check and do <em>not</em> publish an unverified synthetic <code>.cdr</code> file.</p>
</section>`
};
