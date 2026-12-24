# RapidFileConverter.com — SEO & Technical Improvement Baseline

**Baseline date:** 24 December 2026  
**Repository:** `https://github.com/js91872/rapidfileconverter`  
**Base commit:** `874abda` (`main`)  
**Development branch:** `feature/gsc-driven-ranking-improvements`  
**Live URL:** `https://rapidfileconverter.com`

## 1. Application Architecture & Stack

- **Static pre-rendering:** `site.mjs` generates static HTML pages directly into `dist/`, including XML sitemap (`dist/sitemap.xml`) and `dist/robots.txt`.
- **Asset bundling:** `assets.mjs` bundles browser tool modules (`ai-data.mjs`, `color.mjs`, `audio.mjs`, `cad.mjs`) using `esbuild` with ESM code splitting, copies codec WASM assets (`@jsquash/jxl`, `@jsquash/avif`, `@ffmpeg/core`, `@duckdb/duckdb-wasm`, `pdfjs-dist` worker), copies `corel.mjs`, `other.mjs`, `style.css`, `workspace-feedback.mjs`, `public/`, and rasterizes favicons with `ffmpeg` (`librsvg`).
- **Styling:** Single versioned stylesheet (`style.css?v=<sha256-16>`), minimal layout, zero runtime CSS framework, zero ad slots, optional consent-gated GTM (`GTM-TGCDW7J4`).
- **Conversion execution model:**
  - **Local browser tools (16 at baseline):** Image converters (`avif-to-png`, `avif-to-jpg`, `heic-to-jpg`, `jfif-to-jpg`, `webp-to-jpg`, `jxl-to-jpg`), `glb-to-stl`, `svg-to-dxf`, `pdf-to-markdown`, `pdf-to-text`, `docx-to-markdown`, `csv-to-json`, `json-to-yaml`, `yaml-to-json`, `parquet-to-csv`, `caf-to-mp3`.
  - **Server worker tools (8 at baseline):** `step-to-stl`, `step-to-obj`, `step-to-3d-pdf`, `dxf-to-svg`, `3mf-to-stl`, `cdr-to-pdf`, `cdr-to-svg`, `eml-to-pdf`.
  - **Assisted desktop workflow (1 at baseline):** `pdf-to-cdr` (requires CorelDRAW on Windows via `public/downloads/pdf-to-cdr.vbs`, or optional configured Windows writer endpoint `/api/corel-writer`).
- **Server gateway & workers:** Nginx (`deploy/nginx.conf`) proxies `/api/cad/` (FreeCAD + Asymptote PRC + `cad/interactive_pdf.py`), `/api/corel/` (LibreOffice Draw + Poppler + Ghostscript), `/api/color/`, and `/api/files/`. Docker Compose (`compose.yaml`, `compose.vps.yaml`) runs the stack on loopback port `3172`.
- **Current generated inventory on `main`:** **61 HTML pages**
  - 1 home page (`/`)
  - 6 hub pages (`/hubs/cad/`, `/hubs/coreldraw/`, `/hubs/color/`, `/hubs/files/`, `/hubs/ai-data/`, `/hubs/audio/`)
  - 25 launch converter pages
  - 1 guides index (`/guides/`)
  - 20 editorial guide pages (`/guides/<slug>/`)
  - 8 trust/information pages (`/about/`, `/contact/`, `/privacy/`, `/terms/`, `/disclaimer/`, `/editorial-policy/`, `/conversion-methodology/`, `/advertising-disclosure/`)

## 2. Google Search Console Baseline (24 December 2026)

| Metric | Baseline value |
|---|---:|
| Last 28 days impressions | 2,097 |
| Last 28 days clicks | 8 |
| Average CTR | 0.38% |
| Average position | ~53 |
| Indexed pages (GSC) | 62 |
| Last 7 days impressions | 584 |
| Last 7 days clicks | 3 |
| Weekly impression growth | ~27% |
| USA impressions | 751 |
| Recent mobile average position | ~21 |
| Crawled, currently not indexed | 17 (sample files and scripts — intentional) |
| Redirected URLs | 6 |
| Alternate canonical | 1 |

