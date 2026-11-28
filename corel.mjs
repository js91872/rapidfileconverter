const limit = 20 * 1024 * 1024;
const tools = [
  {
    slug: "cdr-to-svg", title: "CDR to SVG", extension: "svg",
    description: "Export a CorelDRAW page as SVG for a website, technical illustration or cutting layout.",
    guide: `<h2>Check the paths before cutting</h2><p>Pick the page containing your artwork. The converter reads the drawing into a PDF page, then exports that page as SVG. It keeps printable vector geometry where the reader can reproduce it. Corel layers, editable paragraph text and interactive effects can change during that step.</p><p>Open the SVG at high magnification. Check the inside of letters such as A and O, fine outlines and shapes inside clipping frames. For a cutter, compare the finished width against a dimension from the original drawing and remove any duplicate paths in your cutting software.</p>`
  },
  {
    slug: "cdr-to-pdf", title: "CDR to PDF", extension: "pdf",
    description: "Make a PDF proof of all the pages in a CorelDRAW drawing.",
    guide: `<h2>Review the proof before sending it to print</h2><p>The drawing reader exports all the pages it can read into one PDF. Compare the page count, paper dimensions and line breaks with the original. Missing typefaces can change the width of a product label or move a line of text outside its frame.</p><p>Inspect the edges of PowerClip objects, transparency and overprinted lettering. For a press run that depends on named spot inks, trapping or bleed, ask the designer for a press PDF exported from the original CorelDRAW installation and compare the separations.</p><p>For artwork with missing objects, use <a href="/downloads/cdr-to-pdf.vbs" download="cdr-to-pdf.vbs">the local Windows PDF export script</a>. Drop a CDR onto it to publish a PDF alongside the file using your installed CorelDRAW settings.</p>`
  },
  {
    slug: "cdr-to-png", title: "CDR to PNG", extension: "png",
    description: "Choose one page of a CorelDRAW drawing and export it as a PNG at a specified pixel size.",
    guide: `<h2>Choose pixels for the final use</h2><p>The edge setting applies to the longer side of the page. A landscape page with a 2:1 aspect ratio exported at 1,600 pixels becomes 1,600 by 800. Transparent areas stay transparent where the drawing reader preserves them. A white rectangle drawn behind a logo remains white.</p><p>Use PNG when the recipient needs a thumbnail or a slide image. Keep the CDR for editing paths and text. If small lettering looks soft, increase the pixel size and inspect the result at its intended display size.</p>`
  },
  {
    slug: "cdr-viewer", title: "CDR viewer", extension: "png",
    description: "Open a CorelDRAW page as a preview and move through a multi-page drawing by page number.",
    guide: `<h2>Read the drawing without editing it</h2><p>For packaged CDR files with a saved miniature, selecting the file immediately shows the original thumbnail on your device. The full-size viewer renders one page as an image. Use the page number to inspect the next sheet. A label artwork file may contain the front, back and cutting outline on separate pages. Checking page one alone can leave part of the job unseen.</p><p>Preview text, artwork placement and page boundaries. Use the source file in CorelDRAW for object-level measurements, layer inspection or color separations.</p>`
  },
  {
    slug: "cdr-to-ai", title: "CDR to AI", extension: "ai",
    description: "Convert a page of vector artwork into a legacy Illustrator AI file for path editing.",
    guide: `<h2>What this Illustrator file contains</h2><p>The export uses the legacy PostScript-based AI format. Select a simple vector page such as a line illustration or single-color emblem. The worker rejects pages that contain bitmap images. Open the result in Illustrator and check outlines, filled holes, stroke widths and lettering against the original.</p><p>The export does not reproduce the original Corel layers, live effects or editable transparency. PDF or SVG is a better interchange choice for artwork that combines photos and vectors.</p>`
  },
  {
    slug: "pdf-to-cdr", title: "PDF to CDR", extension: "cdr",
    description: "Open a PDF in CorelDRAW and save a native CDR drawing. Use the configured writer or convert on your Windows PC.",
    guide: `<h2>Which parts of a PDF can you edit?</h2><p>A drawing exported as vector paths can yield editable outlines. A scanned page remains a bitmap. Text saved as curves can be reshaped point by point, but its words can no longer be changed as ordinary text. Embedded fonts, transparency and clipping can affect the import.</p><h2>Save a CDR on your computer</h2><ol><li>Open the PDF in CorelDRAW for Windows. If asked, choose text for editable words or curves to preserve the visible letter shapes.</li><li>Check the page count and inspect type, fills and clipped graphics at high zoom.</li><li>Choose <strong>File → Save As</strong>, select <strong>CDR</strong> and pick a file version the recipient can open.</li></ol><p>If you use the local Windows script, drop one PDF onto it in File Explorer. It opens the PDF in your installed copy of CorelDRAW and saves a CDR alongside it. An existing CDR with the same name is left in place.</p>`
  }
];

