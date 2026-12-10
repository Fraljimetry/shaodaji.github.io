# Cumulative Bug Register & Future Debugging Route

**Authoritative living document.** Update **this same file** on every subsequent audit or repair round. Do not create a competing master register. The detailed historical evidence and runnable regressions stay in the linked round-specific files.

**Baseline provenance:** authoritative user-uploaded Round 76 `mathillustrator(9).zip`, with sequential Round 77–84 overlays, followed by Round 85 changes. Historical R72/R75 findings are derived from the included audit documents, and are marked closed according to subsequent test-report closure records, not independently re-proven in Round 85. **A passing local test is not a guarantee of hosted-site behavior.**

**Statuses:** CLOSED = a recorded fix and follow-up regression; OPEN = reproduced in a pending expected-correctness test; INVESTIGATE = risk not yet established as a bug. Do not conflate the latter two. Normal regression tests use `*.test.mjs`; pending tests are intentionally excluded from the green test glob.

## Master confirmed-defect register

| Bug ID | Priority | Status / round | Reproduction or symptom (abridged) | Detailed evidence |
|---|---|---|---|---|
| R72-01 | P1 | CLOSED / R74 | Fit / visibility | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-02 | P2 | CLOSED / R74 | Constrained point on ray | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-03 | P2 | CLOSED / R74 | Triangle centers / conditioning | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-04 | P1 | CLOSED / R74 | General point–line incidence | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-05 | P2 | CLOSED / R74 | Two straight-line intersection commands | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-06 | P1 | CLOSED / R74 | False line–circle crossing | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-07 | P1 | CLOSED / R74 | False circle–circle crossing | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-08 | P1 | CLOSED / R74 | Persistent general-intersection branch | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-09 | P2 | CLOSED / R74 | Many crossings / silent truncation | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-10 | P2 | CLOSED / R74 | Hierarchy / measurements | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-11 | P1 | CLOSED / R74 | Deep constructions / stack and responsiveness | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-12 | P2 | CLOSED / R74 | Fit failure guidance | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R75-01 | P1 | CLOSED / R76 | Two distinct points (0,0) and (1e-8,0) have no unique common intersection. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-02 | P2 | CLOSED / R76 | Point (0.0010001,0) lies outside circle radius .001 and admits two different tangents. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-03 | P2 | CLOSED / R76 | A point (1,0) on the unit circle has one tangent line through the point. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-04 | P2 | CLOSED / R76 | A non-self-intersecting square of side 1e-7 has area 1e-14. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-05 | P2 | CLOSED / R76 | Two perpendicular length-1e-7 polyline segments centered at the origin cross once. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-06 | P1 | CLOSED / R76 | Polyline with points (0,0), (100,0), (100,100), dilated ×3 about the origin, reaches (300,300); Fit bounds must include that image. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-07 | P2 | CLOSED / R76 | A point constrained to the ray of a Fixed angle may need to travel to distance 100. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-08 | P1 | CLOSED / R76 | A cubic Bézier whose y-coordinate is (t−0.5002)(t−0.5004)(t−0.8) has three crossings with y=0 on t in [0,1]. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-09 | P2 | CLOSED / R76 | A horizontal polyline y=.5 intersecting the exact unit circle has roots x=±√.75; each root must satisfy x²+y²=1. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-10 | P1 | CLOSED / R76 | A 1,500-level chain of identity dilations of a polyline must return its unchanged finite vertices. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R77-01 | P2 | CLOSED / R78 | Unit circle, infinite horizontal line at y=1-1e-12: two roots at approximately x=±1.4142e-6, but intersectLineCircle returns tangent:true. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-02 | P2 | CLOSED / R78 | Two unit circles with center distance 2-1e-12: returns duplicated [~1,0] and tangent:true, omitting roots with nonzero ±y. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-03 | P2 | CLOSED / R78 | Externally tangent unit circles at centers (0,0) and (2,0): minus and plus both [1,0] despite comment that tangency has a unique minus root. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-04 | P2 | CLOSED / R78 | Same-radius circles at (0,0) and (1e-11,0), both radius 1: resolver returns no intersections because the centers are treated as coincident. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-05 | P2 | CLOSED / R79 | Valid circle with center (0,0) and radial point (1e-10,0): circleGeometry returns null. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-06 | P2 | CLOSED / R79 | Three noncollinear points (0,0), (1e-9,0), (0,1e-9): circumcircle returns null. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-08 | P2 | CLOSED / R80 | checkNewGeometry('hyperbola', [[0,0],[0,0],[1,0]]) and third point equal a focus both return normally, though hyperbolaPoints produces no drawable curve. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-09 | P2 | CLOSED / R79 | Near-collinear (0,0),(.1,0),(.2,1e-10) is rejected by circumcircle, but circleArcPoints(...,8) renders 9 points with enormous center/radius. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R81-01 | P1 | CLOSED / R82 | Circle inversion | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-02 | P1 | CLOSED / R82 | Circle inversion | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-03 | P1 | CLOSED / R82 | Parabola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-04 | P1 | CLOSED / R82 | Hyperbola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-05 | P2 | CLOSED / R82 | Hyperbola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-06 | P2 | CLOSED / R82 | Constrained points | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-07 | P2 | CLOSED / R82 | Constrained points | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-08 | P1 | CLOSED / R82 | General intersections | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-09 | P1 | CLOSED / R82 | General intersections | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-10 | P1 | CLOSED / R82 | 3D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-11 | P1 | CLOSED / R82 | 3D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-12 | P3 | CLOSED / R82 | Complex arithmetic | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-13 | P2 | CLOSED / R82 | 2D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-14 | P1 | CLOSED / R82 | Ellipse construction | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-15 | P1 | CLOSED / R82 | Legacy ellipse compatibility | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-16 | P2 | CLOSED / R82 | Reflection | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R83-01 | P1 | CLOSED / R83 | Point (0.5,5e-11) intersecting segment from (0,0) to (1,0) returns a false root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R83-02 | P1 | CLOSED / R83 | Point (1+5e-9,0) beyond segment endpoint returns a false root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R83-03 | P2 | CLOSED / R83 | Point (5e-12,0) exactly on a 1e-11 spline segment returns no root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R84-01 | P1 | CLOSED / R84 | polylineCrossings([[0,0],[1,0]], [[1+5e-10,-1],[1+5e-10,1]]) incorrectly reports an intersection beyond the endpoint | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R84-02 | P1 | CLOSED / R84 | circlePolylineCrossings({center:[0,0],radius:1}, [[0,0],[1-5e-13,0]]) incorrectly reports an on-segment circle root | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R84-03 | P1 | CLOSED / R84 | Two analytic lines with a crossing at x=1+5e-9, outside a unit segment, still return a root | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R85-01 | P1 | CLOSED / R85 | r50SourceShape for rectangle with opposite corners [0,0] and [1e-10,2e-10] returns [] instead of five closed path vertices | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R85-02 | P1 | CLOSED / R85 | generalCrossings on two derived midpoint singletons at [0,0] and [5e-18,0] returns a false intersection | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R85-03 | P2 | CLOSED / R85 | Circle radius 1e-12 against segment at y=1.000005e-12 returns a spurious tangent at [0,1.000005e-12] | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R86-01 | P2 | CLOSED / R87 | Zero-radius regular polygon emits a closed path consisting only of repeated vertices | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |
| R86-02 | P2 | CLOSED / R87 | Three collinear rectangle anchors emit a zero-area closed path | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |
| R86-03 | P2 | CLOSED / R87 | Three collinear parallelogram anchors emit a zero-area closed path | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |

