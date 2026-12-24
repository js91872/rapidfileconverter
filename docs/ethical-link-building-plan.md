# Ethical Link-Building & Authority Plan — RapidFileConverter.com

**Date:** 24 December 2026  
**Policy:** Zero paid links, zero PBNs, zero spam comments, zero mass directory submissions, zero fake accounts. Do not send automated or unsolicited outreach.

The strongest linkable assets created in this project are:
1. **Measured 6-category AVIF / PNG / WebP / JPEG XL benchmark dataset** (`/guides/avif-vs-png/` and `/guides/webp-and-jpeg-xl/`).
2. **Downloadable, open-license engineering STEP → 3D PDF pair** (`clevis-bracket.step` + `clevis-bracket.pdf` on `/step-to-3d-pdf/`).
3. **Original two-page PDF-to-Text Unicode & table fixture** (`sample-text-document.pdf` + `sample-text-document.txt` on `/pdf-to-text/`).
4. **Honest CorelDRAW-assisted Windows script & vector test PDF** (`pdf-to-cdr.vbs` + `vector-logo-sample.pdf` on `/pdf-to-cdr/`).

## Relevant Opportunity Matrix

| Community / Resource | Relevant Converter / Asset | Audience Relevance | Value Proposition | Permitted Approach |
|---|---|---|---|---|
| **Web.dev / MDN / Image codec GitHub discussions** (e.g., `jamsinclair/jSquash`, `libjxl/libjxl`) | `/webp-to-jxl/`, `/guides/avif-vs-png/`, `/guides/webp-and-jpeg-xl/` | High — codec developers & web perf engineers | Reproducible single-threaded WASM benchmark data showing where lossless AVIF/JXL beat vs lose to PNG | Share benchmark findings only when answering a relevant open discussion; link the methodology & GitHub repo |
| **Reddit (`r/webdev`, `r/frontend`, `r/photography`, `r/iphone`)** | `/avif-to-png/`, `/heic-to-jpg/`, `/guides/heic-vs-jpg/` | High — everyday compatibility & performance questions | Zero-upload client-side privacy, transparent limits, batch ZIP | Respect each subreddit’s self-promotion rule; answer genuinely first and disclose ownership clearly |
| **CAD & Engineering Forums** (FreeCAD Forum, GrabCAD community, `r/CAD`, `r/MechanicalEngineering`) | `/step-to-3d-pdf/`, `/step-to-obj/`, `/svg-to-dxf/` | Very High — engineers sending models to non-CAD buyers | Working PRC 3D PDF pipeline built on FreeCAD + Asymptote (`cad/interactive_pdf.py` open source!) + sample clevis bracket | Post showcase/write-up only in designated showcase threads; emphasize open-source architecture and honest viewer caveats |
| **CorelDRAW Community / Graphic Design Forums** (`community.coreldraw.com`, `r/graphic_design`) | `/pdf-to-cdr/`, `/cdr-to-svg/`, `/cdr-to-pdf/` | High — print shops & sign makers | Free VBScript helper, honest editability matrix (vectors vs curves vs raster), calibration sample PDF | Participate helpfully in troubleshooting threads; never spam links |
| **Open-Source / Privacy Tool Directories** (`alternativeto.net`, `github.com` awesome-lists such as awesome-privacy / awesome-wasm / awesome-cad) | Repository + flagship tools | High — curated discovery | Real client-side WASM tools with inspectable public source code | Submit pull requests or listings strictly following each repository’s contribution guidelines |
| **Technical Documentation & PDF Processing Blogs** (RAG / AI devs, `r/LocalLLaMA`) | `/pdf-to-text/`, `/pdf-to-markdown/` | Medium-High — developers extracting clean text without uploading private PDFs | Zero-upload browser extraction with page range, scanned-PDF warning, Unicode sample fixture | Pitch as a factual privacy-first utility or open-source example |

## Outreach Draft Template (Manual Review Only)

> **Subject:** Reproducible WebAssembly benchmark: AVIF vs PNG vs WebP vs JPEG XL (6 asset classes)  
>
> Hi [Name],  
>
> I saw your [article / guide / discussion] on choosing modern image formats for web delivery. While upgrading the client-side converters on RapidFileConverter (open-source repo on GitHub), we measured actual file sizes and encoding times across 6 original fixtures (photo, UI screenshot, transparent logo, vector illustration, text image, and 2400×1600 scene) using the exact `@jsquash/avif` and `@jsquash/jxl` WebAssembly encoders, verified with independent `djxl` decoding.  
>
> One surprising result that readers might find useful: lossless AVIF was actually **+53.9% larger than PNG** on flat vector illustrations and **+70.8% larger** on sharp text, whereas lossless JXL beat WebP lossless on our transparent badge fixture (1.7 KB vs 2.1 KB).  
>
> Full table and methodology: https://rapidfileconverter.com/guides/avif-vs-png/  
>
> Happy to share the raw JSON or fixture generator script if helpful for your readers.  
>
> Best,  
> Sukhdeep Kaur  
> RapidFileConverter.com
