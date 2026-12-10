# MathIllustrator — Comprehensive Audit and Quality Campaign

**Status:** Planned; 0/24 batches completed.
**Starting checkpoint:** Round 949 (provisional); development begins at Round 950.
**Authority:** This document is the persistent campaign roadmap. Consult it before every batch, including after conversation compaction or transfer to a new chat. Maintain it with the source, not merely in chat history.

## 1. Baseline and objectives

Latest supplied archive: `mathillustrator(20261210-090905).zip`. Previous inspection reported 1,083 files, valid ZIP integrity, no duplicate or unsafe paths, and SHA-256 `3487a58ba1e29cad10d85c5f9324b59c4044f376c3959e7355230c89bab3311e`. Reverify these claims against the actual archive before editing; matching inventory alone does not prove Round 949 equivalence. Historical acceptance is not fresh evidence.

Objective: a mathematically reliable, coherent, accessible, performant application across desktop and mobile, with durable regression coverage and accurate user documentation. Do not inflate round counts or introduce features solely to create parity.

### Immediate defect (priority P1)

The spatial Plotting screenshot shows a misaligned Plot detail dropdown relative to the second input column. Investigate the previously identified selector asymmetry (`#plot-quality` versus `#scene3d-quality`), grid tracks, intrinsic control widths, focus outline, padding and overflow. Fix the shared layout contract rather than using local offsets. Verify 2D and 3D, both languages, narrow inspectors and focused/unfocused controls. Bring this work forward into Batch 01; Batch 04 performs the exhaustive follow-through.

### Non-negotiable product contracts

- 2D and 3D are dimensions of one application; reuse mature components without inheriting historical defects or imposing artificial mathematical parity.
- Basic precedes Geometry; spatial Basic contains Camera, Move and Slider. Spatial sliders appear in Objects and Properties, not on canvas. Geometry subsections are collapsible/reorderable and persist their state. Avoid isolated final-row icons in three-column toolbars where classification permits.
- Preserve approved glyphs and internal mathematical identifiers. No unapproved glyph redesign. Keep unified intersection tools with specialized internal types.
- Properties order: Name, Label format, Label, definition, coordinates/parameters, derived measurements, appearance; omit inapplicable fields. New labels default to LaTeX; preserve explicit legacy choices. Locked objects remain inspectable. Preserve full precision and formula editability.
- Slider order: Name, Expression, track, Min/Max, Step/Value, playback mode/speed, applicable appearance.
- Show: 2D Grid left/Axes right; 3D Grid/Axes/Cube. No global Labels checkbox. Per-object empty labels hide; automatic labels and overlap avoidance remain.
- Plotting: shared Fast/Balanced/Detailed/Custom selector architecture; independent dimensional parameters; Fix region and Fast 3D orbit in Plotting; Mesh off by default; preserve fixed lighting. Spatial presets require measured validation.
- Only 2D has Send backward/Bring forward; 3D visibility follows geometry and depth. No planar layer workaround for spatial occlusion.
- Object actions in three-dot menus; consistent counting (including hidden/locked geometry, plots and sliders), bilingual search, locking, selection and restoration.
- Never turn constrained points into free points to enable dragging; never bypass mathematical validation or retain stale numeric caches.

## 2. Execution roadmap — 24 batches

Each batch includes source inspection, implementation, targeted permanent tests, applicable cumulative checks, and documentation updates. Dependencies below are sequencing guidance; discovered release blockers may be brought forward and recorded. All batches initially PENDING.

