# Round 445 — Geometric resolution experiment

Candidate: resolve/project control points only for branches consuming them. Existing segment and arrow culling retained. Candidate syntax and Chromium comparison succeeded. All 12 SVG hashes matched. Timings (median ms):

|Scene|Placement|Baseline|Candidate|
|---|---|---:|---:|
|geometry-demo|standard|0.30|0.30|
|geometry-demo|avoid|0.40|0.40|
|diagram-demo|standard|0.70|0.40|
|diagram-demo|avoid|0.40|0.40|
|analysis-demo|standard|0.50|0.50|
|analysis-demo|avoid|0.50|0.50|
|points-100|standard|1.80|1.85|
|points-100|avoid|3.00|1.80|
|points-1000|standard|24.05|16.50|
|points-1000|avoid|15.55|16.50|
|points-3000|standard|52.10|47.75|
|points-3000|avoid|45.95|45.30|

Rejected: geometry and analysis scenes show no consistent improvement; point fast path unchanged, so point timing differences do not establish a gain. Restored app.mjs byte-for-byte to R444. Full regression of restored source not rerun in this round; R443 certification remains incomplete. No overlay.
