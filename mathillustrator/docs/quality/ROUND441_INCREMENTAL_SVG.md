# Round 441 — incremental SVG experiment (rejected)

Development baseline Round 440; installed baseline Round 433. Tested a candidate that staged the normal SVG output and reconciled flat ordinary point scenes with existing DOM nodes. Used the existing Chromium browser_round435_labels.py probe, two warm-up redraws and seven timed redraws per sample (two samples per scene). All 12 SVG hashes matched. Candidate increased median redraw cost in five of six point workloads; rejected rather than adding complexity. Sequential runs are diagnostic, not statistically controlled.

| Scene | Placement | R440 ms | Candidate ms |
|---|---|---:|---:|
| geometry-demo | standard | 0.30 | 0.30 |
| geometry-demo | avoid | 0.70 | 0.35 |
| diagram-demo | standard | 0.80 | 0.70 |
| diagram-demo | avoid | 0.60 | 0.85 |
| analysis-demo | standard | 0.50 | 0.50 |
| analysis-demo | avoid | 0.50 | 0.40 |
| points-100 | standard | 1.75 | 2.15 |
| points-100 | avoid | 2.95 | 3.45 |
| points-1000 | standard | 16.25 | 20.95 |
| points-1000 | avoid | 16.40 | 21.85 |
| points-3000 | standard | 64.65 | 50.85 |
| points-3000 | avoid | 52.75 | 68.70 |

Restored exact Round 440 runtime source. No overlay delivered. Full regression not rerun because runtime unchanged. Continuous FPS, physical mobile and cross-browser performance not measured for this candidate. Next investigate avoiding node creation rather than reconciling newly created nodes.