## Verified status snapshot — Round 87

- **All three R86 shape defects CLOSED:** shared, scale-equivariant numerical predicates in `src/numeric_geometry.mjs`; consistent `src/model.mjs` and `src/geometry_round50.mjs` construction resolution; promoted permanent tests in `tests/round87_degenerate_shapes.test.mjs`. Regular-polygon creation now accepts distinct microscopic anchors. The old pending suite is a compatibility no-op, not a hidden failing oracle.
- **Verification catalog:** 9/28 operations with property probes, 10,800 seeded cases across 9 families, six scales; unverified operations remain 19. Full Node 479/479 and four Chromium suites PASS.

## Historical status snapshot — Round 85

- **Three R85 defects closed:** R85-01, R85-02, R85-03. Source `src/geometry_round50.mjs`; `round85_precision_repairs.test.mjs` (3 PASS).
- **Three new R86 defects open:** R86-01/02/03. `round86_degenerate_shapes.pending.mjs` (3 intentional FAIL).
- All earlier tracked defects (R72, R75, R77, R81, R83, R84) have closure recorded in their respective release documents. This does *not* mean all MathIllustrator features have been audited exhaustively.
- Round 81's original R81-04 hyperbola oracle was invalid because the chosen point was degenerate; the reproduction was corrected before closing it. Preserve that correction rather than reinstating the faulty test.
- Chromium historical scripts `browser_round26_closure_circle.py`, `browser_round27_ui_snap_circles.py`, and `browser_round50_geometry.py` have old baseline-failing assertions. Differentiate them from new regressions before altering code or glyphs.

## Next debugging route — ranked and section-focused

1. **R86 / Geometry Polygons & Quadrilaterals (P2, CLOSED / R87):** reject zero-radius regular polygons and collinear 3-anchor rectangles/parallelograms at new construction; preserve historical v1 import behavior for existing degenerate objects. Check normal, microscopic, translated, and dynamically degenerating examples. Avoid changes to glyphs. Promote all three pending oracles to green tests only after fixes.
2. **Dynamic intersection branch identity (high risk, INVESTIGATE):** animate anchor movement through tangency, circle-center orientation flips, and roots appearing/disappearing for sampled splines and Béziers. Validate point-identity continuity and undo/save/reload.
3. **Dependency graph and transformations (high risk, INVESTIGATE):** deep mixed line/curve chains, deleting upstream refs, singular inverse images, derived point role, constrained-point snapping, serialization and undo/redo consistency.
4. **Plotting 2D/3D (high risk, INVESTIGATE):** implicit surfaces at high resolution, field and domain-color mode switches, z-range, multi-surface occlusion, high-frequency curves, aspect-ratio memory budgets and responsive dragging.
5. **Diagrams, export and persistence (medium risk, INVESTIGATE):** TikZ-cd arrow semantics under double/wavy styles, label/harpoon/hook direction, Unicode/LaTeX round trips, selection/drag overlays, cross-language settings, JSON project migration, SVG/TikZ fidelity.
6. **UX/real browsers (medium risk, INVESTIGATE):** actual mouse and touch construction of all palette items, all 44 geometry workflows across edit/undo/export; Safari/Firefox, large scenes, accessibility, mobile and published site. Check known historical Chromium scripts against baseline before classifying failures.

## Required process for every subsequent round

1. Rebuild from the latest authoritative ZIP + overlays. Never assume an earlier output is the new base if the user provides newer source.
2. Choose one focused section. Start with OPEN defects; reproduce before editing and preserve the failing oracle.
3. Repair with exact mathematical predicates, scale-aware tolerances, and safe invalid/degenerate behavior. Avoid mixing world-space numerical checks with pixel hit testing.
4. Promote corrected pending tests into permanent `*.test.mjs` tests, retaining case IDs. Include boundary, symmetry, dynamic-update, import and export cases where relevant.
5. Run full `node --test tests/*.test.mjs`, syntax checks, real isolated Chromium startup and relevant interaction suites. Report exclusions and baseline-old failures.
6. Append new confirmed bugs to **this register**, with ID, priority, concise reproducer, status, exact test path, and follow-up round. Keep separate detailed audit reports and update `TEST_REPORT_CURRENT.md` plus `USER_REQUIREMENTS.md`.
7. Deliver a website-root, changed/new-files-only ZIP overlay; no Git commit. Do not alter protected glyphs without explicit user permission.

**Never silently close a bug because the pending test is deleted, or turn a conjecture into a confirmed defect without an executable reproduction.**

## Round 86 — systematic verification foundation (no bug status changes)

The debugging strategy is now **invariant-driven**, not a repeating quota of newly found bugs. See [VERIFICATION_FRAMEWORK.md](VERIFICATION_FRAMEWORK.md) and `tests/verification/coverage_catalog.json`. Seven seeded mathematical property families (8,400 cases over six scales) now pass; scoped property coverage is **7/28** operations. The three degenerate polygon cases R86-01/02/03 stay **OPEN** and their `*.pending.mjs` reproducers are untouched. Property coverage is not equivalent to complete software coverage, and earlier historical closure statements remain unchanged. Next priority is numerical degeneracy contracts and independent intersection oracles, then dependent and browser workflows.

## Round 88 — verification-only checkpoint

No new confirmed defects and no bug status changes. `line.intersections` and `circle.intersections` gained deterministic seeded incidence/symmetry properties; **11/28 operations** now meet the current property coverage criterion. Prioritized open investigation: analytic tangency transitions, ray/segment domains, intersection branch continuity. Keep the distinction between property coverage and full defect clearance.

## Round 89 — numerical domain regression and verification