// Read only the selected PNG from the drawing's ZIP directory. The file and
// its miniature stay in the tab, including on a static-only deployment.
async function savedPreview(file, page) {
  if (!file || !Number.isInteger(page) || page < 1 || file.size > limit || file.size < 22) return;
  const data = await file.arrayBuffer();
  const bytes = new Uint8Array(data);
  const view = new DataView(data);
  if (view.getUint32(0, true) !== 0x04034b50) return;
  const u16 = pos => view.getUint16(pos, true);
  const u32 = pos => view.getUint32(pos, true);
  let end = bytes.length - 22;
  while (end >= Math.max(0, bytes.length - 65557) && u32(end) !== 0x06054b50) end--;
  if (end < Math.max(0, bytes.length - 65557)) return;
  const entries = u16(end + 10);
  if (entries > 5000) return;
  let cursor = u32(end + 16);
  let fallback;
  const decode = new TextDecoder();
  for (let i = 0; i < entries && cursor + 46 <= bytes.length; i++) {
    if (u32(cursor) !== 0x02014b50) return;
    const length = u16(cursor + 28);
    const name = decode.decode(bytes.subarray(cursor + 46, cursor + 46 + length)).toLowerCase();
    const next = cursor + 46 + length + u16(cursor + 30) + u16(cursor + 32);
    if (name === 'previews/page' + page + '.png') { fallback = cursor; break; }
    if (page === 1 && name === 'previews/thumbnail.png') fallback = cursor;
    cursor = next;
  }
  if (fallback === undefined) return;
  cursor = fallback;
  const method = u16(cursor + 10), compressed = u32(cursor + 20), size = u32(cursor + 24);
  if (size > 4 * 1024 * 1024 || size < 24 || compressed > limit) return;
  const offset = u32(cursor + 42);
  if (offset + 30 > bytes.length || u32(offset) !== 0x04034b50) return;
  const start = offset + 30 + u16(offset + 26) + u16(offset + 28);
  if (start + compressed > bytes.length || ![0,8].includes(method)) return;
  let blob = new Blob([bytes.subarray(start, start + compressed)]);
  if (method === 8) {
    const stream = blob.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const chunks = [];
    let total = 0;
    for (;;) {
      const {value, done} = await stream.read();
      if (done) break;
      if ((total += value.length) > size) { await stream.cancel(); return; }
      chunks.push(value);
    }
    blob = new Blob(chunks);
  }
  if (blob.size !== size) return;
  const header = new DataView(await blob.slice(0,24).arrayBuffer());
  if (header.getUint32(0) !== 0x89504e47 || header.getUint32(4) !== 0x0d0a1a0a ||
      header.getUint32(16) > 4096 || header.getUint32(20) > 4096) return;
  return new Blob([blob], {type:'image/png'});
}

