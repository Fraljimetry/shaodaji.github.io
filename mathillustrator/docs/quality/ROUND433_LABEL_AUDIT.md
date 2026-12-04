# Round 433 — label rendering audit

Baseline: user-provided `mathillustrator(6).zip`, entry script Round 432. Incremental overlay only; no deletion or project schema change.

## Changes
- Anchor explicit, parametric, polar and implicit curve labels to visible sampled geometry; do not label empty contours.
- Clip infinite lines and rays before computing label anchors; improve transformed, locus, freehand and raster-region anchors.
- Cache plot content, budget state and anchor together with bounded weighted cache, preserving shared plot-cache module identity.
- Raise point and geometry labels after scene painting, including SVG export. Respect visibility and zero opacity in rendering and collision layout. Preserve LaTeX classes and add accessible label text.
- Advance the entry-module cache revision to Round 433.

## Verification evidence
- `node --check src/app.mjs`: exit 0.
- Full Node regression: 983 tests, 983 passed, 0 failed, 0 skipped, 0 cancelled, exit 0 (recovered final regression log, duration 33414.874856 ms).
- Initial expanded Chromium test: exit 1 at the opacity selector (`input[type=number]`); earlier SVG, raster, explicit, parametric, polar and empty-contour checks had passed. The numeric editor is actually a text input with `data-numeric-expression`. Corrected the test selector only, then reran the complete browser test.
- `python tests/browser_round433_labels.py`: exit 0; verifies point LaTeX, implicit/function/parametric/polar/line labels, empty contour, visibility, opacity, paint order, SVG export, raster differences with labels enabled/disabled for PNG/JPEG/WebP, 3D isolation, mobile viewport resize and absence of page errors.
- Browser fixture uses real local Chromium with the current inlined source graph. Hosted-site deployment, physical-device testing, and exhaustive tests for every geometry subtype were not performed. No new 3D label feature is claimed.
- Original archive remains unchanged. No git commit or live deployment performed.
