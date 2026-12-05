# Round 434 — bounded plot cache capacity

Baseline: Round 433, reconstructed from mathillustrator(6).zip and the Round 432 → 433 overlay. Only the application 2D cache entry ceiling changes (32 → 128); the 12,000,000 content-character budget, weighted LRU eviction, sampling keys, rendering, and 3D cache remain unchanged. The entry cap is a deliberately conservative choice; it is not a measured optimum. The content budget is not a bound on total JS heap bytes (keys, metadata and string representation have overhead).

## Evidence

Headless Chromium, 1440×900, actual application modules loaded through the existing inline browser fixture. Mixed explicit/implicit curves, standard labels. One cleared redraw, two warm-up redraws, seven timed redraws; median synchronous render duration, excluding compositing. Versions measured sequentially. No timing threshold is imposed because machine load and JIT vary.

| Curves | R433 warm ms | R434 warm ms | R433 warm misses | R434 warm misses | R434 content characters |
|---:|---:|---:|---:|---:|---:|
|12|1.6|2.1|0|0|221586|
|40|39.5|5.4|280|0|746820|
|80|75.2|9.8|560|0|1511640|
|128|123.3|18.7|896|0|2485290|
|140|135.4|145.2|980|980|2551052|

Cold and warm SVG markup matched exactly in each run; SHA-256 matched between versions for all five scenes. Both entry and character bounds held. Above 128 distinct artifacts, sequential traversal can still thrash; no claim of improvement there. Small scenes are already cache-resident. No sampling accuracy or presentation changes.

## Verification

- JavaScript syntax: exit 0.
- Full Node suite: 983 passed, 0 failed, 0 skipped (exit 0).
- New Chromium cache test: baseline and candidate exit 0.
- Round 433 label browser suite: exit 0 (including SVG, PNG, JPEG, WebP, mode isolation and mobile resize).
- Limitations: inline Chromium fixture, not hosted HTTP, physical mobile, GPU, or long-duration heap profiling. No independent cold-start or FPS claim. The 140-curve case remains a scalability limitation.

Run `python tests/browser_round434_cache.py` from the project directory (or use the script path from the workspace root). Requires Playwright and Chromium; set MATHILLUSTRATOR_CHROMIUM to an installed executable or install Playwright Chromium. Optional `--baseline` is for running the same script on Round 433 only.