- **R89-01 — CLOSED (P1):** Fixed absolute `1e-9` line-parameter boundary padding used in both `intersectStraightLines` and `intersectLineCircle`. It could return false intersections beyond segment/ray endpoints for microscopic shapes. Reproducer: six-scale, deterministically seeded `line.domain_boundary` and `circle.domain_boundary` invariants in `tests/verification/kernel_properties.mjs`. Shared correction: `inStraightDomain` in `src/model.mjs`. Regression included in the regular framework test.
- Covered `dependency.branch-identity` for sampled exactly representable tangent transitions. No other defect claimed or closed. Continue prioritized next with independent near-tangent oracle, recomputation and deleted-source handling; do not count previously sampled families as exhaustive.

### Round 90 verification update

No new defect confirmed. Dependency recomputation and cycle/cascade deletion now have seeded regression properties. Remaining priorities: dependent non-point curves, ownership of polygon edges, complex branch changes, and browser undo/redo. The register of existing defects is unchanged.

### Round 91 — integration verification checkpoint

No new confirmed bugs and no existing status changes. JSON roundtrip has 1,200 seeded mathematical state checks; actual Chromium import → undo → redo → save passes. Continue reviewing rejected mutations, redo invalidation, history size eviction, older scene formats, SVG/TikZ interchanges and multi-tab conflicts. The history operation remains unverified in the property catalog; do not count simple UI smoke as exhaustive history validation.

## Round 92 verification update

No new confirmed defects. Chromium history tests cover multi-step traversal, redo invalidation and rejected-import preservation; history eviction, concurrent tabs, drag cancellation and autosave remain *unverified risks*, not registered bugs. Continue to prioritize evidence-backed failures over arbitrary discovery quotas.

## Round 93 verification update

No new confirmed defects or status changes. Real Chromium pointer interaction now verifies selection, canceled and committed point dragging, undo/redo, empty-canvas deselection and locked-point immobility. Follow-up coverage: pointercancel, touch gestures, multi-select, marquee and overlapping shapes. Do not count these browser workflows as a new seeded property operation.

## Round 94 verification update

No new confirmed defects, and no statuses changed. Real Chromium confirms pointercancel and lostpointercapture fully roll back pending point edits, and Shift selection toggles two distinct point objects. Touchscreen pinch gestures, real multi-pointer hardware ordering and overlapping-geometry marquee behavior remain **unverified risks**, not confirmed bugs. Property coverage stays **16/28**.

## Round 95 verification update

No new confirmed defects; status unchanged. Real Chromium validates mouse marquee window/crossing and emulated multitouch contact suppression, cancellation, and single-touch point creation. Hardware pinch and platform-specific touch remain unverified. A transient missing marker in one prior Round 94 test was not reproducible on rerun and is not registered as a bug. Property coverage stays **16/28**.

## Round 96 — conic property verification

- **R96-01 — CLOSED (P1):** Microscopic valid parabolas lost sampled path points because `parabolaPoints` imposed a fixed 3-world-unit sampling span, producing huge unstable parabola heights. Evidence: `conic.parabola_focus_directrix` property seed `0x5a17c0de`, case 0, scale `1e-9`, returned 13 points instead of the requested 25. Repair: proportional span below focal separation 0.6; retain the original span at ordinary world scales. The property now passes all 1,200 cases.
- No other new confirmed defects. **19/28** catalog operations covered; nine explicitly unverified. Prior open statuses unaffected. Continue to validate numerical/domain contracts, spline and Bezier, plotting and integration performance.

## Round 97 verification update

No new confirmed defects or status changes. Added 2,400 deterministic cases for open/closed spline interpolation and cubic Bézier weighted evaluation. Coverage 21/28 operations; 30,000 cases PASS. High-density spline and invalid-point paths remain unverified risk areas, not discovered bugs. Continue to the seven unverified catalog operations, prioritizing numeric domain/finite and tolerance-policy verification.

## Round 98 verification update

No new confirmed defects. Closed/open defect statuses unchanged. Verified finite-coordinate rejection and scale-consistent proper intersection boundaries with 2,400 additional deterministic property cases. Coverage now 23/28 operations and 32,400/32,400 passing sampled cases. Debug route: point incidence → 2D/3D plotting → seeded browser interaction → performance. Continue maintaining this cumulative register.

## Round 99 verification update

No new confirmed defects or defect-status changes. Point-on-segment/circle incidence and isolated-point crossing behavior verified with 1,200 seeded cases spanning six scales. Framework: 24/28 operations, 33,600 passing sampled cases. Next route: 2D plotting → 3D plotting → browser-state model → performance, with regression preservation at each step.

## Round 100 verification update

No new confirmed defects. 2D plotting's scoped analytic expression, parametric/implicit evaluation, vector fields, and smooth explicit line sampling now have seeded, scale-aware oracle coverage (25/28 catalogued operations). Further testing should target discontinuities, contour topology, domain color raster, extreme zoom, and interactive workflows; these are investigation targets, not confirmed bugs. Next: 3D mathematical properties → seeded browser model → performance budgets.

## Round 101 verification update

No newly confirmed defects. Added 3D parsing and planar mesh numerical oracles (26/28 catalogued operations covered). Next: browser-interaction seeded state transitions and explicit performance budgets. Unverified 3D mesh topology, camera/lighting, heavy-scene memory, and physical touch remain risk areas, not confirmed bugs.

## Round 102 update

Round 102: Added seeded Chromium interaction verification. No new defect asserted; continue next with scoped performance budgets, then independent root-cause risk review. Test coverage does not imply bug-free behavior.

## Round 103 — verification framework closure / future route

No new confirmed defects. Initial operation inventory is 28/28 covered; **do not confuse sampled coverage with absence of bugs**. Priority next: (1) tighten environment-specific latency thresholds; (2) 3D interactive rendering and long-run memory retention; (3) mobile pointer and browser compatibility; (4) independent high-precision oracles at singularities; (5) export stress, persistence and dependency chains. Reopen this register only for reproduced defects with permanent tests.

## Round 104 — bounded-state reliability verification

No new **confirmed** defects (do not create a speculative bug ID). New durable regression probes: `tests/verification/benchmark_cache_stability.mjs` and `tests/browser_round104_churn.py`. Both pass; the 3D cache did **not** reach its eviction limit, so eviction correctness remains an **INVESTIGATE** item, not a closed test category. Also investigate long-lived 3D interactive renderer allocations and browser memory under repeated 3D import/orbit/export. Next focused reliability round: force LRU eviction with varied high-detail 3D meshes and verify deterministic recomputation and bounded heap after eviction.

## Round 105 — forced LRU eviction verification

