# Round 454 — Raster pixel writes

Baseline: Round 453 development tree. Installed baseline remains Round 433. No overlay issued.

Candidate replaces per-pixel `Uint8ClampedArray.set` with four indexed channel writes in `sampleDomainColors`. Scalar-color indexed writes were tested and rejected because grayscale and sign modes became slower. Scalar sampling is unchanged. Browser import cache-busting references for the affected dependency closure were advanced together from round449 to round454.

Node 22.16.0, resolution 256, five warmups, 15 alternating timed runs, median milliseconds. Region [-2,2]²; complex field `(x*x-y*y+1,2*x*y)`.

| Palette | Round 453 | Round 454 |
|---|---:|---:|
| phase-modulus | 14.66 | 13.26 |
| phase | 11.42 | 10.04 |
| contours | 14.21 | 12.77 |
| phase-contours | 15.85 | 14.29 |
| phase-checker | 14.70 | 13.40 |
| phase-sectors | 11.26 | 10.05 |

Exact deep comparisons: 135/135 across all 15 scalar and complex palettes, three resolutions (32, 128, 256), and normal, undefined and throwing fields. All source modules passed syntax checks. Final targeted regression: 16/16 passed. Full regression timed out after 736 reported successful tests with no reported failures at that point; no final suite exit status or certification. Browser, GPU and physical mobile performance not tested. Retained candidate pending final regression.
