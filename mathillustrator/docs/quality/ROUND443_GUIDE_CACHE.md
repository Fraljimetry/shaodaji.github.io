# Round 443 — Static grid/axes template cache

Single cached fragment, cloned into each draw; key covers viewport, size, snap step, grid/axes visibility and exporting. All 12 SVG hashes identical across baseline and both candidate runs. Direct cache invalidation checks passed for pan, zoom, size, settings and export hit targets. Chromium inline fixture; not physical mobile or deployed HTTP. Syntax passed. Full Node regression timed out; not certified.

|Scene|Mode|Baseline ms|Candidate ms|Repeat candidate ms|
|---|---|---:|---:|---:|
|geometry-demo|standard|0.65|0.40|0.65|
|geometry-demo|avoid|0.60|0.85|0.80|
|diagram-demo|standard|0.65|0.90|0.60|
|diagram-demo|avoid|0.60|1.10|1.00|
|analysis-demo|standard|0.85|0.70|0.60|
|analysis-demo|avoid|0.70|0.65|0.60|
|points-0|standard|0.35|0.10|0.10|
|points-0|avoid|0.25|0.10|0.10|
|points-100|standard|2.00|1.85|1.75|
|points-100|avoid|2.10|1.75|1.75|
|points-1000|standard|29.40|22.40|28.00|
|points-1000|avoid|16.50|14.70|14.45|

No overlay delivered. Installed baseline 433. Candidate retained pending complete regression.
