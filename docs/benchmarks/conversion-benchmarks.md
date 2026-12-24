# Conversion Engine Benchmark Report — RapidFileConverter.com

**Test date:** 24 December 2026  
**Host environment:** Linux (x86_64), Node.js v22.23.4, Python 3.12.3, Pillow, `djxl`/`cjxl` (`libjxl`), `pdftotext` (`poppler-utils`)  
**Raw data:** [`docs/benchmarks/image-format-benchmarks.json`](image-format-benchmarks.json)

> Every value below was measured directly on this machine using original synthetic fixtures in `tests/fixtures/images/` and `public/samples/`. Unavailable tools (`ffmpeg`, `heif-enc`, FreeCAD/Asymptote CAD worker, CorelDRAW on Windows) are explicitly noted as unverified rather than estimated.

## 1. Image Format Benchmarks (`@jsquash/avif` & `@jsquash/jxl` WASM)

- **AVIF encoder:** `@jsquash/avif` (`avif_enc.wasm`, `speed=6`, lossy `quality=75`, `qualityAlpha=80`, lossless `quality=100, lossless=true`).
- **JXL encoder:** `@jsquash/jxl` single-threaded (`jxl_enc.wasm`, `effort=5`, lossy `quality=85`, lossless `lossless=true`). Source input for JXL tests was the **WebP** fixture (matching the real `/webp-to-jxl/` workflow).
- **Independent verification:** All 12 generated `.jxl` files checked for valid `FF 0A` codestream magic bytes and independently decoded with `djxl`. All 6 lossless `.jxl` outputs matched the decoded WebP RGBA pixels bit-for-bit (`exact_match: true`).

| Test ID | Category | Dim. | PNG (B) | JPG q85 (B) | WebP (B) | AVIF q75 (B / ms) | AVIF lossless (B / ms) | JXL q85 (B / ms) | JXL lossless (B / ms) | `djxl` Exact Match | Status |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|:---:|:---:|
| IMG-01 | Photograph (synthetic) | 800×600 | 682,152 | 36,378 | 15,312 | 5,802 / 1,139 ms | 245,534 / 1,254 ms | 15,425 / 1,403 ms | 124,661 / 1,705 ms | Yes | PASS |
| IMG-02 | UI screenshot | 800×600 | 27,015 | 49,243 | 9,760 | 9,317 / 3,306 ms | 21,418 / 3,119 ms | 23,743 / 999 ms | 15,078 / 3,339 ms | Yes | PASS |
| IMG-03 | Transparent logo (RGBA) | 512×512 | 6,224 | N/A | 2,156 | 3,798 / 1,979 ms | 5,325 / 2,315 ms | 18,142 / 613 ms | 1,750 / 263 ms | Yes (alpha 0–255) | PASS |
| IMG-04 | Illustration (vector-style) | 800×600 | 21,262 | 19,729 | 7,800 | 5,053 / 418 ms | 32,727 / 959 ms | 10,931 / 931 ms | 53,498 / 1,304 ms | Yes | PASS |
| IMG-05 | Image containing text | 800×400 | 33,609 | 51,917 | 10,592 | 25,342 / 453 ms | 57,403 / 572 ms | 32,488 / 692 ms | 12,276 / 1,421 ms | Yes | PASS |
| IMG-06 | High-res scene | 2400×1600 | 5,213,604 | 517,041 | 382,746 | 396,973 / 6,377 ms | 2,203,253 / 7,153 ms | 406,481 / 9,896 ms | 2,811,997 / 15,768 ms | Yes | PASS |

### Known Limitations
- Synthetic smooth gradients compress more aggressively in lossy mode than noisy camera RAW/DSLR photographs.
- HEIC real iPhone fixture testing (portrait/landscape/HDR/ProRAW/color profiles) could not be executed locally because `heif-enc` and real iPhone HEIC files are not available in this environment.

## 2. PDF to Text Benchmarks (`pdfjs-dist` 4.10.38)

| Test ID | Input fixture | Size | Pages | Engine / Settings | Independent Check | Status |
|---|---|---:|---:|---|---|---|
| PDF-01 | `public/samples/sample-text-document.pdf` | 3,503 B | 2 | `pdfjs-dist` local browser extractor, headers on | `pdftotext -layout` cross-check (`sample-text-document.txt`); E2E verified: `2 of 2 pages · 274 words · 1,703 characters · 41 lines`, `RFC-SAMPLE-2026-01`, `±0.15 mm`, `€14.50`, `Ø12 mm` | PASS |
| PDF-02 | `sample-text-document.pdf` (page range `2`) | 3,503 B | 1 of 2 | `pageRange="2"`, headers on | E2E verified `001-BRK` absent, `Page 2` present | PASS |
| PDF-03 | Invalid header (`not a pdf file`) | 14 B | N/A | `%PDF-` magic header guard | E2E verified clear rejection error | PASS |

### Known Limitations
- Scanned/image-only PDFs require OCR; no local OCR engine is bundled (browser warns explicitly instead of returning an empty TXT file).
- Complex multi-column academic layouts and borderless tables should still be spot-checked against the source PDF.

## 3. CAD (`STEP to 3D PDF`) Audit

| Test ID | Fixture | Size | Validation Performed | Status |
|---|---|---|---|---|
| CAD-01 | `public/samples/clevis-bracket.step` | 30,700 B | Header verified: `ISO-10303-21;`, `Open CASCADE STEP processor 7.8`, `AUTOMOTIVE_DESIGN AP214` | Verified (static) |
| CAD-02 | `public/samples/clevis-bracket.pdf` | 192,392 B | Header `%PDF-1.7`, markers verified: `/PRC` (1), `/3D` (8), `/3DD` (1), `/3DV` (2), `/3DA` (1), `/Poster` (2); text extracted via `pdftotext` confirms `64 x 40 x 49 mm` | Verified (binary structure) |
| CAD-03 | Live FreeCAD + Asymptote worker execution & Adobe Acrobat rotation | N/A | FreeCAD, Asymptote and desktop Acrobat Reader are not installed in this Linux environment | UNVERIFIED locally (run `python3 deploy/check.py` against live Docker stack) |

## 4. CorelDRAW (`PDF to CDR`) Audit

| Test ID | Fixture | Size | Validation Performed | Status |
|---|---|---|---|---|
| CDR-01 | `public/samples/vector-logo-sample.pdf` | 2,774 B | Created original vector fixture (logo shapes, stroked primitives, cubic Bezier curve, stepped color bands, editable text, `100.0 × 20.0 mm` box); verified text via `pdftotext` | Verified (input fixture) |
| CDR-02 | `public/downloads/pdf-to-cdr.vbs` | 1,330 B | Static audit: checks arg count, `.pdf` extension, non-overwrite guard, `CorelDRAW.Application` COM error handling | Verified (static review) |
| CDR-03 | Native `.cdr` output verification in CorelDRAW | N/A | Proprietary Windows CorelDRAW is unavailable on this Linux host; no fake `.cdr` binary was produced | UNVERIFIED locally |