### Priority Landing Pages

| Page | Impressions | Avg. Position | Baseline URL |
|---|---:|---:|---|
| AVIF vs PNG | 31 | 23.1 | `/guides/avif-vs-png/` |
| PDF to Text | 53 | 28.6 | `/pdf-to-text/` |
| AVIF to PNG | 30 | 43.0 | `/avif-to-png/` |
| PDF to CDR | 183 | 44.1 | `/pdf-to-cdr/` |
| STEP to 3D PDF | 139 | 45.0 | `/step-to-3d-pdf/` |
| HEIC to JPG | 273 | 51.9 | `/heic-to-jpg/` |
| CDR to SVG | 55 | 47.7 | `/cdr-to-svg/` |
| CDR to PDF | 99 | 58.1 | `/cdr-to-pdf/` |
| STEP to OBJ | 55 | 61.5 | `/step-to-obj/` |
| SVG to DXF | 98 | 77.4 | `/svg-to-dxf/` |

### Priority Keyword Opportunities

| Keyword | Avg. Position | Notes |
|---|---:|---|
| `webp to jxl` | 13.4 | **No dedicated `/webp-to-jxl/` page exists on `main`** despite `@jsquash/jxl` encoder WASM already being bundled. |
| `avif vs png` | 16.0 | Existing guide is ~545 words with no measured benchmark table. |
| `heic to jpg converter free online` | 17.6 | High-intent commercial/tool query. |
| `heic to jpg free` | 19.3 | Tool UX/batch/thumbnails can be strengthened. |
| `heic to jpg converter free` | 21.0 | Same intent as above — do not create duplicate pages. |
| `webp image to jpg` | 23.0 | Covered by `/webp-to-jpg/`. |
| `pdf to text` | 23.4 | Missing page range, copy button, reset, password/scanned detection UX. |
| `pdf to text converter` | 23.6 | Current title says `– No Upload` instead of extraction intent. |
| `convert pdf to text` | 23.8 | Same intent as `/pdf-to-text/`. |
| `avif to jpg` | 24.6 | Missing from explicit `related.mjs` groups. |

## 3. Baseline Build & Test Status

- `git checkout -b feature/gsc-driven-ranking-improvements`: succeeded from `874abda`.
- `npm install --no-audit --no-fund`: succeeded (72 packages).
- `node --test tests/*.test.mjs`: **14 / 14 passed** (576 ms).
- `node site.mjs`: **Built 61 pages** (`dist/index.html` = 32,317 bytes, matching live `content-length: 32317`).
- `node assets.mjs`: stopped at favicon rasterization because `ffmpeg` is not installed in this local Linux environment (it is installed in CI `.github/workflows/expansion-check.yml` and Docker builds).
- `node check.mjs`: stops on `/favicon.ico` locally for the same reason (`ffmpeg` absent).
- Local tools available: `node` v22.23.4, `npm` 10.9.9, `python3` 3.12.3, `PIL`, `cjxl`, `djxl`, `gs`, `libreoffice`/`soffice`, `pdftotext`, Playwright Chromium cache.
- Local tools unavailable: `ffmpeg`, `heif-enc`, `heif-convert`, `tesseract`, `inkscape`, FreeCAD/Asymptote CAD worker, CorelDRAW on Windows.
- Live HTTP check: initial `curl -I https://rapidfileconverter.com/` returned **HTTP/2 200** (`content-length: 32317`, `server: nginx`, `via: 1.1 Caddy`, `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy: camera=(), microphone=(), geolocation=()`). Live `robots.txt` allows `/` and disallows `/api/`, referencing `https://rapidfileconverter.com/sitemap.xml`. Subsequent rapid curls timed out from this environment, so full live crawling could not be completed without rate-limit/network stability.

## 4. Technical SEO & Code Deficiencies Identified

