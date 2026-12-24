# Internal Linking Matrix — RapidFileConverter.com

**Updated:** 24 December 2026  
**Scope:** Priority clusters (Image, PDF, CAD, CorelDRAW) across the 62-page inventory.

All links use crawlable HTML `<a href="/.../">` anchors with descriptive anchor text, placed in relevant body copy, hub directories, `Helpful guides` sections, and `Related tools` navigation. No unrelated cross-linking or keyword-stuffed anchors are used.

## 1. Image Cluster

| Source page | Target page(s) | Placement | Purpose |
|---|---|---|---|
| `/hubs/color/` | `/avif-to-png/`, `/avif-to-jpg/`, `/heic-to-jpg/`, `/webp-to-jpg/`, `/webp-to-jxl/`, `/jxl-to-jpg/`, `/jfif-to-jpg/` | Hub directory cards + editorial guide | Primary crawl path from Images hub to every image tool |
| `/guides/avif-vs-png/` | `/avif-to-png/`, `/avif-to-jpg/`, `/hubs/color/` | Intro example + measured table + comparison matrix + related converters | Convert guide authority into both AVIF tools |
| `/avif-to-png/` | `/guides/avif-vs-png/`, `/guides/avif-vs-jpg/`, `/avif-to-jpg/`, `/heic-to-jpg/`, `/webp-to-jpg/`, `/webp-to-jxl/` | Benchmark summary + Helpful guides + Related tools | Bidirectional guide↔converter and sibling linking |
| `/avif-to-jpg/` | `/guides/avif-vs-jpg/`, `/guides/avif-vs-png/`, `/avif-to-png/`, `/heic-to-jpg/`, `/webp-to-jpg/`, `/webp-to-jxl/` | Helpful guides + Related tools | Bidirectional cluster coverage |
| `/heic-to-jpg/` | `/guides/heic-vs-jpg/`, `/guides/heic-vs-jpg/#heic-windows`, `/guides/avif-vs-jpg/`, `/avif-to-jpg/`, `/avif-to-png/`, `/jfif-to-jpg/`, `/webp-to-jpg/` | Troubleshooting + Helpful guides + Related tools | Connects iPhone photo intent to Windows walkthrough |
| `/guides/heic-vs-jpg/` | `/heic-to-jpg/`, `/avif-to-jpg/` | Windows section + checklist + related converters | Supports top-opportunity HEIC queries |
| `/guides/webp-and-jpeg-xl/` | `/webp-to-jxl/`, `/webp-to-jpg/`, `/jxl-to-jpg/` | Intro example + benchmark table + compatibility section + related converters | Channels `webp to jxl` authority straight to new converter |
| `/webp-to-jxl/` | `/guides/webp-and-jpeg-xl/`, `/guides/avif-vs-png/`, `/jxl-to-jpg/`, `/webp-to-jpg/`, `/jxl-to-png/`* | Benchmark table + Helpful guides + Related tools | Reinforces WebP/JXL cluster (`*` non-launch tools omitted from live build) |
| `/webp-to-jpg/` | `/guides/webp-and-jpeg-xl/`, `/guides/avif-vs-jpg/`, `/avif-to-png/`, `/avif-to-jpg/`, `/heic-to-jpg/`, `/webp-to-jxl/` | Helpful guides + Related tools | Supports `webp image to jpg` |

## 2. PDF & Text Extraction Cluster

| Source page | Target page(s) | Placement | Purpose |
|---|---|---|---|
| `/hubs/ai-data/` | `/pdf-to-text/`, `/pdf-to-markdown/`, `/docx-to-markdown/`, `/csv-to-json/`, `/json-to-yaml/`, `/yaml-to-json/`, `/parquet-to-csv/` | Hub directory + guide | Primary hub entry |
| `/pdf-to-text/` | `/guides/pdf-text-extraction/`, `/guides/pdf-markdown-ai/`, `/pdf-to-markdown/`, `/docx-to-markdown/` | Example output + Helpful guides + Related tools | Links TXT ↔ Markdown workflows |
| `/pdf-to-markdown/` | `/guides/pdf-markdown-ai/`, `/guides/pdf-text-extraction/`, `/pdf-to-text/`, `/docx-to-markdown/` | Helpful guides + Related tools | Bidirectional AI/Markdown ↔ plain text linking |
| `/guides/pdf-text-extraction/` | `/pdf-to-text/`, `/pdf-to-markdown/` | Comparison table + text-vs-scan checklist + related converters | Funnels informational extraction intent into converter |
| `/guides/pdf-markdown-ai/` | `/pdf-to-markdown/`, `/pdf-to-text/` | Contextual example + related converters | Supports RAG/AI document prep |