No newly confirmed defect. The prior *untested eviction behavior* risk now has a passing isolated regression: oldest-entry eviction, LRU promotion on hit, bounded cache size, and deterministic recomputation under a 1 MiB test-only cache limit, using an otherwise unmodified production cache implementation. Remaining reliability route: sustained real 192 MiB cache churn, actual 3D orbit and UI lifecycle memory, repeated export/scene editing, and platform/browser performance. No defect IDs assigned without reproduction.

## Round 106 — 3D browser lifecycle

No new confirmed defect. New reusable browser regression `tests/browser_round106_3d_lifecycle.py` verifies repeated 3D detail edits, real mouse orbits, 2D/3D mode cancellation, polygon restoration, unaffected 2D state, post-GC JS heap and DOM size. Eight cycles pass with zero page errors. Further route: longer-duration sustained 3D editing, export within the lifecycle loop, representative device/GPU frame pacing, and multi-browser coverage; no speculative defect IDs. Initial framework coverage remains 28/28.

## Round 107 — 3D image/project export verification

No new confirmed defects. A retained real-Chromium test checks three successive edited 3D scenes and all nine SVG/PNG/JSON downloads. Next routes: (1) pixel-level image fidelity and alpha-channel semantics; (2) interruption/cancellation under asynchronous raster encoding; (3) same-second filename collisions; (4) Firefox/Safari/hosted environments. These are *unverified risks*, not confirmed bugs.

## Round 108 — finite release exit plan

No new confirmed defect. Chromium checks pass for opaque/transparent 3D PNG alpha, SVG face fidelity, and disabling transparent JPEG. Stop arbitrary next-round bug discovery. Close only release gates G4 (interrupted export), G5 (open confirmed P0/P1 triage), G7 (hosted deployment smoke), as tracked in `RELEASE_EXIT_GATE.md`; then enter regression-driven maintenance.

## Rounds 109–111 — finite campaign closure

All **58** entries in the master confirmed-defect table currently have CLOSED status, with no registered OPEN P0/P1/P2 issue. Round 109 added actual Chromium sabotage of deferred image encoding: closing the export dialog before `canvas.toBlob` completion prevents any stale download; subsequent fresh PNG download succeeds. Round 110 cross-checked the bug register and compatibility regressions; Round 111 closed the *local* verification campaign. **Hosted deployment remains unverified**, as documented in `RELEASE_EXIT_GATE.md`. Future debugging is driven by reproducible regressions or requested features rather than creating arbitrary defects to populate each round.

## Round 112 — verification infrastructure (no new production defects asserted)

The release runner now enforces actual executed evidence for browser/performance catalog items. Numerical adversarial tests and explicit PASS/FAIL/INCOMPLETE states prevent false complete-coverage assertions. Production bug statuses remain unchanged; infrastructure gaps are documented in `VERIFICATION_ENGINE_USER_GUIDE.md` and not mislabeled as mathematical defects.

## Round 700–702 — Programmable input contract follow-up

- Repaired shared Slider grammar: whitespace before the opening parenthesis and multiline arguments now work in both dimensions. No new constructor semantics.
- Reserved existing spatial IDs even when a named legacy object displays a different identifier. Failed ambiguous assignments leave the document unchanged.
- Suppressed editable construction expressions when a legacy reference has neither a usable identifier name nor a usable ID. Renaming the reference restores expression editing without changing its identity.
- Historical critique: R72-08 and R75-10 emphasize persistent references and stable dependency resolution. Spatial documents additionally contain legacy IDs and typed intersection outputs, so display names alone are not sufficient for a reversible definition. Do not infer spatial branch choices from planar conventions.
- Limitation: unsupported legacy reference names still require renaming; no quoted-reference grammar has been introduced. Browser interaction and broader lifecycle checks remain outstanding. Regression: `tests/round702_spatial_input_contract.test.mjs`.

### Round 703–705 — scalar transaction and domain audit

- CLOSED: planar scalar recalculation formerly wrote earlier numeric caches before discovering a later singularity or invalid measurement. Stage writes and check coordinate/measurement bounds before committing. Regression: `tests/round705_scalar_atomicity.test.mjs`.
- CLOSED: nested nonfinite function results could be masked by outer functions, e.g. `sign(log(0))`. Reject at the function boundary; syntax-only validation remains separate.
- Historical critique: R72 false intersections and R75 scale-sensitive incidence require never displaying a fabricated finite result. Spatial formula resolution already supports null and recovery; planar numeric caches do not. Do not bypass planar validation or show stale positions to unblock spatial sliders. The shared slider crossing a planar singularity remains OPEN; a planar undefined-state representation and renderer/serialization audit are required.
- Transaction scope: recalculation protects dependent caches, not caller-owned slider values. Existing callers remain responsible for rolling back the proposed slider value. Staging adds O(number of formula-bearing planar objects) temporary storage; performance has not been benchmarked.

### R706–708 spatial clipboard and persistence
- Historical critique: planar clipboard (R293–294) preserves dependency closure and avoids translating driven expressions. Spatial absolute formulas and typed constraints make universal translation even less appropriate. Retain in-place copies.
- Destination-name scalar binding is intentional but previously silent. Successful spatial paste now reports the actual destination slider names; missing names still reject atomically. This is not semantic equivalence of independently defined sliders.
- Permanent Chromium workflow `browser_round706_spatial_clipboard.py` covers keyboard copy/paste, undo/redo, cross-project missing/same-name parameters, undefined JSON save/reopen and recovery. Targeted Node clipboard/schema/module tests pass 8/8. Full regression and other browser engines remain outstanding.

### Round 709–711 — project replacement transaction audit
- Fixed conflict-load retaining an old slider playback session (including its undo baseline) across document replacement. Validate incoming document first, discard old playback without committing, cancel gestures, clear selection and history. Replacement/undo also clear spatial plot and geometry selections rather than accidentally binding reused IDs.
- Historical 2D lesson: restore document and deletion history together, invalidate stale controls on logical document replacement. Spatial camera/gesture and selection state need additional cleanup; do not change geometric identity or glyphs.
- Permanent `browser_round711_project_switch.py` verifies same-name spatial slider conflict replacement, no subsequent animation, empty history and unchanged storage. Uses isolated storage double, not a real multi-tab concurrency proof. Existing R693 slider and R706 clipboard Chromium workflows passed; targeted history/module tests 7/7. Full regression and physical devices not verified in this batch.

