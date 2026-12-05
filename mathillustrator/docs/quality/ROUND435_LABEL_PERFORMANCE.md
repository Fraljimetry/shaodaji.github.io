# Round 435: label rendering performance

Frame-local anchor memoization (including nulls); collect labels and handles directly and append once in existing paint order, without SVG tree scans. No schema or sampling changes.

Chromium 1440×900, two warmups and seven timed redraws per probe, two probes. Median synchronous redraw, not FPS.

| Scene | Mode | 434 ms | 435 ms | SVG parity |
|---|---|---:|---:|---|
| geometry-demo | standard | 0.30 | 0.30 | identical |
| geometry-demo | avoid | 0.25 | 0.40 | identical |
| diagram-demo | standard | 0.45 | 0.40 | identical |
| diagram-demo | avoid | 0.85 | 0.40 | identical |
| analysis-demo | standard | 0.50 | 0.45 | identical |
| analysis-demo | avoid | 0.50 | 0.45 | identical |
| points-100 | standard | 1.75 | 1.60 | identical |
| points-100 | avoid | 2.90 | 1.50 | identical |
| points-1000 | standard | 28.35 | 17.50 | identical |
| points-1000 | avoid | 16.40 | 15.60 | identical |
| points-3000 | standard | 73.70 | 45.15 | identical |
| points-3000 | avoid | 54.05 | 42.90 | identical |

Final Node regression 983/983, Chromium Round 433 labels including raster exports, mobile resize and 3D isolation passed. All 12 comparative SVG hashes match. Timing is noisy; geometry avoid was slower. No physical mobile, Firefox, Safari or long-duration memory tests.
