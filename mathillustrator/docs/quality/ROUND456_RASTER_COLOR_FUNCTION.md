# Round 456 — Raster color-function optimization

Baseline: development Round 455; installed Round 433. No overlay.
Candidate: hoist hue/30 and saturation amplitude out of the per-channel closure in domainColor, preserving arithmetic order.
Benchmark: existing benchmark_round454_raster.mjs, resolution 256, five warmups, 15 alternating runs; median ms.

| Palette | Baseline | Candidate |
|---|---:|---:|
| phase-modulus | 12.94 | 12.03 |
| phase | 9.91 | 8.79 |
| contours | 13.04 | 11.96 |
| phase-contours | 14.13 | 13.90 |
| phase-checker | 13.00 | 13.25 |
| phase-sectors | 10.12 | 10.32 |

135/135 raster comparisons exact; candidate syntax passed. Reject due to mixed performance; restore plot_modes.mjs byte-for-byte (cmp exit 0), restored syntax passed. Full regression not rerun; Round 454 certification pending. Browser/GPU/mobile not measured.
