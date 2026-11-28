export const hubGuides = {
 cad: `<h2>Choose the output by what happens next</h2>
<table><thead><tr><th>Recipient's task</th><th>Choose</th><th>Check on arrival</th></tr></thead><tbody>
<tr><td>Quote or machine a part</td><td>STEP and the released drawing</td><td>Reference dimensions, tolerances and revision</td></tr>
<tr><td>Slice a model for printing</td><td>STL</td><td>Overall size in mm and the outline of round holes</td></tr>
<tr><td>Review the shape with a buyer</td><td>Interactive 3D PDF</td><td>Open the file in desktop Acrobat Reader and turn the model over</td></tr>
<tr><td>Place a drawing in a document</td><td>SVG or PDF</td><td>Known line length and legibility at the final size</td></tr></tbody></table>
<p>If the export is too large, start with the part or subassembly the recipient needs. A washer missing from a visual review may be acceptable. A washer missing from a manufacturing release is a different decision.</p>`,
 coreldraw: `<h2>Check a drawing before sending it to print</h2>
<p>A cover can have the correct paper size and still lose its background artwork. Open the CDR viewer first. For packaged drawings with a saved thumbnail, compare that thumbnail with the rendered page. Pay particular attention to clipped photos, logos over colored panels and small reversed text.</p>
<table><thead><tr><th>Job</th><th>Output</th><th>One check to make</th></tr></thead><tbody>
<tr><td>Send a proof of every page</td><td>PDF</td><td>Compare each page against the approved artwork.</td></tr>
<tr><td>Reuse a single logo on a website</td><td>SVG</td><td>Zoom into lettering and clipped edges.</td></tr>
<tr><td>Send a preview to someone on a phone</td><td>PNG</td><td>Choose the page and pixel size before exporting.</td></tr>
<tr><td>Continue editing a PDF in CorelDRAW</td><td>Native CDR</td><td>Open the saved CDR and select the text or paths you need to edit.</td></tr></tbody></table>`,
 color: `<h2>A screen color or a print file?</h2>
<p>If a developer asks for the HEX value of a logo, sample a pixel in the middle of a solid area. A pixel along the edge can be blended with the background. Entering RGB 51, 102, 153 in the numeric converter gives <code>#336699</code>.</p>
<p>If a printer asks for CMYK artwork, a four-number recipe is only the starting point. Ask which ICC profile they expect. The image converter can create a CMYK TIFF with an embedded profile. The image checker reads the saved file so you can inspect the color mode and profile before delivery.</p>
<p>For a PDF with photographs, vector lines and text, use the PDF color inspector. Pages can mix RGB and CMYK content. An output intent describes a printing condition and can coexist with RGB objects.</p>`,
 files: `<h2>What to check in the exported file</h2>
<table><thead><tr><th>File</th><th>Check after conversion</th></tr></thead><tbody>
<tr><td>Calendar to CSV</td><td>Compare one recurring meeting and one all-day event with the calendar. Check the timezone before sharing the sheet.</td></tr>
<tr><td>Bank transactions to CSV</td><td>Reconcile one debit and one credit. Import account or transaction identifiers as text if leading zeros matter.</td></tr>
<tr><td>Subtitles to SRT</td><td>Play the first and last cues against the video. SRT uses a comma before milliseconds.</td></tr>
<tr><td>GPS track to GPX</td><td>Plot the track and inspect the start and finish. A workout can contain records without positions.</td></tr>
<tr><td>Email to PDF</td><td>Check the message headers and body. Keep the original email if you need its attachments or routing information.</td></tr></tbody></table>`
};