### R712–714 — spatial relation stability
- Reproduced false near-parallel skew intersection at parameters around 1e8, and inaccurate/undefined near-straight angle bisectors. Added operation-local scalar triple product coplanarity bound (including cross-product cancellation), independent of the candidate distance; use equivalent cross-product bisector for obtuse angles. Exact straight opposition remains undefined.
- Historical R72/R75/R86 lesson: do not replace mathematical incidence with scene-scale tolerance; in 3D skew lines introduce a coplanarity condition absent in 2D. Near-antipodal directions remain intrinsically ill-conditioned; no claim of exact arithmetic or global continuity.
- Permanent round714 tests reproduce both defects and cover scale variation, exact degeneracy, coplanar controls and reversed bisector arguments. Related regression 27/27, additional incidence/cache/relations 10/10 (overlapping suites); full regression and browser verification outstanding. No glyph changes.

### R715–717 — curved section exact-case classification
- Reproduced a nearly axial cap cut (normal tilt 1e-11) incorrectly reported as a full exact circle instead of a clipped half disk, and a noncentral cone cut incorrectly reported as an exact triangle containing the off-plane apex. Replace fixed angular/offset shortcut tolerances with operation-local dot-product cancellation bounds; retain existing approximate general section algorithm and true exact cases.
- Historical R81/R84 lesson: numerical incidence and UI tolerance must remain separate. Unlike planar curves, a tiny plane rotation at a finite solid cap can change section area by order one. General section sampling remains approximate; no global error bound or benchmark is claimed.
- Permanent regression round717 covers cylinder/cone, signed perturbations, scales 1e-5 through 1e5, plane residuals and exact controls. Related section/intersection/transform/module regression 22/22 passed. No glyph changes.

### R718–720 — spatial touch lifecycle
- Reproduced ghost point creation after a single touch moved 40 px away and returned before release. Spatial point mode bypassed the deferred construction tap policy and checked only final displacement. Include point mode in deferred taps and finish its short-lived construction gesture during the accepted pointerup. Mouse drag and spatial selection behavior unchanged.
- Historical R474/R404 lesson: cancellation and movement thresholds apply over the entire gesture, not only endpoints. Unlike planar point creation, spatial point placement must still resolve the camera/construction plane and reject invalid offsets. Existing spatial pinch and history cancellation retained.
- Permanent browser_round720_point_touch reproduces the failure before repair and passes afterward. Chromium touch-history, solid-face picking, mobile control layout (390x844, 320x640, 844x390, EN/ZH), and R433 label/export workflows passed; Node depth/picking/module tests 11/11. Physical devices, other browser engines, full regression and general translucent compositing remain unverified. No glyph changes.

### R721–723 — spatial cache profiling
- Spatial cache previously invalidated all resolved geometry for every scalar change even when the changed scalar was unused. Keep the single committed snapshot and content comparison, but key scalar values by actual formula dependencies. Recompute dependency names when geometry or parameter namespace changes (including potential constant shadowing). No identity-based shortcuts or unbounded cache.
- Historical R434/R447: bounded caches, content invalidation and cold/changed workloads matter. Spatial scalar expressions additionally drive derived geometry and transformations; the complete resolver still runs when a referenced scalar changes. Appearance edits still invalidate geometry. Benchmark `tests/verification/benchmark_round723_spatial_cache.mjs` compares R720 policy and current policy using the same resolver; 200 points, 300 calls, two warmups and seven measured samples per workload. Node only, not browser frame timing or heap evidence.
- Permanent cache regression covers unrelated changes, relevant changes, namespace/constant shadowing, missing/recovered parameters and in-place formula edits. Cache/module tests 6/6 and syntax 53/53 passed. Full regression, large-scene and long-duration browser performance remain outstanding. Glyphs unchanged.

### R724–726 — export playback boundary
- Reproduced moving spatial slider after export dialog opens. Playback modifies geometry without committing a revision every frame; export freshness alone cannot freeze it. Stop shared playback at dialog opening, consistent with camera auto-orbit, commit the existing single playback history boundary and refresh controls. Playback stays paused until explicitly restarted.
- Historical R109/R459: reject interrupted asynchronous raster output and release backing stores. Spatial export additionally depends on camera projection and slider-driven geometry. No glyph or raster algorithm changes.
- Permanent browser_round726_export_playback failed before repair and passed afterward, including PNG download and undo/redo. Related export/module tests 8/8; Chromium R109 cancellation and R459 repeated export passed (18 exports, identical hashes per configuration, zero retained canvas pixels). R106 extended to 16 cycles, 32 dimension switches, 0.32 MiB post-GC JS heap growth, zero page errors. Bounded headless tests, not physical device or sustained memory guarantees. Full release gate outstanding.

### R727–729 — consolidation verification checkpoint
- Historical R112 fail-closed gate policy retained: required workflows must execute, and a successful process without affirmative evidence cannot certify a browser check. Added eight current spatial browser workflows to local/release profiles, explicit success markers after assertions, and a gate inventory self-test. No application or glyph changes in this batch.
- Current cumulative evidence: Node 1185/1185 (zero skips/cancellations), mathematical property cases 310000/310000 (seed 1511506142, 10000 per family), JavaScript syntax 53/53, Python syntax 413/413, gate self-tests 30/30, eight spatial Chromium workflows passed. Cumulative diff check against supplied complete archive exit 0.
- Firefox and WebKit executables unavailable. Full local/release gate not completed; physical mobile, hosted deployment, multi-hour stress and broader numerical/compositing guarantees remain unverified. This is a development checkpoint, not release certification. Planar undefined-state support and semantic cross-project scalar equivalence remain limitations; do not expand functionality to claim parity.

### R730–732 — mathematical notation audit (partial coverage)
- Historical MI-014/Cut18 and R155/R250 distinguish math text, literal names, numeric input and export typography. Spatial measurement labels bypass the planar MathJax renderer. Scientific notation now uses multiplication and superscript exponents in generated measurement labels only; no changes to numeric input, saved values, authored identifiers or glyphs. This is a presentation improvement, not a numerical algorithm repair.
- Chromium round732 verifies a nonzero distance of 1e-7, a right angle displayed as 90 degrees, literal Greek/underscore names and matching SVG text. Actual screenshot inspected; initial crowded fixture exposed overlapping spatial labels, and the notation fixture was separated to isolate readability. Collision handling remains open. Literal underscore names remain literal; do not silently reinterpret identifiers as TeX. Unicode superscript font fallback across platforms is unverified. Broader math font, baseline and responsive audit remains open.
- Targeted measurement and canonical-module tests 8/8 passed; app syntax passed. Full regression and release gate not run in this batch.

