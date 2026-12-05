# Round 453 — Scalar color normalization

Candidate: bypass normalizedScalar for sign and diverging modes, which use their own scale logic. Node benchmark at resolution 256, four warmups, eleven alternating measurements, median milliseconds.

| Mode | Baseline | Candidate |
|---|---:|---:|
| range | 11.01 | 10.78 |
| diverging | 10.16 | 9.44 |
| grayscale | 4.73 | 4.64 |
| heat | 12.76 | 12.89 |
| inferno | 11.24 | 10.89 |
| rainbow | 11.47 | 11.63 |
| viridis | 10.62 | 10.55 |
| sign | 4.53 | 4.40 |
| bands | 8.92 | 9.07 |

All 11,979 scalar color comparisons and nine complete raster comparisons were exact. Targeted implicit_color_range tests: 10 passed, zero failed or skipped. Candidate syntax passed. Modest gains did not justify retaining another runtime change; original source restored and verified with cmp. Full regression and browser benchmarks not rerun. Installed baseline remains Round 433. No overlay issued.
