# Round 440 — redundant layout invalidation

Baseline: development Round 439; installed baseline remains Round 433.

Avoid rewriting unchanged SVG viewport attributes (viewBox, width, height), construction-button hidden state and render-status text. Apply the size guard to synchronous editor/export drawing and asynchronous 3D painting. No change to geometry, ordering, SVG scene structure or sampling. Bump the app module URL to round440. No overlay delivered.

Chromium viewport mutation regression: five repeated redraws at 825×842 and 390×744 produce zero viewport/control attribute mutations and identical SVG markup within each viewport. Cross-version comparison: all 12 geometry/diagram/analysis/point-scene configurations have identical SVG hashes. Round 433 browser label/export regression passed (SVG/PNG/JPEG/WebP, 3D isolation, mobile resize). JavaScript and new Python test syntax passed. Scoped whitespace check emitted no errors (git diff --no-index returns 1 for changed files).

Sustained probe (three batches of 60 redraws per scene): 100 points median redraws 2.4/2.2/2.4 ms; median frame interval 16.7 ms. 1000 points median redraws 19.1/17.7/18.7 ms; median frame intervals 49.9/50/50 ms. Stable node counts and no net post-GC heap growth. Comparable to Round 439's reported 2.2/18.2 ms and 60/20 FPS; no meaningful speedup established. SVG reconstruction and painting remain the primary large-scene costs. No physical mobile, cross-browser, GPU, or long-duration leak certification.