### R735 — spatial Properties role stability
- Historical R250/R267 distinguish editable expression typography from rendered mathematical notation; existing full-row expression layout is retained and checked in Chromium. Spatial point Properties previously depended on a successful geometric resolution, causing XYZ and Show label to disappear and Size to become Width during a singularity. Use the model's point-type predicate instead; disabled coordinate fields show an em dash until recovery. No authored name reinterpretation or glyph change.
- New browser_round735_spatial_properties.py verifies defined/undefined/recovered point Properties through actual slider edits. Chromium screenshot inspected; scroll position can hide upper fields, not a proof of complete layout alignment. R534, R698 and R250 browser checks passed; targeted slider/module Node tests 6/6 passed. Mathematical label font and subscript policy, mobile typography and full regression remain open.

### R738 — spatial label viewport clearance
- Historical R433 label visibility and planar clearance contracts: spatial native SVG labels used a fixed right/up offset even when the text could fit only on the opposite side. Actual Chromium bounds reproduced a 567.6 px label ending at x=988.1 on an 825 px viewport.
- Measure with the existing native font via a reusable canvas context; choose the opposite side or clamp to viewport for visible anchors and labels that fit. Preserve literal names, depth occlusion and export placement. No MathJax reinterpretation, glyph change, or claim of collision-free placement.
- Browser edge regression failed with the old offset and passed with the fix; R732 and R653 browser tests and eight Node module/clearance tests passed. Screenshot inspected. Extremely wide labels, dense overlap, mobile, raster fidelity and performance of the new measurement path remain open.

### R741 — mixed mathematical and literal spatial labels
- R433 label/export preservation and the existing planar literal/LaTeX distinction guide the policy: single Latin or basic Greek letter names on spatial points and measurements use italic styling; generated S/V measurement symbols are italic, numbers and punctuation upright. Multi-character authored names, including underscores and mixed Chinese/English, remain literal; no name, parser, schema or glyph changes. This is a limited display convention, not a general mathematical typesetter.
- SVG text runs share a baseline; clearance uses matching per-run canvas font metrics. Chromium R741 checks single-letter styling, literal identity, generated S/V, common baseline, viewport smoke at 1440/390/320 px and exported measurement text/style. Screenshot inspected. R732/R738/R653 browser checks and 9 targeted Node tests passed. Modified JS/Python syntax passed. Full regression, native mobile, font fallback, raster comparison, dense labels and per-run performance remain unverified.

### R742–744 — raster typography verification
- Historical R108/R406 and R433: raster export must preserve visible labels, not merely dimensions and background. Added browser_round744_raster_typography.py to both gate profiles via the shared browser inventory. Compare actual exports with a single italic theta label enabled/disabled, checking ink differences inside the projected label bounds. Desktop PNG/JPEG/WebP and emulated 390/320 px PNG passed (127/127/127/127/126 pixels above threshold). Inspected 320 px screenshot. Existing spatial export matrix passed all eight theme/background/transparency combinations at 2x PNG plus SVG.
- No application or glyph change. This is evidence of label presence and placement, not pixel-perfect font fidelity, broad mathematical notation certification, physical device or cross-engine verification. Subscripts, fallback, dense overlap and performance remain open. Tutorial is next; do not advertise unsupported math label syntax.

### R745–750 — public tutorial accuracy and executable examples
- Historical R180/R183 preserve bilingual navigation, left-aligned reference tables and user-oriented language; the public guide now describes shared 2D/3D Algebra and supported spatial constructions. Four spatial exercises are extracted from the guide and run through the actual Chromium editor. Planar and spatial syntax have different argument roles and branch policies; examples must be tested in their own dimension rather than inferred from the other.
- R750 executed both existing planar multi-block sequences in order with the real Algebra dispatcher and document validation. The reference sequence previously started the length/dilation slider at zero and reused the name f for a function after assigning it to a construction. Use a positive slider range and initial value, distinct plot name, and explicit continuation/new-project instructions in both languages. New Node tests enforce matching bilingual sequences and validate each command. Targeted tutorial tests 17/17 passed. All four spatial browser exercises (27 commands) passed. Navigation and code-block containment passed at 320/390/1440 px in both languages with smooth scrolling disabled in the test for deterministic navigation; this does not test animation quality or physical devices. Verification self-tests 30/30 passed. Both tutorial browser scripts are registered in the gate inventory.
- The historical extended reference already declares itself superseded and is not linked from the public tutorial; retained as historical evidence, not promoted as current instructions. Inline reference-table snippets have not all been executed, and full cumulative/release verification remains outstanding. No application or glyph changes in R750.

### R751–753 — elongated cylinder sections and remaining correctness boundaries
- R81/R84/R717 distinguish incidence from sampling tolerances. An unclipped oblique cylinder ellipse with semiaxis ratio approximately 1000 had sampled area only 66.20% of its analytical area because uniform rays in the section plane cluster poorly. Uniform base-circle parameter sampling lifted onto the cutting plane now yields the regular inscribed ellipse polygon (256 vertices), with 0.01004% relative area deficit independent of aspect ratio in exact arithmetic. Retain approximate measurement labels and the cap-clipped/cone algorithms. Permanent R753 regression covers 24 cases (three scales, four aspect ratios, both normal signs) and analytic boundary residuals. No global error bound for other sections or floating-point degeneracy is claimed.
- Targeted Node group 28/28 passed; canonical module identity and 53 module syntax checks passed. Cache versions propagated through importer closure. Historical browser R651 failed on the second solid selection; the control with the new ellipse branch removed passed; two subsequent runs with the fix yielded one pass and one failure. Causality is not established. Do not certify browser section acceptance until investigated. Existing planar atomicity and slider tests pass but the shared-slider blocker remains; the planar cache contract cannot simply inherit spatial undefined states. Plot3D explicitly documents painter ordering artifacts for crossing translucent surfaces; opaque depth tests pass but no general compositing repair is attempted. No glyph changes.

### R754–756 — frame-synchronized section regression and dense spatial stress
- R441/R474 and the staged spatial renderer require interaction with a current frame. R651 intermittently failed on the first cone click (toast: Choose a visible eligible reference object); unsynchronized probe reproduced one failure in three runs. The fixture now waits for the actual current committed frame, with neither pending RAF nor scene rendering, before taking each outline coordinate and asserts that the first intended reference is selected. Five consecutive synchronized workflows passed. No picking policy, geometry algorithm or glyph changes. This evidence supports a fixture synchronization issue, but does not prove all rapid real-user interactions safe.
- R435/R436/R439 performance lesson: measure dense rendering and post-GC resource behavior, not only resolution caches. Current Chromium 144.0.7559.96 on Linux AMD EPYC 9V74, 1280x800 viewport: existing dense benchmark median control-change to installed SVG frame was 5.00/10.85/23.20 ms for 100/500/1000 named spatial points (two warmups and eight samples each). Not paint/FPS and not a before/after optimization comparison.
- Added R756 bounded dense stress (1000 points, 10 warmup and 120 measured camera updates, three batches of 40). Median 25.15/27.20/24.45 ms, p95 42.60/38.50/37.10 ms; 2014 SVG descendants per batch, geometry and retained object-list row unchanged, no page errors. Post-GC JS heap bytes 9440116/11901220/13720408/13763800; growth 4323684 bytes warrants longer investigation, not proof of leak or leak freedom. No memory threshold invented. 2D sustained redraw lessons transfer, but 3D includes asynchronous frame staging and depth/projection consistency.
- Section and sustained scripts now required by local/release gate with explicit success markers and inventory assertions. Verification self-tests 30/30; Python syntax 421/421. Full gate, cross-engine, multi-hour soak and physical device checks remain outstanding. No application logic modified.