1. **Missing Open Graph & Twitter metadata (`site.mjs`):** Only `og:site_name` is emitted; missing `og:title`, `og:description`, `og:url`, `og:type`, `twitter:card`, `twitter:title`, `twitter:description`.
2. **Missing `WebApplication` structured data (`site.mjs`):** Converter pages emit `BreadcrumbList` and `FAQPage` only, omitting accurate `WebApplication` markup describing the free utility and actual browser/server/desktop behavior.
3. **Missing `webp-to-jxl` converter (`modern-images.mjs`, `site.mjs`):** The repo already depends on `@jsquash/jxl` (`^1.3.0`) and `assets.mjs` already copies `jxl_enc.wasm` to `dist/image-codecs/`, yet no WebP-to-JXL converter is exposed despite `webp to jxl` being the site's closest page-1 opportunity (avg pos 13.4).
4. **Incomplete `related.mjs` cross-linking:** `avif-to-png`, `avif-to-jpg`, `heic-to-jpg`, `webp-to-jpg`, `pdf-to-text`, and `pdf-to-markdown` lack full cluster groups, and `site.mjs` links guides only to the single primary tool (`g.tool===t.slug`) rather than relevant sibling guides.
5. **PDF to Text functional gaps (`knowledge-files.mjs`):**
   - No drag-and-drop dropzone styling (`.dropzone`), no clear/reset button.
   - No page range selection (e.g., `1-3, 5`).
   - No copy-to-clipboard button.
   - No per-page text-count summary distinguishing text-based vs scanned/image-only pages (though line 23 writes `[No selectable text on this page]`, there is no structured summary or OCR explanation/guidance).
   - No friendly password-protected PDF detection or PDF magic-header validation (`%PDF-`).
   - No extraction progress counter (`Page X of Y`) or character/word/line counts.
   - Title `"Free PDF to Text Converter – No Upload"` under-signals extraction intent compared to `"PDF to Text Converter – Extract Text Online"`.
6. **Image converters functional gaps (`modern-images.mjs`):**
   - Batch result rows are plain text `<p>` elements without per-file thumbnail previews, original vs output dimension comparison, or percentage size reduction/increase indicators.
   - No per-file removal from selection before conversion.
   - No progress bar/visual progress indicator.
   - No genuine JPEG XL encoding option (`lossless` toggle + effort/quality controls) using single-threaded `jxl_enc.wasm` (avoiding `SharedArrayBuffer` / COOP/COEP issues that could interfere with GTM).
   - Missing magic-byte header validation for JPEG/PNG/WebP/JXL/AVIF/HEIC error messages.
   - HEIC/HEIF orientation note and EXIF metadata limitation clarity.
7. **Editorial depth & measured benchmarks (`editorial-guides.mjs`, `launch-content.mjs`):**
   - Priority guides range from ~540 to ~667 words total (including JSON keys), below the depth needed to compete with established format comparison guides.
   - `guides/avif-vs-png` has no real measured multi-category compression benchmark table (photo, screenshot, transparent logo, illustration, text image, high-res image).
   - `guides/heic-vs-jpg` lacks a dedicated "How to Convert HEIC to JPG on Windows" section (targeted carefully inside the existing guide cluster or guide without cannibalizing `heic-to-jpg`).
   - `launch-content.mjs` has no `evidence` entries for `pdf-to-text`, `avif-to-jpg`, `heic-to-jpg`, `webp-to-jpg`, `jxl-to-jpg`, `cdr-to-svg`, `cdr-to-pdf`, `step-to-obj`.
   - `pdf-to-cdr` title `"PDF to CDR Converter – CorelDRAW Workflow"` misses `"Convert PDF to CorelDRAW"` search intent.
8. **Downloadable original samples (`public/samples/`):**
   - `pdf-to-text` currently reuses `clevis-bracket.pdf` (a 1-page 3D PDF with ~5 lines of text) — poor demonstration of multi-page, multiline, Unicode, and table extraction!
   - `avif-vs-png`, `webp-to-jxl`, and `pdf-to-cdr` lack representative downloadable test fixtures/outputs.
