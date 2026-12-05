# Round 438 — Cached MathJax SVG rendering

Baseline: Round 437 development tree. Installed user baseline remains Round 433. No overlay delivered.

Cache the glyph ID and reference-attribute edit plan alongside each compiled template; reuse metrics without a second compile lookup. The 256-entry LRU, math typesetting, per-instance ID isolation, styles and export encoding remain unchanged. Cache metadata adds some bounded per-template overhead; heap impact not measured.

Actual bundled MathJax in isolated headless Chromium: six formulas, 500 cached render calls per sample, two warmups and seven measured samples with alternating version order. Median R437 52.2 ms; R438 30.7 ms (41.2% reduction). Six normalized SVG/metrics comparisons identical; 80 repeated-render ID/reference checks passed across both versions. This is detached SVG creation, not a whole-scene FPS or export latency measurement.

Syntax checks and targeted Node suite (7/7) passed; full Node suite 983/983, zero skips, 31.60 s. Round 433 real Chromium label suite passed including SVG/PNG/JPEG/WebP, mode isolation and mobile viewport resize. Historical browser_latex_i18n.py did not complete within the execution limit; no pass claimed. Standalone raster encoding and physical-device performance not benchmarked. Only three runtime files changed; added the benchmark and this note. No files removed.