### R760–762 — cumulative verification and typography frame synchronization
- Full standalone Node regression with four workers: 1194/1194, 269 modules, zero failures/skips/cancellations/todo, 33.12 s. Existing gate concurrency unchanged. Math property suite (seed 1511506142, 10000 per family): 310000 cases, zero failures, six scales 1e-9 through 1e6. JS 53/53 and Python 421/421 syntax; gate self-tests 30/30.
- R741 viewport test failed twice with zero-height SVG bounds; diagnostic at 320 px showed a detached measurement node (empty computed display, zero bounds), with 14 px bounds after settling. Apply R441/R756 frame synchronization lesson to actual typography: wait for current committed spatial frame after viewport changes and before export, then assert connected node and positive bounds. Three consecutive repaired test runs passed. No application renderer change; transient visual behavior is not certified by this fixture fix. R744 raster labels, R747 tutorial commands, R750 bilingual responsive navigation also passed in the same verification batch. Full executable gate, other browser engines and longer heap investigation remain open.

### R763–765 — current spatial browser gate evidence
- Executed all 17 current spatial/tutorial browser checks through the actual local gate runner. Initial results: 16 PASS, R732 INCOMPLETE despite exit zero and successful assertions because its final message lacked the required affirmative marker. Preserve R112 fail-closed policy; add PASS only after the existing R732 assertions, then rerun through the gate runner: PASS. All 17 now have affirmative evidence; not a complete local/release gate run.
- R756 repeated 120 dense camera updates: stable 2014 SVG descendants, no page errors, post-GC heap bytes 9439844/11962468/13720056/13763492. Similar retained growth (~4.12 MiB) to prior runs; longer soak and ownership investigation remain open. R441 frame synchronization and R435/R436 resource lessons retained; spatial projection creates additional transient frame state, so stable node counts alone do not establish leak freedom.
- Gate self-tests 30/30 and Python syntax 421/421 passed. No application or glyph changes. Historical browser checks outside the current 17, complete coverage-evidence gate, hosted smoke, Firefox/WebKit and physical devices remain outstanding; no release certification.

### R787–789 — campaign closure and verification inventory
- Fresh standalone Node run: 1194/1194, zero failures/skips/cancellations, 30.29 s (four workers); deterministic mathematical properties: 310000 cases, seed 1511506142, zero failures; JS syntax 53/53, Python syntax 421/421, verification self-tests 30/30. Baseline inventory passes. No application changes in this closure batch.
- Reconciled recorded gate-runner JSON evidence across R765–786 with the current local browser specification: all 68 names have PASS and returnCode 0. These are staged runs across test-fixture revisions, not a fresh single uninterrupted gate run or cryptographically bound same-snapshot evidence. Historical coverage catalog report verifies 28/28 scoped families only. Hosted release smoke not performed.
- Compared against supplied complete Round 699 candidate (SHA-256 4556507cbdde6903d2a3fbc61e2c3e223594245f4af6330f5aa623d9be3c1eda): ZIP CRC valid, 997 baseline files, 1017 current files excluding generated bytecode, 37 modified, 20 added, zero deleted. Independent original Round 690 + overlay equivalence not established. Temporary baseline-index scoped git diff --check returned zero. No release certification claimed.
- Retain explicit limitations: Firefox/WebKit and physical devices unavailable, dense spatial heap growth (~4.12 MiB), general translucent compositing, planar undefined dependents blocking shared slider updates, general curved-section error bounds, cross-platform font fallback, mathematical subscripts and dense label overlap. Historical fixture synchronization fixes do not prove rapid interaction safety. End the numbered campaign here; further repairs should be driven by concrete defects or external acceptance evidence.

### R793–795 — explicit browser-engine verification infrastructure
- The R789 candidate is not owner-accepted; continue its working source without promoting it to the delivery baseline. The incremental delivery remains relative to R699.
- Eleven existing portable workflows (R692/693/694/698/732/735/738/741/744/747/750) now opt into an explicit browser launcher. `MATHILLUSTRATOR_BROWSER` selects `chromium`, `firefox` or `webkit`; Chromium remains the default. The launcher prints actual engine/version and rejects mismatches, invalid engine names and unavailable executables without changing engines. Chromium-specific CDP touch, heap and GPU workflows retain the original launcher.
- Fresh Chromium 144.0.7559.96: all eleven portable workflows passed, including spatial expressions, slider singularities, typed intersections, Properties, scientific notation, baseline/style, label edges, raster label ink and bilingual tutorial navigation. Python syntax 421/421. Firefox and WebKit launch probes both exited 1 (required browser executables absent); invalid engine probe exited 1. No cross-engine acceptance.
- Historical R250/R404/R441 lesson: mathematical font and gesture contracts must survive engine differences; a mobile viewport is not a native touch or virtual-keyboard test. R720 uses Chromium CDP touch dispatch, so it is not counted as portable mobile coverage. Existing fixture uses inline application resources rather than hosted HTTP; no real-device or hosted verification claimed. No application or glyph changes.

### R796–798 — portable mobile pointer and control contracts
- R404/R474/R720 require cancellation across the entire gesture; R478/R479 distinguish viewport rotation from native device orientation. New R798 uses the explicit browser launcher and tests aligned 44 px controls and 16 px fonts at 390×844, 320×640 and 844×390 in both languages, then untrusted synthetic pointer cancellation and out-and-back movement without geometry creation. A separate Playwright touchscreen tap creates exactly one point on the offset XY plane at z=2. Native pointer capture, pinch and physical keyboard/viewport behavior are not established by synthetic events. Spatial construction needs a projected plane resolution in addition to the shared planar gesture contract.
- Chromium 144.0.7559.96 passed R798 and existing CDP R720. Firefox/WebKit R798 attempts exited 1 because binaries were absent. No engine fallback, no application or glyph changes. Register R798 in local/release verification profiles.

