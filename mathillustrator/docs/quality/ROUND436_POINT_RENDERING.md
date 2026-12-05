# Round 436 — point rendering fast path

Baseline: Round 435, reconstructed from the original archive and all three overlays. No changes to the resolver, geometry, schema, cache, or 3D modules.

Point objects now bypass generic reference projection, stroke construction, and generic hit/label routing. The existing resolver, culling bounds, label placement, shared finalization, selection classes and paint order are preserved. A detached-fragment candidate was slower and discarded. This does not eliminate SVG reconstruction or claim faster continuous dragging.

## Chromium measurements

Same viewport and workloads as `tests/browser_round435_labels.py`, separate serial browser runs; two warm-up draws and seven timed draws per probe, two probes per scene. Median synchronous redraw time in milliseconds; not paint/compositing or FPS. Timing noise is material.

| Scene | Mode | R435 ms | R436 ms | SVG SHA-256 equality |
|---|---|---:|---:|---|
| geometry-demo | standard | 0.30 | 0.40 | identical |
| geometry-demo | avoid | 0.30 | 0.40 | identical |
| diagram-demo | standard | 0.40 | 0.50 | identical |
| diagram-demo | avoid | 0.55 | 0.40 | identical |
| analysis-demo | standard | 0.70 | 0.50 | identical |
| analysis-demo | avoid | 0.65 | 0.45 | identical |
| points-100 | standard | 1.90 | 1.75 | identical |
| points-100 | avoid | 1.60 | 3.40 | identical |
| points-1000 | standard | 25.40 | 27.35 | identical |
| points-1000 | avoid | 16.15 | 14.40 | identical |
| points-3000 | standard | 57.15 | 46.85 | identical |
| points-3000 | avoid | 43.70 | 43.70 | identical |

## Verification

- Node syntax: exit 0.
- Node regression: 983 passed, zero failures/skips (34.264 s), exit 0.
- Chromium: `browser_round435_labels.py` (12/12 equal SVG hashes); `browser_round433_labels.py` (labels, SVG/PNG/JPEG/WebP, mobile resize, 3D isolation); `browser_cut04_pointer.py` (drag and undo); `browser_round94_pointer_multiselect.py` (pointer cancellation and multiselection). All exited zero.
- No universal performance improvement: 1000-point standard case slower; 3000-point collision avoidance unchanged. No physical mobile, sustained FPS, memory or cross-browser tests performed.
