# Round 455 — Raster coordinate calculation

Baseline: Round 454 development tree; installed baseline Round 433. No overlay.

Tested hoisting coordinate extents and the row y-coordinate in complex domain coloring, retaining original arithmetic order. Node benchmark `tests/benchmark_round454_raster.mjs`, resolution 256, five warmups, 15 alternating timed runs, median milliseconds:

| Palette | Baseline | Candidate |
|---|---:|---:|
| phase-modulus | 12.48 | 12.45 |
| phase | 10.03 | 9.69 |
| contours | 12.83 | 12.73 |
| phase-contours | 14.24 | 14.06 |
| phase-checker | 13.48 | 13.44 |
| phase-sectors | 10.00 | 10.02 |

Exact raster comparisons: 135/135 (including unchanged scalar modes). Candidate syntax passed. Gains marginal and inconsistent; reject candidate. Restored plot_modes.mjs byte-for-byte and verified restored syntax. No runtime changes retained. Full regression not rerun; Round 454 full certification remains pending. Browser, GPU and physical mobile performance not tested.