| Batch | Work package | Detailed scope and acceptance evidence |
|---|---|---|
| 01 | Baseline and urgent layout | Verify hashes, ZIP safety, source inventory, entry points and versioned imports. Inspect release gate CLI and execute cumulative Node suite with sufficient explicit timeout. Reconcile historical failures without weakening assertions. Correct Plot detail alignment in both dimensions; add rendered bounding-box checks and narrow-width fixtures. Record actual results and blockers. |
| 02 | Verification infrastructure | Enumerate registered/unregistered tests and workflows; reconcile stale tests; identify coverage gaps beyond the existing scoped operation catalog. Explicit engine identity, timeout and skip reporting; register missing workflows; verify gate self-tests. |
| 03 | Diagnostic fixtures | Inventory all object types and capabilities; establish deterministic seeds, small isolated fixtures, complex mixed scenes, analytical oracles and screenshot baselines. Verify unlocked diagnostic project counts (expected 83 geometry + 2 sliders = 85 if unchanged). Record fixture provenance. |
| 04 | Settings and responsive layout | Audit all settings rows, grids, dropdowns, labels, inputs, checkbox groups, headings, spacing, focus rings, menus and overflow; compare 2D/3D and EN/ZH. Consolidate shared components. Verify alignment geometrically, including narrow panel widths, not just viewport widths. |
| 05 | Exhaustive Properties | Enumerate every geometry, plot and slider type. Verify ordering, applicability, editable/derived fields, precision, formula sync, locking, palettes, fill/stroke opacity, arrows, bulk editing, validation and inspector refresh. Produce capability matrix and targeted per-family tests. |
| 06 | Interface and accessibility | Audit toolbar classification, section reorder/collapse persistence, concise names, object panels/counts/search, dialogs, three-dot menus, focus order, keyboard navigation, accessible names, contrast, typography, localization and text expansion. Preserve approved glyphs. |
| 07 | Mathematical dependency engine | Audit graph topology, cycle rejection, atomic invalidation, cache ownership, shared slider dependencies, undefined/recovery semantics and undo. Treat planar undefined/recovery as an explicit migration, not a validation bypass. Test valid→undefined→valid transitions and stale-cache prevention. |
| 08 | Geometry and numerical robustness | Cover all geometry families, intersections, tangencies, sections, transformations and measurements; analytical reference results, invariants, symmetry, scale extremes, near-degeneracies, finite-value handling and conditioning-aware tolerances. Seeded randomized testing with reproducible failures. |
| 09 | Rendering and export | Projection, clipping, opaque and translucent occlusion, coplanar surfaces, intersection curves, labels, arrowheads, line patterns, point styles, highlighting, fill/stroke independence, SVG/raster export. Distinguish mathematical errors from renderer limits. Compare exported and live geometry. |
| 10 | Dragging and snapping | Constrained points, rigid/group movement, shared defining points, formula-driven dragging, inherited locks, plane/surface snapping, perspective, anchor priorities, screen-space tolerances and cancellation. Verify no duplicate displacement or lost constraints. |
| 11 | Object management | Multiple sliders, mixed selection, typed identities, list ordering, virtualization, bilingual search, bulk Properties, clipboard/duplication and shared dependency closure. Implement only safe operations; test mixed geometry/plot/slider selection and locking. |
| 12 | Atomic state and persistence | Deletion preflight, dependency-ordered restoration, undo/redo, save/load, dimension switches, legacy schemas, clipboard transactions and failed-operation rollback. Verify round-trip semantic equivalence and absence of partial mutation. |
| 13 | Desktop browser engines | Run actual Chromium, Firefox and WebKit workflows; verify engine identity and module loading, SVG, native controls, input events, downloads and storage. Reconcile engine-specific failures without silently falling back. |
| 14 | Mobile interaction | Firefox mobile, Android browsers and iOS Safari; touch reorder, long press, pinch/pan, two-finger interruption, pointer capture/cancel, native scroll and accidental activation. Separate emulation from physical-device results. |
| 15 | Responsive/device rendering | Narrow panels, orientations, virtual keyboards, viewport changes, zoom, DPR and high-DPI rendering; both languages, menus and inspector overflow. Test viewport and panel widths independently; verify accessible controls and usable canvas. |
| 16 | Lifecycle stability | Repeated scene replacement/reset, import/export, dimension switching, panel mounting, event listeners, workers/timers/animation callbacks where present. Verify cleanup, state isolation and no growing resource counts. |
| 17 | Heavy workloads | Large geometry/plot lists, deep/wide dependency graphs, multiple sliders, sustained camera orbit, undo/redo and combined loads. Measure latency, responsiveness, errors and practical capacity; no silent data loss. |
| 18 | Fault handling | Malformed/oversized JSON, invalid expressions, unsupported versions, storage failures, interrupted gestures/imports, nonfinite values and unavailable resources. Verify atomic rejection, actionable errors and recovery to a usable state. |
| 19 | Performance baseline | Profile startup, parsing, import, first render, frame timing, interaction latency and memory. Record hardware, browser/version, viewport, DPR, fixture, seed, warmup, repetitions and median/P95. Establish baselines before optimizations. |
| 20 | Measured optimization | Address demonstrated bottlenecks in recomputation, sampling, rendering, orbit, mathematical label measurement and list virtualization. Compare before/after with identical workloads and correctness tests; avoid speculative rewrites. |
| 21 | Resource and preset optimization | Retained memory, bounded caches, invalidation, undo-history growth and cleanup. Quantify accuracy/performance trade-offs of plotting presets; preserve independent dimensional settings and explicit Custom behavior. |
| 22 | Architectural consolidation | Remove proven obsolete code and duplication; clarify module boundaries, shared components and contracts; audit version propagation, compatibility and technical documentation. No unrelated redesign or unsupported parity. |
| 23 | User tutorial | Consolidate bilingual task-oriented tutorial: Getting started; Drawing and plotting; Expressions and mathematical reference; Saving, settings and help. Verify examples against supported syntax, links, terminology and actual limitations. No developer history or round numbers in user content. |
| 24 | Final acceptance | Complete registered cumulative regression and real browser matrix; reconcile issue register and unverified capabilities, benchmark changes and tutorial examples. Verify minimal overlay integrity, exact reconstruction and scoped diff. Explicitly list physical-device or other outstanding evidence; no unconditional acceptance if applicable checks are missing. |