function mount(root, tool) {
  const viewer = tool.slug === "cdr-viewer";
  const writer = tool.slug === "pdf-to-cdr";
  const paged = !writer && tool.slug !== "cdr-to-pdf";
  const raster = viewer || tool.extension === "png";
  const inputType = writer ? "pdf" : "cdr";
  const api = writer ? "/api/corel-writer" : "/api/corel";
  root.innerHTML = `
    <form class="corel-form">
      <label class="corel-drop">Choose or drop a .${inputType} file
        <input name="artwork" type="file" accept=".${inputType}" required>
      </label>
      <div class="corel-options">
        ${paged ? '<label>Drawing page<input type="number" value="1" min="1" max="5000" name="page" required></label>' : ""}
        ${raster ? '<label>Longest edge<select name="pixels"><option>800</option><option selected>1600</option><option>2400</option><option>4096</option></select></label>' : ""}
      </div>
      <p>Server processing · Up to 20 MiB. Temporary files are removed after each completed request.</p>
      <button type="submit" disabled>${viewer ? "Preview page" : "Convert to " + tool.extension.toUpperCase()}</button>
      <p role="status" aria-live="polite">Checking the conversion service…</p>
    </form>
    ${writer ? "" : '<figure class="corel-saved-preview" hidden><img alt="Original page miniature stored in the CDR" style="max-width:100%;height:auto"><figcaption>Saved CorelDRAW preview · read on this device. Compare the layout and lettering with your export.</figcaption></figure>'}
    <section class="corel-output" aria-label="Conversion result" hidden>
      <img hidden alt="Converted drawing page" style="max-width:100%;height:auto">
      <a download>Download ${tool.extension.toUpperCase()}</a>
    </section>
    ${writer ? '<p><a href="/downloads/pdf-to-cdr.vbs" download="pdf-to-cdr.vbs">Download the local Windows conversion script</a> · Requires installed CorelDRAW.</p>' : ""}`;
  const form = root.querySelector("form");
  const submit = form.querySelector("button");
  const status = form.querySelector("[role=status]");
  const fileInput = form.elements.artwork;
  const result = root.querySelector(".corel-output");
  const preview = result.querySelector("img");
  const link = result.querySelector("a");
  const drop = root.querySelector(".corel-drop");
  let address;
  let busy = false;
  let pageCount;
  const saved = root.querySelector(".corel-saved-preview");
  let savedAddress;
  let previewRequest = 0;
  async function readPreview() {
    if (!saved) return;
    const request = ++previewRequest;
    if (savedAddress) URL.revokeObjectURL(savedAddress);
    savedAddress = undefined;
    saved.hidden = true;
    try {
      const blob = await savedPreview(fileInput.files[0], paged ? Number(form.elements.page.value) : 1);
      if (!blob || request !== previewRequest) return;
      savedAddress = URL.createObjectURL(blob);
      saved.querySelector("img").src = savedAddress;
      saved.hidden = false;
    } catch { /* Earlier CDR formats and files saved without thumbnails can still convert. */ }
  }
  if (paged) form.elements.page.addEventListener("change", readPreview);
  function clear() {
    result.hidden = true;
    preview.hidden = true;
    preview.removeAttribute("src");
    link.removeAttribute("href");
    if (address) URL.revokeObjectURL(address);
    address = undefined;
  }
  fileInput.addEventListener("change", () => {
    pageCount = undefined;
    if (paged) {
      form.elements.page.max = 5000;
      form.elements.page.value = 1;
    }
    clear();
    readPreview();
  });
  for (const event of ["dragover", "drop"]) {
    drop.addEventListener(event, e => {
      e.preventDefault();
      if (event === "drop" && !busy && e.dataTransfer.files.length === 1) {
        fileInput.files = e.dataTransfer.files;
        fileInput.dispatchEvent(new Event("change"));
      }
    });
  }
  fetch(api + "/capabilities", {cache:"no-store", signal: AbortSignal.timeout(8000)})
    .then(async response => {
      if (!response.ok || !(await response.json()).tools?.includes(tool.slug)) throw Error();
      submit.disabled = false;
      status.textContent = "Ready. Your file is sent only when you start.";
    })
    .catch(() => {status.textContent = writer ? "The online CDR writer is unavailable. Use the local Windows method below." : "The drawing service is unavailable. Your file stays on this device.";});
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (busy || submit.disabled) return;
    const file = fileInput.files[0];
    if (!file || !file.size || file.size > limit || !file.name.toLowerCase().endsWith("." + inputType)) {
      status.textContent = `Choose a .${inputType} file between 1 byte and 20 MiB.`;
      return;
    }
    if (paged && pageCount && Number(form.elements.page.value) > pageCount) return;
    clear();
    busy = true;
    submit.disabled = true;
    fileInput.disabled = true;
    const query = new URLSearchParams();
    if (paged) query.set("page", form.elements.page.value);
    if (raster) query.set("pixels", form.elements.pixels.value);
    status.textContent = writer ? "Sending PDF and preparing the CorelDRAW document…" : "Sending the drawing and rendering its pages…";
    try {
      const response = await fetch(api + "/" + tool.slug + "?" + query, {
        method:"POST", body:file, headers:{"Content-Type":"application/octet-stream"}, signal:AbortSignal.timeout(170000)
      });
      if (!response.ok) {
        const details = await response.json().catch(() => ({}));
        throw Error(details.error || "The conversion service could not complete this file.");
      }
      const blob = await response.blob();
      if (!blob.size || /html|json/i.test(blob.type)) throw Error("The service did not return a drawing.");
      pageCount = Number(response.headers.get("X-Page-Count")) || undefined;
      if (paged && pageCount) form.elements.page.max = pageCount;
      address = URL.createObjectURL(blob);
      link.href = address;
      link.download = file.name.replace(/\.[^.]+$/, "") + (paged ? "-p" + query.get("page") : "") + "." + tool.extension;
      if (raster) {
        preview.src = address;
        preview.hidden = false;
      }
      result.hidden = false;
      const warning = response.headers.get("X-Drawing-Warning");
      status.textContent = (warning ? "Converted with a warning. " + warning : "Ready.") + (pageCount ? ` Drawing contains ${pageCount} page${pageCount === 1 ? "" : "s"}.` : "");
    } catch (error) {
      status.textContent = error.name === "TimeoutError" ? "This drawing took too long. Try a smaller document." : error.message;
    } finally {
      busy = false;
      submit.disabled = false;
      fileInput.disabled = false;
    }
  });
  window.addEventListener("pagehide", () => {if (address) URL.revokeObjectURL(address); if (savedAddress) URL.revokeObjectURL(savedAddress);}, {once:true});
}

export default tools.map(tool => ({...tool, mount:root => mount(root, tool)}));
