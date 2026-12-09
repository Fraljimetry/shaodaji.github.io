# Spatial geometry — Round 522

Consistency and simplicity govern the design. Reuse existing 2D glyphs for equivalent tools; spatial-only glyphs remain provisional. No toolbar changes yet.

`geometry3d_model.mjs` is an isolated mathematical model. It reuses the existing dependency graph, validates finite XYZ coordinates and point references, rejects missing references and cycles, and resolves points, midpoints, segments, lines, rays and arrows. Coincident endpoints make linear constructions undefined until their parents separate. Resolution does not mutate input objects.

The module is not yet connected to scene storage, rendering, construction planes, interaction, history or export. JSON roundtrip tests cover the isolated model, not complete project persistence. Next: construction plane mathematics and compatible scene integration.

## Round 523 — Construction-plane mathematics

The existing camera exposes `screenRay`, inverting its normalized world transform for perspective and orthographic projection. `geometry3d_plane.mjs` defines XY/XZ/YZ planes with offsets and intersects screen rays with arbitrary supporting planes. Edge-on, invalid and perspective near-clipped picks return null. No UI, persistence or dragging integration yet. Tests: 11/11 spatial model and plane tests, including 216 projection roundtrips; 21/21 existing 3D regression tests. Full regression and browser interaction remain outstanding.

## Round 525 — Linear construction

Temporary text controls create segment, line, ray and vector from two existing or new points on the active plane. Both new endpoints and the construction commit together; cancellation leaves no new points. Rendering clips infinite lines and rays to the world region and uses the existing camera near-plane clipping. Vectors have an arrowhead at a visible endpoint. Dependent geometry updates during point dragging. Targeted spatial tests: 16/16; isolated Chromium construction, point reuse, dragging and undo/redo verified. Final glyphs, pointer-following preview, depth-aware occlusion, project roundtrip and full regression remain outstanding.

## Round 526 — Persistence and export

Isolated Chromium mixed-scene regression verifies two points, four dependent linear objects and an equation-based surface: Save and JSON export preserve the scene, SVG contains all geometry and surface polygons, PNG has a valid signature and dimensions, export preserves state, and reopening restores exact scene data and rendered objects. PNG pixel equivalence, hosted browsers, physical devices and full regression remain outstanding. No runtime changes.

## Round 527 — Interaction preview

Linear constructions show a transient dashed preview clipped to the same region as committed geometry. Pointer movement snaps to the closest projected free point (depth breaks ties), otherwise intersects the active construction plane. Escape cancels without mutating the scene. Points paint far-to-near. Spatial geometry still overlays plotted surfaces; surface occlusion, vector preview arrowhead, physical mobile verification, final glyphs and the object panel remain outstanding.