## 3. Cross-cutting audit matrices

### Capability classification

For every operation/object/control, record dimension, applicable type, shared or independent implementation, expected behavior, observed behavior, evidence and status. Classify as shared implementation, equivalent behavior, justified dimensional difference, inconsistency, missing implementation, shared historical defect, unsupported operation or unverified behavior. Fix demonstrated defects; document legitimate differences. Maintain coverage by object type rather than counting tests alone.

### Compatibility matrix

Desktop: Chromium, Firefox, WebKit. Mobile: Firefox mobile, Android Chrome and iOS Safari where available. Record exact engine/browser version, platform, actual device versus emulation, viewport and DPR. Suggested viewport widths: 320, 360, 390, 430, 600, 768, 1024, 1280, 1440, 1920, 2560 CSS px; also test actual inspector minimum/maximum widths, resize, orientation, zoom and keyboard appearance. Test EN/ZH, supported themes and keyboard/mouse/touch. Never equate desktop WebKit with physical iOS Safari or Chromium emulation with Firefox mobile.

### Stress matrix (proposed workload ladder, not promised capacities)

| Workload | Levels |
|---|---|
| Geometry objects | 100 / 500 / 1,000 / 5,000 |
| Plots/surfaces | 10 / 25 / 50 |
| Dependency depth | 10 / 50 / 100; also wide fan-out |
| Active sliders | 1 / 5 / 20 |
| Undo/redo | 100 / 500 / 1,000 |
| Scene replacements | 100 / 500 |
| Dimension switches | 100 / 500 |
| Sustained operation | 5 / 15 / 30 minutes |
| Randomized mathematical cases | Target 10,000+ per applicable family, seeded |

Use small isolated fixtures, realistic complex projects and combined workloads. Increase load progressively; record failure thresholds, timeouts and practical limits. Capture uncaught errors, unexpected console errors, state invariants, frame times, memory/resource counts and recovery. Stop unsafe or resource-exhausting tests and record why.

### Performance methodology

Initial proposed targets: desktop 60 FPS (16.7 ms/frame), mobile 30 FPS (33.3 ms/frame), ordinary UI response P95 under 100 ms, no unexplained sustained retained-memory growth, no mathematical accuracy regression. These are provisional goals, not measured claims or universal release guarantees. Calibrate by device, browser and fixture. Compare equivalent warm/cold workloads with repeated measurements, distinguish JS heap from other memory, and record unavailable metrics. Include import/startup latency, first render, sampling, dependency updates, continuous orbit/playback, label layout, export and cleanup. Optimize only measured bottlenecks; rerun correctness tests after each change.

## 4. Verification and acceptance protocol