### R799–801 — portable mobile Algebra and Properties editing
- R476/R477/R478/R479 preserve draft input, viewport containment and model state through mobile layout transitions. R801 exercises spatial slider and formula point creation through the actual editor, retains focused unsubmitted draft across 844×390, 320×640 and 390×844 viewport changes, checks 16 px input font and document width, then commits exactly one new point and edits the first point's formula in Properties. Spatial expressions preserve three coordinate roles rather than the planar two. No native keyboard or physical rotation claim.
- Chromium 144.0.7559.96 passed the strengthened test; Firefox and WebKit launch attempts exited 1 (missing executables). No fallback. Local/release profiles require R801; verification self-tests 30/30 and Python syntax 423/423 passed. No application or glyph changes; full regression not run.

### R802–804 — portable visual-viewport keyboard contract
- R476/R477 previously simulated visual viewport contraction for planar input. R804 extends this to focused spatial Algebra at 390×844, 844×390 and 320×640: drawer containment after scroll, unsubmitted three-coordinate expression and focus preservation, no horizontal overflow, pinch-scale exclusion, normal viewport restoration, blur cleanup and exactly one valid spatial point after submission. The visualViewport height and scale are simulated; this does not exercise a native keyboard, Safari viewport panning or safe-area hardware.
- Chromium 144.0.7559.96 passed. Register R804 in local/release profiles. No application or glyph changes. Firefox and WebKit executable launch remains blocked; no fallback. Full regression not run.

### R805–807 — mobile spatial mathematical typography metrics
- R250/R433/R741/R762 distinguish authored literal names from mathematical styling and require committed SVG frame evidence. New R807 checks real SVG character extents, label bounds, exact scientific notation, italic theta, literal Greek underscore and Chinese/English names, mixed-run baseline alignment and unchanged geometry across five viewport states (1440×900, 390×844, 844×390, 320×640, return to portrait), DPR 2. Initial fixture encountered a detached measurement node on resize; use synchronous DOM lookup and metric sampling rather than a locator handle across frame replacement. No application changes.
- Chromium 144.0.7559.96 passed twice; 320 px screenshot inspected, showing overlapping point and measurement labels at nearly coincident projected anchors. Positive character extents do not prove correct glyph fallback or absence of overlap; both remain open. Firefox and WebKit attempts exit 1 because executables are absent. No real-device claim or fallback. R807 registered in local/release profiles; Python syntax 425/425 and gate self-tests 30/30. Full regression not run; glyphs unchanged.

### R808–810 — mobile viewport spatial document workflow
- R706/R478/R479/R711 contracts: dependency closure and destination scalar binding, atomic rejected paste, history, persistence, paused slider and unchanged model through layout changes. New R810 exercises these through actual application controls at 390×844, 844×390 and 320×640 with touch-enabled browser context, keyboard copy/paste and actual JSON download/upload. Spatial undefined geometry must preserve formula and identity while suppressing unresolved rendering. The first run found that reopening a document closes the mobile objects drawer; the fixture now explicitly opens it using the visible control rather than assuming desktop selection visibility. No application behavior changed.
- Chromium 144.0.7559.96 passed twice after fixture correction. Python syntax 426/426, gate self-tests 30/30. Firefox/WebKit launch attempts exit 1 due to absent executables, no fallback. Register R810 in local/release gate. Keyboard shortcuts are not native mobile clipboard verification; file input automation is not native file-picker verification. Full regression not run; glyphs unchanged.

### R811–813 — portable mobile export verification
- R406/R109/R459/R744 protect actual download bytes, interruption, cleanup and mathematical label rasterization. New R813 extends these contracts to touch-enabled DPR 2 viewports (390×844, 844×390, 320×640), using explicit engine selection, opaque/transparent exports, SVG italic theta, decoded PNG/JPEG/WebP bytes, alpha checks, label-on/off raster differences and JSON/model invariance. Unsupported codecs must be disabled; transparent JPEG must be disabled. Format capability checks are distinct from successful encodes; native download/share UI is not covered. The initial fixture failed because replacement confirmation was dismissed by default; explicitly accepting the confirmation restored the expected document load.
- Chromium 144.0.7559.96 passed all six viewport/background configurations, 30 raster downloads (15 label-on/off pairs), six SVG and six JSON downloads. Firefox/WebKit attempts exited 1: executables absent; no fallback. Python syntax 427/427, verification self-tests 30/30. Register R813 in local/release gate. Raster differences establish label presence, not pixel-exact font fidelity. No application or glyph changes; full regression not run.

### R814–816 — extended spatial heap diagnostic
- R435/R436/R439/R756 resource contracts: extend existing Chromium CDP regression from 120 to 480 camera changes, six batches of 80 after ten warmup frames, 1000 named points, 1280×800. Retain geometry identity, list-row identity, label/point counts and page-error assertions; add empty-project replacement and verify no remaining spatial point/label DOM nodes or model geometry. Unlike planar static labels, spatial labels are rebuilt on camera movement. No application or glyph changes.
- Two Chromium 144 runs show plateau-like behavior, not continuous growth. Permanent test run post-GC bytes: 9440624, 13740008, 13807084, 12810632, 12902284, 12916468, 12919884; after empty scene 12463448. Stable 2014 drawing descendants before removal. Batch median frame installation 19.2–23.8 ms, p95 22.5–40.8 ms. Retained heap remains above initial sample; ownership/cause and multi-hour stability not established. Heap is diagnostic, not a leak-freedom threshold. No Firefox/WebKit heap or mobile hardware verification; no optimization based solely on this evidence.

### R817–819 — mandatory cross-engine gate
- Previous local/release gate could pass on Chromium alone despite portable browser workflows. Require all 17 portable workflows on Firefox and WebKit (34 additional checks), force historical browser checks to Chromium regardless of inherited environment, record engine/version evidence from the full subprocess output and reject absent or mismatched identity. Quick profile remains unchanged. Preserve historical R112 fail-closed evidence and R790–816 mobile/engine distinctions. Chromium helper uses system Chromium when present, otherwise Playwright's bundled Chromium unless an explicit path is supplied.
- Gate self-tests 32/32, Python syntax 427/427, JavaScript syntax 53/53, baseline inventory PASS. Fresh R692 Chromium identity probe PASS (144.0.7559.96); actual Firefox and WebKit R692 launch probes INCOMPLETE (missing binaries, exit 1). Full Node run timed out without final summary; no cumulative acceptance. Local/release now specify 74 Chromium checks and 34 additional engine checks, not 108 executed results. Physical Android/iOS, native software keyboards, clipboard, and downloads remain unverified. No application or glyph modifications. Compatibility campaign remains unaccepted; actual engine access is prerequisite to further meaningful cross-engine defect repair.
