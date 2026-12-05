# Round 461 — Final performance certification

Installed baseline: Round 433. Runtime unchanged from Round 460. No overlay issued.

## Fresh checks
- Node v22.16.0: `node --test tests/*.test.mjs`: 985 passed, zero failed/skipped/cancelled, 31.685 seconds, exit 0.
- Chromium label, guide cache, raster export cleanup, sustained redraw, plot cache and MathJax probes all exited 0. Guide and sustained probes initially failed to launch the absent bundled browser; reran with MATHILLUSTRATOR_CHROMIUM=/usr/bin/chromium. No runtime edits.
- 18 raster exports succeeded, zero retained pixels in instrumented temporary canvases, identical repeated file hashes within each format/scale.
- 360 measured redraws: median frame interval 16.7 ms (100 points) and 50 ms (1000 points); stable node counts and no net post-GC JS heap growth in these short trials. Not proof against long-term leaks.
- Warm 40/80/128-curve redraws: 5.1/11/17 ms; zero cache misses. 140 curves: 132.4 ms and 980 misses.
- Round 433 vs current: 30 exact 3D projection comparisons; implicit perspective 38.48 -> 33.73 ms, orthographic 30.99 -> 26.25 ms (detail 32).
- Round 433 vs current: 135 exact raster comparisons; scalar palettes range/viridis/inferno/rainbow/bands/heat reduced median time approximately 35–39%; complex palettes 7–13%; grayscale slightly slower, sign unchanged.
- Round 433 vs current: six MathJax SVG/metric comparisons exact, 80 ID/reference checks; 500 labels 63.9 -> 32.4 ms median.

## Limits
Headless Chromium, inlined application test harness, no physical mobile, GPU, Firefox/WebKit, true HTTP startup or real multi-tab certification. Large scene performance remains limited (~20 FPS for 1000 labeled points). No final high-detail 3D stress or long-duration memory test. Timings are host-specific and not guarantees. Previous stale TikZ test remains unresolved. This is a completed bounded local regression and performance audit, not universal browser certification.
