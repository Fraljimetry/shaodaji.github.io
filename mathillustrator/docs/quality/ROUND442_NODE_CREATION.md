# Round 442 — SVG node initialization experiment (rejected)

Existing renderer already culls offscreen points and avoids redundant point hit targets. Tested consolidating classList updates into one call; this does not reduce actual node count. Chromium browser_round435_labels.py, sequential candidate then baseline, two warmups and seven measured redraws per sample, two samples. All 12 SVG hashes identical. Mixed timings, no convincing benefit; restored exact runtime.

| Scene | Mode | Baseline ms | Candidate ms |
|---|---|---:|---:|
| geometry-demo | standard | 0.30 | 0.30 |
| geometry-demo | avoid | 0.20 | 0.50 |
| diagram-demo | standard | 0.40 | 0.75 |
| diagram-demo | avoid | 0.40 | 0.95 |
| analysis-demo | standard | 0.50 | 0.50 |
| analysis-demo | avoid | 0.45 | 0.40 |
| points-100 | standard | 1.70 | 1.60 |
| points-100 | avoid | 1.60 | 2.90 |
| points-1000 | standard | 17.60 | 25.25 |
| points-1000 | avoid | 13.65 | 14.15 |
| points-3000 | standard | 48.35 | 58.45 |
| points-3000 | avoid | 47.70 | 43.05 |

Syntax checked candidate. Full regression not rerun after exact restore. No overlay delivered. Installed baseline 433. Next investigate caching static grid/axes or avoiding redundant plot-state classification, preserving output.