9. **Core Web Vitals & WASM bundling:**
   - All heavy WASM engines are already lazy-loaded on user action — preserve this pattern!
   - `assets.mjs` copies `jxl` and `avif` WASM files into both `dist/` and `dist/image-codecs/` (duplicate copies on disk; investigate carefully before changing).
   - `check.mjs` enforces `pages.length === 61`, which should be updated to `62` **only** when adding the genuine `/webp-to-jxl/` converter.

## 5. Competitor Snapshot (SERP Research Summary, 24 Dec 2026)

| Query cluster | Leading patterns observed in top results | RapidFileConverter differentiation |
|---|---|---|
| `pdf to text` (PDF2Go, iLovePDF, OCR2Edit, FastOCR) | Page range selection, OCR for scanned PDFs, language selection, clear TXT download, server auto-delete claims. | Zero-upload local browser processing (privacy advantage for text-based PDFs), fast page-range extraction, instant preview + copy + stats, honest scanned-PDF detection & OCR explanation. |
| `heic to jpg` (Pixelcut, ConvertHEIC.org, OS built-in) | Zero-upload browser processing, batch + ZIP download, uniform quality slider, clear Windows/Mac guidance. | Already zero-upload & batch+ZIP; upgrade with thumbnails, size deltas, per-file removal, clear Windows instructions, orientation/metadata honesty. |
| `avif vs png` (SpeedVitals, Avifify, ConvertMinify, PngToAvif) | Side-by-side comparison table, real % size reduction, alpha transparency discussion, browser support percentages (~93–95% AVIF vs 100% PNG), `<picture>` recommendation. | Publish reproducible measured benchmark table across 6 image categories with exact encoder settings and file sizes. |
| `webp to jxl` (Ezgif, MConverter, SammaPix, JXLConverter) | Batch WebP→JXL, explicit lossless mode toggle (quality 100), alpha preservation, ZIP download, browser support caveat. | Expose genuine client-side `@jsquash/jxl` WASM encoder (verified via independent `djxl` decoding) with lossless toggle, effort/quality, alpha preservation, batch+ZIP, zero uploads. |
| `step to 3d pdf` (Tetra4D, StepTo3DPDF, CoolUtils, Datakit) | Interactive PRC/U3D PDF for Adobe Acrobat, warnings about 2D-only fake converters, assembly/PMI limits, downloadable sample. | Already generates genuine PRC 3D PDF with shaded poster fallback + downloadable `clevis-bracket.step`/`pdf`. Expand engineering use cases, viewer compatibility table, troubleshooting, and sample verification. |
| `pdf to cdr` (FreeConvert, AsanConvert, TheOnlineConverter, SharkFoto) | Often over-promise "100% editable CDR"; practical designers recommend SVG/EPS intermediate or direct CorelDRAW Import (Curves vs Text). | Honest, trustworthy technical positioning: CorelDRAW-assisted Windows script, clear breakdown of editable vectors vs curves vs raster/scanned pages, SVG/PDF alternatives, cross-links to CDR→SVG & CDR→PDF. |

## 6. Safeguards & Explicit Scope Constraints

- **No existing URLs changed or deleted.** All 61 baseline URLs remain intact with identical canonical paths.
- **No duplicate keyword-variation converter pages.** Only one genuinely new converter (`/webp-to-jxl/`) is added where GSC proves demand (`webp to jxl`, pos 13.4) and the codec WASM already exists in `package.json`.
- **No false claims:** Do not claim OCR in browser PDF-to-Text when no OCR engine is shipped; do not claim JPG supports transparency; do not claim `pdf-to-cdr` runs server-side on Linux without CorelDRAW; do not claim universal browser 3D PDF support.
- **No fabricated metrics:** All benchmark numbers and test results come from actual executions on this machine; unavailable tools (`ffmpeg`, `heif-enc`, FreeCAD, CorelDRAW, live Lighthouse) are explicitly recorded as unverified/blocked.
- **No production deployment or merge without approval.**