Use `mathillustrator/tests/verification/release_gate.py`; inspect actual CLI/profiles before invoking. Explicitly select `MATHILLUSTRATOR_BROWSER`. Verify canonical versioned imports and propagate version changes through dependent modules and entry URLs. Run applicable JS/Python syntax checks, targeted regressions, cumulative Node regression, gate self-tests, actual browser workflows and scoped `git diff --check`. Register new tests permanently. Never silently substitute browser engines, weaken assertions or report skipped/timed-out/unexecuted checks as passed.

Per batch record exact commands, environment, changed paths, test counts, exit codes, failures/skips, evidence paths and remaining blockers. Status vocabulary: PENDING, IN PROGRESS, IMPLEMENTED/UNVERIFIED, VERIFIED, FAILED, BLOCKED, NOT APPLICABLE (with justification). Mark a batch VERIFIED only when all applicable acceptance checks pass. If a blocker remains, record it and explicitly carry it forward without claiming acceptance.

Severity: P0 = data loss/security/catastrophic failure; P1 = core correctness, broken workflow or major compatibility; P2 = significant consistency/usability/performance; P3 = minor polish/documentation. Prioritize P0/P1; record rationale for deferrals.

## 5. Persistent documentation

Maintain consolidated files under `mathillustrator/docs/quality/` (proposed directory; reconcile with existing documentation before creating duplicates):

- `COMPREHENSIVE_AUDIT_PLAN.md` — this roadmap and approved amendments.
- `CAMPAIGN_PROGRESS.md` — batch state, actual checkpoint, next work and evidence links.
- `CAPABILITY_MATRIX.md` — exhaustive cross-dimensional coverage.
- `LAYOUT_CONTRACT.md` — responsive tracks, sizing, alignment, typography and accessibility rules.
- `MATHEMATICAL_CONTRACTS.md` — definitions, invariants, tolerances and recovery semantics.
- `COMPATIBILITY_MATRIX.md` — engine/device results and missing evidence.
- `STRESS_TEST_MATRIX.md` — fixture sizes, runs, limits and recovery.
- `PERFORMANCE_BASELINE.md` — reproducible measurements and comparisons.
- `ISSUE_REGISTER.md` — ID, severity, reproduction, root cause, scope, fix, regression, evidence, status.
- `RELEASE_ACCEPTANCE.md` — final test results, blockers and delivery manifest.

Keep these documents current within the same source changes as implementation. Do not create a new document per round. Update the progress register after every batch, including failed or partial work. Preserve the original plan and document amendments with rationale; do not silently delete unfinished scope.

## 6. Delivery and continuity

Work in substantive batches. When the user says “next,” read this plan and the progress register, establish the current source state and perform the next implementation batch rather than repeating the roadmap. If the current source is unavailable, request the latest authoritative archive rather than inventing changes. Preserve parallel edits and approved glyphs. Do not commit, push, deploy, modify secrets or manage running services without authorization.

Keep chat replies concise and in English: **Batch NN/24 — Changed:** actual modifications and verification/blockers; **Next:** next concrete work package. Detailed evidence belongs in source documentation. Provide overlays only when explicitly requested: minimal cumulative ZIP with Workspace-relative `mathillustrator/...` paths, hash, byte size, modified/added/deleted counts, path safety/integrity and exact reconstruction evidence. Clearly handle deletions if needed; Expand-Archive alone does not delete files. Supply complete PowerShell installation and acceptance commands from `D:\Workspace`, using `D:\Workspace\download`, safe ZIP validation and `Expand-Archive -Force`; retain stdout/stderr and true exit codes in timestamped logs. No PASS/ACCEPTED claim unless all applicable checks pass.

Conversation history is not a guaranteed persistent source of truth. Keep this Markdown file locally and in the project quality directory, include it in future handovers/overlays, and reopen it if context is compacted. A new chat should receive the latest source archive, this plan and the current progress register.

## 7. Initial progress register

All 24 batches are PENDING. Baseline observations are preliminary; no implementation or regression execution is claimed by this document. Next: Batch 01 — authoritative source verification, urgent shared Plotting alignment correction, permanent layout regression and cumulative test reconciliation.
