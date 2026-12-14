# Spatial geometry design

## Current maintenance contracts (Round 1218)

- The frozen 53-tool spatial palette is distinct from persisted spatial types, including legacy representations. Keep legacy readers and stable object IDs; do not add tools merely to expose internal types.
- The geometry model owns relation arity and dispatch; the solid registry owns solid arity and rigid-drag eligibility. Consumers should use these definitions instead of maintaining parallel type lists.
- New objects require applicable lifecycle coverage (dependency closure, locking, appearance, serialization and programmable input), plus independent mathematical invariants. Undefined geometry retains its semantic type and can recover when parents change.
- Keep equivalent 2D/3D controls consistent while respecting dimensional differences. Test actual toolbar scale and compact property layouts; update obsolete assertions without weakening current design contracts.
- Regenerate content-derived asset URLs and the release manifest using the existing asset-versioning utility; verify them with the release gate. Distinguish model tests, browser execution, mobile emulation and physical-device verification. Firefox/WebKit and physical-device acceptance are not established by Chromium results.

## Historical implementation notes

The following entries describe their original checkpoints, not current feature limitations.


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

### Programmable spatial coordinates (Round 693)

The shared Algebra field accepts `t = Slider(-2, 2, 0.1, 1)` and `P = (t, 1/t, sin(t))` in the spatial workspace. A free point stores `xyz`; a slider-dependent point instead stores exactly three `xyzExpr` strings. A point cannot store both. The existing restricted scalar grammar validates the full expression and declared parameter names before committing; runtime domain/range errors resolve to undefined, without changing the stored definition or object identity. Downstream geometry follows the existing spatial dependency graph. Constant tuples remain ordinary draggable points. Properties edits can switch between free and driven points without replacing IDs; driven coordinates are read-only and cannot be overwritten by dragging.

The scalar collection is document-wide. Spatial resolution, relation candidates, staged frame rendering and export receive scalar values; spatial caches and frame validity account for the scalar snapshot when formulas exist. Slider rename rewrites spatial formula tokens. Deleting a slider with spatial dependents is blocked until those constructions are removed (no implicit detachment or cascading deletion). Existing 2D formula validation and arithmetic semantics remain unchanged; an invalid 2D dependent can still prevent a shared slider update. Sliders are manipulated through the existing object list and Properties in 3D, not by a new construction-plane widget. Measurement-driven scalar arithmetic, formula-aware transformations, clipboard extensions and performance/visual release gates remain future work.

### Derived programmable spatial constructions (Round 694)

The spatial adapter dispatches `Intersect`, `Foot`, `Parallel`, `Normal`, `TangentPlane` and `Circumsphere` through the existing relation role/arity contracts. Supported intersections: line-line, line-plane, plane-plane, line-sphere, line-circle, plane-sphere, sphere-sphere and circle-circle. Linear roles include rays, segments and arrows where the model permits them. Heterogeneous intersection operands normalize to the kernel's expected ordering; same-role operands preserve input order. `Foot` projects onto a supporting line or plane, without finite-domain clamping. `Normal` is point-plane only.

Point intersections of line-sphere, line-circle and circle-circle require literal `branch=0` or `branch=1`; single-result constructors accept no options. The 2D branch convention is unchanged. Branch numbering follows the existing spatial resolver, not screen order; line-based branches are selected on the supporting line before finite-domain filtering. A temporarily absent branch is retained as an undefined semantic point. A tangent sphere section remains an undefined circle-valued construction, rather than changing its mathematical role to a point. Tangent point branches follow the existing kernel rules, including the distinction between tangency and a unique transverse intersection.

The adapter checks persisted operand types rather than currently resolved shapes, so valid definitions may reference undefined parents. Existing relation types and references are persisted unchanged; no schema additions or new geometric calculations. Properties formats supported toolbar and programmable relations from their persistent IDs and permits same-type definition edits, including branch changes, subject to graph validation. Input assistance advertises only implemented constructors. Other derived constructors, transformations, measurements and general vector algebra remain separate work.

Regression intent: preserve the historical 2D near-tangent branch and finite endpoint contracts (Rounds 78, 83 and 84), plus the spatial branch-before-clipping and role stability contracts (Rounds 592 and 644). Added coverage for typed dispatch, operand ordering, branch editing, dynamic recovery, tangent sections, undefined parents, finite domains, near secants/near misses at three scales, toolbar relation interoperability and atomic rejection. Existing extreme-scale, visual, export and cross-browser release debt remains open.

### Programmable transformation amounts (Round 696)
Rotation (radians) and dilation accept scalar slider expressions via `amount=`. A parameterized object stores exactly one of `transformParameter` or `transformParameterExpr`; resolution evaluates the latter against the shared slider snapshot, propagating undefined results without changing identities. Expression editing, slider renaming/deletion protection and frame cache invalidation include these formulas. Measurement objects resolve from the resulting geometry; measurement-driven arithmetic remains deferred.

### Programmable input checkpoint (Round 699)

Rounds 695–698 extend the spatial adapter to transformations, measurements, slider-dependent transformation amounts, dependency-closure clipboard copy/paste/duplicate, and full-row expression Properties. Rotation amounts are radians. Clipboard copies stay in place, remap geometric IDs, discard copied names, and bind scalar parameters by name in the destination; missing parameters reject the paste. General vector algebra, measurement-driven scalar arithmetic, new plotting syntax and spatial cut are deferred. A shared slider can still be blocked by an invalid 2D dependent.

Round 699 corrected inconsistent browser module URLs and refreshed the version tokens of changed modules and their importing modules, including the entry point. The historical canonical-module-identity test initially failed; after correction the complete Node suite passed 1173/1173 (262 modules, no skips), syntax checks passed 53 JavaScript modules and 409 Python files, verification self-tests passed 29/29, and the deterministic kernel runner passed 31000 cases with seed 1511506142 and 1000 trials per family. Four actual isolated Chromium workflows (Rounds 692, 693, 694, 698) passed. These are local development checks, not a certified release. The original two-archive Round 690 reconstruction was not independently compared with the supplied complete mathillustrator(5).zip baseline. Full release gate, cross-browser/physical-mobile checks, full spatial clipboard browser workflows, saved-project UI roundtrip, comprehensive export, extreme-scale/curved-section testing, translucent compositing and performance/stress verification remain outstanding. No glyph changes are authorized.
