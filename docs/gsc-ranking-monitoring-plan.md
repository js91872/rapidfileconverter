# Google Search Console Ranking Monitoring Plan — RapidFileConverter.com

**Baseline export date:** 24 December 2026  
**Branch:** `feature/gsc-driven-ranking-improvements`  
**Note:** Do **not** spam repeated manual indexing requests or re-submit the sitemap repeatedly unless the sitemap materially changes (it changes once on deploy: **61 → 62 URLs** due to `/webp-to-jxl/`).

## 1. Baseline vs Aspirational Targets

Targets are planning benchmarks, not guaranteed Google outcomes.

| Metric | Baseline (24 Dec 2026) | 30 days post-deploy | 90 days post-deploy |
|---|---:|---:|---:|
| Monthly impressions | 2,097 | 3,000 | 8,000 |
| Monthly clicks | 8 | 25 | 150 |
| Average CTR | 0.38% | ~0.8% | ~1.9% |
| Average position | ~53 | 40–45 | 25–35 |
| Priority keywords in top 10 | Establish baseline | 2–3 | 5–10 |
| Indexed HTML pages (GSC) | 62 | 62–63 (confirm `/webp-to-jxl/`) | 62–63 |

## 2. Priority URLs & Queries to Track

| URL | Primary query | Baseline avg. pos | Baseline impr. |
|---|---|---:|---:|
| `/webp-to-jxl/` (new) + `/guides/webp-and-jpeg-xl/` | `webp to jxl` | 13.4 | — |
| `/guides/avif-vs-png/` | `avif vs png` | 16.0 (page 23.1) | 31 |
| `/heic-to-jpg/` | `heic to jpg converter free online` / `heic to jpg free` | 17.6–21.0 (page 51.9) | 273 |
| `/pdf-to-text/` | `pdf to text` / `pdf to text converter` / `convert pdf to text` | 23.4–23.8 (page 28.6) | 53 |
| `/avif-to-png/` | `avif to png` | 43.0 | 30 |
| `/avif-to-jpg/` | `avif to jpg` | 24.6 | — |
| `/webp-to-jpg/` | `webp image to jpg` | 23.0 | — |
| `/pdf-to-cdr/` | `pdf to cdr` | 44.1 | 183 |
| `/step-to-3d-pdf/` | `step to 3d pdf` | 45.0 | 139 |
| `/cdr-to-svg/` | `cdr to svg` | 47.7 | 55 |
| `/cdr-to-pdf/` | `cdr to pdf` | 58.1 | 99 |
| `/step-to-obj/` | `step to obj` | 61.5 | 55 |
| `/svg-to-dxf/` | `svg to dxf` | 77.4 | 98 |

## 3. Monitoring Cadence

- **Day 7 post-deploy:** Check Search Console Coverage / Page Indexing for accidental errors, 404s, canonical conflicts, and verify `sitemap.xml` was fetched cleanly showing 62 URLs. Check server error logs for any `/api/` or `.wasm` 404s.
- **Day 14 post-deploy:** Verify `/webp-to-jxl/` discovery/indexing and inspect whether CTR on `/pdf-to-text/` and `/pdf-to-cdr/` responds to the updated titles. Watch for temporary ranking wobble (normal after title/content updates — do not panic or revert early).
- **Day 28 post-deploy:** Compare 28-day impressions, clicks, CTR, average position, mobile vs desktop split, and USA segment against the 24 Dec 2026 baseline.
- **Day 60 post-deploy:** Identify queries hovering at positions 11–20 (next iteration candidates) and review Core Web Vitals field data (CrUX) if traffic volume suffices.
- **Day 90 post-deploy:** Full quarterly review against 90-day targets; decide whether to promote any additional backup tools (e.g., `jxl-to-png`, `avif-to-webp`, `heic-to-avif`) based strictly on proven query demand.

## 4. Guardrails

- Do **not** treat the 17 intentional sample/script exclusions as errors.
- Do **not** interpret 1–2 week ranking fluctuations as a penalty.
- Re-check canonical selection if Google temporarily swaps ranking URLs between `/webp-to-jxl/` and `/guides/webp-and-jpeg-xl/` during the first 2–4 weeks.