## 3. CAD & 3D Cluster

| Source page | Target page(s) | Placement | Purpose |
|---|---|---|---|
| `/hubs/cad/` | `/step-to-3d-pdf/`, `/step-to-stl/`, `/step-to-obj/`, `/svg-to-dxf/`, `/dxf-to-svg/`, `/glb-to-stl/`, `/3mf-to-stl/` | Hub directory + worked example | Primary hub entry |
| `/step-to-3d-pdf/` | `/guides/interactive-3d-pdf/`, `/guides/step-vs-stl/`, `/step-to-stl/`, `/step-to-obj/` | Verification section + Helpful guides + Related tools | Connects flagship 3D PDF tool to sibling STEP exports |
| `/step-to-obj/` | `/guides/step-vs-stl/`, `/guides/interactive-3d-pdf/`, `/step-to-3d-pdf/`, `/step-to-stl/` | Helpful guides + Related tools | Bidirectional STEP mesh linking |
| `/guides/interactive-3d-pdf/` | `/step-to-3d-pdf/`, `/step-to-stl/` | Contextual example + related converters | Supports interactive PRC PDF search intent |
| `/svg-to-dxf/` | `/guides/svg-dxf-cutting/`, `/dxf-to-svg/` | Helpful guides + Related tools | Bidirectional 2D cutting format links |

## 4. CorelDRAW Cluster

| Source page | Target page(s) | Placement | Purpose |
|---|---|---|---|
| `/hubs/coreldraw/` | `/pdf-to-cdr/`, `/cdr-to-pdf/`, `/cdr-to-svg/` | Hub directory + guide | Primary hub entry |
| `/pdf-to-cdr/` | `/guides/pdf-coreldraw-editing/`, `/guides/cdr-print-proof/`, `/cdr-to-pdf/`, `/cdr-to-svg/` | Helpful guides + Related tools | Bidirectional CorelDRAW workflow |
| `/cdr-to-pdf/` | `/guides/cdr-print-proof/`, `/guides/pdf-coreldraw-editing/`, `/cdr-to-svg/`, `/pdf-to-cdr/` | Helpful guides + Related tools | Proofing ↔ editing cluster |
| `/cdr-to-svg/` | `/guides/pdf-coreldraw-editing/`, `/guides/svg-dxf-cutting/`, `/cdr-to-pdf/`, `/pdf-to-cdr/` | Helpful guides + Related tools | Bridges CorelDRAW and SVG cutting workflows |
| `/guides/pdf-coreldraw-editing/` | `/pdf-to-cdr/`, `/cdr-to-svg/`, `/cdr-to-pdf/` | Editability matrix + related converters | Direct path from educational intent to tool |

## 5. Observed Incoming Link Counts (Post-Optimization Build)

Verified via automated crawl of `dist/` (62 HTML pages, **0 orphan pages**):

| Page | Incoming internal links |
|---|---:|
| `/avif-to-jpg/` | 17 |
| `/avif-to-png/` | 16 |
| `/heic-to-jpg/` | 15 |
| `/webp-to-jpg/` | 15 |
| `/pdf-to-text/` | 13 |
| `/webp-to-jxl/` | 10 |
| `/step-to-3d-pdf/` | 10 |
| `/cdr-to-pdf/` | 10 |
| `/pdf-to-cdr/` | 9 |
| `/cdr-to-svg/` | 9 |
| `/step-to-obj/` | 8 |
| `/svg-to-dxf/` | 8 |
| `/guides/avif-vs-png/` | 6 |
| `/guides/webp-and-jpeg-xl/` | 6 |
| `/guides/interactive-3d-pdf/` | 5 |
| `/guides/pdf-coreldraw-editing/` | 5 |
| `/guides/heic-vs-jpg/` | 3 |
| `/guides/pdf-text-extraction/` | 3 |
