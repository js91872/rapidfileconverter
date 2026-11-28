# Rapid File Converter

Four searchable tool collections for CAD models, CorelDRAW artwork, image and color work, and everyday files. The frontend is pre-rendered HTML with a small ES module for each hub. The site has no frontend package dependencies, tracking scripts or advertising slots.

## Run the website

From the repository root on a Linux host with Docker and the Compose plugin:

```bash
docker compose up -d --build
curl -fsS http://127.0.0.1:3172/api/cad/status
curl -fsS http://127.0.0.1:3172/api/corel/capabilities
```

Open http://127.0.0.1:3172/ on the host. To serve a public domain, proxy HTTPS traffic from your existing web server to that address. Set the outer proxy's upload limit to 36 MB and read timeout to 260 seconds, and disable response buffering for the streaming CAD API. The workers enforce smaller limits per format. Use a separate virtual host from Navorika.

The same-origin gateway serves four components: static pages, a CAD worker, a Corel artwork worker and a Python image/file service. Keep worker ports off the public network. Verify the two capability endpoints and run sample files before making the installation public. Some export formats require separately provisioned engines; availability depends on the running installation.

## Frontend preview

With Node.js 20 or later:

```bash
npm run build
npm run check
python3 -m http.server --directory dist 8080
```

The static preview runs the browser-only tools. File tools that need a worker require the full stack. `dist/` is generated. Source modules, server code and deployment files are tracked in Git. Canonical URLs and the generated sitemap target https://rapidfileconverter.com/.

## Processing model

Numeric color tools, pixel selection, subtitles and bank-statement CSV exports work in the browser. The workspace for each server-backed tool describes its limits and output. Do not deploy client-side code that claims an upload is private to the device when it calls a worker.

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
