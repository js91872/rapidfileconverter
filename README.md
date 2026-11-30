# Rapid File Converter

Six searchable tool collections, with 25 launch converters and 20 supporting guides. The frontend is pre-rendered HTML with bundled browser conversion libraries. This release includes no tracking scripts or advertising slots.

## Run the website

From the repository root on a Linux host with Docker and the Compose plugin:

```bash
docker compose -f compose.yaml -f compose.vps.yaml up -d --build
curl -fsS http://127.0.0.1:3172/api/cad/status
curl -fsS http://127.0.0.1:3172/api/corel/capabilities
```

Open http://127.0.0.1:3172/ on the host. To serve a public domain, proxy HTTPS traffic from your existing web server to that address. Set the outer proxy's upload limit to 36 MB and read timeout to 260 seconds, and disable response buffering for the streaming CAD API. The workers enforce smaller limits per format. Use a separate virtual host from Navorika.

### External reverse proxy configuration

The default gateway binds only to loopback. If a hosting provider's reverse proxy cannot reach loopback, set `RFC_BIND_ADDRESS` in the untracked local `.env` file to an interface reachable by that proxy. Use `0.0.0.0` only when necessary and restrict inbound TCP 3172 to the provider's verified proxy network using a provider firewall or Docker-aware host firewall. Do not assume UFW alone filters published Docker ports. Never expose worker ports. Keep SSH access and other sites unaffected.

For an existing deployment with a manually edited Compose file, inspect `git diff -- compose.yaml` first. Preserve any unrelated local settings. Back up the file outside the repository, configure the local environment, and reconcile the old bind-address edit before pulling the new revision. Check `docker compose -f compose.yaml -f compose.vps.yaml config` for the expected published address before recreating the web container. Verify local and public HTTPS access after the update.

The same-origin gateway serves four components: static pages, a CAD worker, a Corel artwork worker and a Python image/file service. Keep worker ports off the public network. Verify the two capability endpoints and run sample files before making the installation public. Some export formats require separately provisioned engines; availability depends on the running installation.

## Frontend preview

With Node.js 22, ffmpeg, libjxl-tools and libheif-examples installed:

```bash
npm install
node generate-samples.mjs
npm run build
npm run check
python3 -m http.server --directory dist 8080
```

The static preview runs the browser-only tools. File tools that need a worker require the full stack. `dist/` is generated. Source modules, server code and deployment files are tracked in Git. Canonical URLs and the generated sitemap target https://rapidfileconverter.com/.

## Processing model

Sixteen launch tools work in the browser; eight use server workers and PDF-to-CDR offers an assisted desktop workflow. The workspace for each server-backed tool describes its limits and output. Do not deploy client-side code that claims an upload is private to the device when it calls a worker.

## Project layout

- `site.mjs` renders the hub, tool and information pages. `home.mjs` contains the searchable directory and drawn clevis bracket.
- `cad.mjs`, `corel.mjs`, `color.mjs` and `other.mjs` define the individual tools.
- `step-guide.mjs` contains the STEP to 3D PDF reference, comparison and FAQs.
- `cad/` and `services/corel/` contain native conversion workers. `app.py` registers the image and file endpoints.
- `deploy/` and `compose.yaml` package the site for a Linux VPS. Contact reports go to this repository’s issue tracker. Keep customer files out of public issues.

## Native formats and release checks

See [CAD worker setup](cad/README.md) for the PRT adapter. PDF-to-CDR requires CorelDRAW on Windows; its tool page includes a local conversion script. Configure a private worker for hosted native output. Independently compare converted Corel artwork to an approved proof before printing, especially when a document uses custom fonts, lenses or complex effects.

The original sample bracket in `public/samples/clevis-bracket.step` is 64 × 40 × 49 mm with a 12 mm bore. Use it to check geometry and sizing in the STEP tools.

Run the browser logic tests with `node --test tests/*.test.mjs`. After installing both Python requirements files and Ghostscript, run `python -m unittest discover -s tests`. CAD checks depend on the native engines described in the CAD worker setup.

After starting the stack, `python3 deploy/check.py` sends the included clevis to the live gateway and checks the returned PDF, embedded PRC marker and dimensions. Follow this with a rotation check in desktop Acrobat Reader.

## Shared VPS release procedure

Use the restricted Compose profile on the shared 2-vCPU, 8-GiB host. Before exposing the domain, check free disk and available memory, confirm port 3172 is unused, and build during a quiet period. Build-time resource use is not covered by runtime container limits. Do not prune unrelated images or restart other websites.

```bash
docker compose -f compose.yaml -f compose.vps.yaml config --quiet
docker compose -f compose.yaml -f compose.vps.yaml ps
python3 tests/production_backend.py
python3 tests/overload.py
docker stats --no-stream
```

For private CDR validation, transfer an authorized small fixture directly to the host, outside the repository and public web root. Run `RFC_REQUIRE_CDR=1 RFC_CDR_FIXTURE=/absolute/private/sample.cdr python3 tests/production_backend.py`. Do not commit customer artwork. Inspect PDF and SVG fidelity separately. Remove the private fixture when finished. Keep the 192 MiB unpacked CDR package limit and 1 GiB Corel container limit.

Only after local checks pass, configure a separate HTTPS virtual host, validate Nginx configuration before reload, verify all existing sites, and check the new site's sitemap, robots and canonical URLs. Roll back by disabling only the new virtual host and stopping only this Compose project. Confirm a private contact channel and actual logging retention before public launch.
