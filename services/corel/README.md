# CorelDRAW conversions

The Linux service imports CDR with LibreOffice Draw using a fresh profile per request. It returns a PDF proof, a selected page as SVG or PNG, or a legacy Illustrator 3 vector file. The viewer uses the PNG renderer. Poppler extracts each page and Ghostscript's bundled ps2ai export filter writes AI. AI export rejects bitmap-containing pages. This output is intended for paths rather than Illustrator's current layer and effect model.

Build the included Dockerfile in this directory or run the repository's Compose service. Nginx must forward `/api/corel/` with the full URI to port 9132. Capabilities are at `/api/corel/capabilities`. The worker enforces a 20 MiB upload limit, a 64 MiB generated-output limit and a private temporary directory per request. Run it with read-only root, writable bounded tmpfs for /tmp, memory and process limits, and no access to production files or the public internet. Review any proxy logging separately. Provide the actual typefaces used in the source drawings when licensed.

For a packaged CDR, the browser can show its saved page miniature even if the server is offline. Where available, the service compares a coarse, flattened copy of that miniature with the rendered page. Differences affecting more than 12% of the downsampled pixels trigger a warning. This is a layout check, not a print validation. All-pages PDF checks page 1. Individual-page exports check the selected page. PowerClips, OLE content, and substituted type can produce visually different exports even when dimensions and page count match. The local Windows PDF export script uses the installed CorelDRAW engine when a design depends on those features.

## Native PDF to CDR

Default deployments provide the downloadable Windows script at `/downloads/pdf-to-cdr.vbs`. The user can inspect it, then drag a PDF onto it on a Windows PC with CorelDRAW installed. In Windows editions with optional VBScript disabled, use CorelDRAW's Open and Save As manually. Both routes leave the user's PDF on their device.

To enable the optional online writer, use an isolated Windows machine with licensed, initialized CorelDRAW. Make sure the license permits the proposed use. Use an ordinary dedicated Windows account, with application macros disabled and no accessible business documents. Test the installed release on a sample PDF, including how it handles import dialogs, before connecting it to the public gateway. The writer runs one conversion at a time to avoid overlapping CorelDRAW jobs. Use a disposable, supervised worker session with a timeout/recycle policy for CorelDRAW itself, as a dialog can outlive its calling script.

From the checkout on that machine:

```powershell
py -m pip install waitress Pillow
$env:COREL_WRITER_MODE = "windows"
Set-Location services/corel
waitress-serve --listen=127.0.0.1:9133 --threads=1 worker:api
```

Route `/api/corel-writer/` from the site's existing TLS gateway over a private tunnel to this loopback endpoint, preserving the full URI. Do not expose the service directly to the internet. Configure a 20 MiB body limit and disable content logging. Leave the writer route absent on static/Linux-only deployments. Readiness for production includes opening the generated CDR in the licensed application and comparing layout, text editability, and page count with the input.

The worker removes each request's temporary directory following a completed request. On abrupt process termination a temporary directory may persist until the bounded temporary volume is recycled. Neither backend sends file names to an external converter.
