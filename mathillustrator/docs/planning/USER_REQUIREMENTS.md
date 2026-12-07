# MathIllustrator — current requirements disposition (Round 506)

The original requirements register below is retained verbatim, including its IDs, ordering and original status wording. It is evidence of requests and decisions at their respective dates, not a live implementation queue. Current user decisions take precedence over earlier broad plans.

- **Active scope:** maintain existing 2D geometry, semantic constructions, diagrams, 2D/3D plotting, 2D sliders, bilingual UI, mobile interaction and supported export/import workflows. Preserve native JSON v1, visual defaults (mesh off, lighting enabled), local-first operation and mathematical correctness.
- **Completed or partial:** consult [features.json](features.json) for present capability and explicit limits; historical Pending or Design does not imply a current missing feature.
- **Superseded/retired:** preset/toolkit visibility selectors, automatic morphism routing/label avoidance, raw TikZ/PGF, placeholder PDF/Asymptote/video exports and obsolete filename/UI requirements. Do not revive them through maintenance work. Tutorial example links remain postponed.
- **Deferred to possible specialized software:** generalized 3D parameterization, broad mathematical subsystems, global layout and timeline authoring. No development commitment; general CAS/PDE solving remains out of scope.
- **Active verification and defect work:** [KNOWN_ISSUES.md](../quality/KNOWN_ISSUES.md), [ROADMAP.md](ROADMAP.md). Preserve original requirements and tests; supersede status through current records rather than rewriting historical acceptance. R508 local-profile inventory passed in bounded batches; the single-command gate and hosted release certification remain outstanding. See [R515 closeout](../quality/ROUND515_MAINTENANCE_CLOSEOUT.md).

---

## Historical requirements register (original text preserved)

## Implicit scalar coloring and consistent plot appearance (2026-11-27)
- Implicit curves support Color range, using the existing 3D scalar palette for F=L-R. With coloring enabled, show Fill, opacity and validated x/y bounds, centered half-range and region inequality; disable manual colors and hide ineffective line styling. With coloring disabled, restore Stroke and the zero-level curve; retain region settings. Preserve slider updates, undo/redo, selection priority, old projects and exports.
- Use Stroke for vector fields, Fill for surfaces and raster coloring, Color range for gradient toggles, and Width for line width, consistently in both languages. Preserve dimensional sampling limits.
- Future interactive deliveries start from the latest delivered overlay and incorporate reproduced, relevant pending scheduled debugging findings; scheduled runs remain findings-only unless an overlay is explicitly requested.

## Round 271 — Keep prior fixes stable
- Every new object constructed with a partial appearance override must retain required defaults (stroke, fill, line width, opacity and inherited point size). Explicit overrides and per-type fill defaults must coexist; JSON save/reload cannot silently create malformed styles.
- Preserve cross-feature regressions from R249–270: single slider/object selection, independent concurrent playback, lock semantics, synchronized Properties and semantic Expressions, 2D slider parameters in all five plotting modes, closed-curve fill, per-type fill defaults, bilingual headings, and export fidelity. Do not reintroduce previous UI or mathematical-engine behavior.

## Round 266 — Unified single-selection and 2D plotting slider parameters
- A selected slider and selected geometric object must never appear selected simultaneously. Direct creation of a new geometry object clears slider selection, and switching between object rows and sliders refreshes both sets of selection highlights. Existing explicit multi-geometry selection shortcuts remain separate.
- All five 2D Construction plot modes must accept references to existing named sliders (Function, Parametric, Implicit, Vector field and Domain coloring), retain formulas, update actual rendered output and plot caches during slider changes/playback, support reference renaming, preserve Properties edits and JSON round-trip, and reject missing identifiers atomically.
- Parameter symbols x/y/t/z take precedence as coordinate/plot variables. Structural numeric construction options and 3D plotting are outside this cut. Preserve historical implicit multiplication / legacy parameter conversion, consistent undo/redo, lock/delete semantics and freehand exception.

## Round 254 — Algebra integration compatibility and tutorial
- Keep editable semantic Properties expressions synchronized with live names/IDs, while preserving validation, stable object IDs, and freehand exclusion.
- Shared semantic constructor argument handling must distinguish commas and parentheses inside JSON-quoted labels/options, including escaped double quotes.
- Preserve Construction input / Properties command scope distinction, generated-side read-only semantics, and 3D plotting separation.
- Maintain a bilingual, categorized user-guide reference with examples, restrictions, and rollback behavior.
## Round 213 — Remaining implicit 3D browser latency
- Preserve unchanged high-detail implicit meshes, lighting, painter order, screen PNG bytes and full-vector SVG exports while reducing responsiveness delays for the demanding equation `cos(x)cos(phi y)+cos(y)cos(phi z)+cos(z)cos(phi x)=1`.
- Offscreen rendering may use cancellable MessageChannel tasks instead of nested zero-delay timers; preserve fallback operation, latest-scene cancellation, user-input responsiveness and atomic complete-frame replacement.
- Do not substitute lower resolution, cap the mesh silently, or drop correct faces to improve a timing number. Regress actual Chromium, not merely Node-side projections.

## Round 210 — 3D performance stabilization
- Maintain exact image geometry, color, lighting, painter order, and full-resolution SVG export while optimizing 3D orbit projection. Avoid reintroducing camera-dependent light changes, missing implicit surfaces, raster/vector inconsistencies or stale task updates.
- Weak-key shading reuse must remain bounded by mesh lifetime. Merge sorted faces and vector strokes while retaining stable face-first ordering for equal depth. New exact-baseline fixtures protect mixed scenes at three camera angles.
- Benchmark performance against preceding accepted source under identical resolutions and include real Chromium rendering and export regressions; report device/host limitations explicitly.

## Round 181 — Tutorial examples postponed
- Remove all example-project links from both tutorial languages for now. Do not introduce a replacement showcase. Keep other tutorial content unchanged.

## Round 180 — Tutorial table headings
- Tutorial table header cells are left-aligned in both English and Chinese via a guide-scoped CSS rule; editor tables are unaffected.

# MathIllustrator — single living user-requirements register

This is the **only growing user-requirements Markdown file** for this project. Update this file in place after every implementation/debug round. Do not create separate per-round requirement files. Historical acceptance evidence belongs in the existing `docs/quality/TEST_REPORT_CURRENT.md`, and old release artifacts remain in the verified history archive.

The items below preserve **all 45 requirements in `temp1.txt` and all 16 semantic requirements in `temp2.txt`**, including repeated or overlapping requests. Wording is reproduced rather than silently narrowing broad goals (e.g. mathematical fields). The historical Round 1/2 requirements are summarized separately below.

**Status vocabulary:** Done = the stated narrow deliverable is implemented and regression-tested; Partial = only a subset works; Design = intended technical approach recorded, not shipped; Pending = not implemented; Process rule = mandatory way of working. A feature is **not** considered implemented because it appears in this register.

**Requirement classification (from Round 36 onward):** **Structural development plan** = new mathematical model, renderer, schema, workflows, or planned functionality, tracked with explicit shipped scope versus later phases. **A posteriori glitch amendment** = correction triggered by an observed UI, naming, icon, performance or output defect in functionality already present, with regression evidence. **Process/quality** = release/testing/documentation instructions. Record these classes separately in each subsequent round instead of conflating future architecture with post-hoc fixes. Historical entries retain their original IDs, wording and status; a new round does not retroactively claim old plans are complete.

## Earlier submitted requests (45)

| ID | Requirement (user wording) | Status |
|---:|---|---|
| R01 | Don's show my software in the main page of my homepage. | Done — homepage hero software links and full showcase section removed, while global Tools navigation is preserved. |
| R02 | The cover image in the tool page for math illustrator should have similar style with that for math reader, being a tilted pencil. | Done (corrected after Round 16) — revised the already-linked cover asset to match MathReader’s dark navy, pale-blue-and-white, flat mathematical illustration style, while preserving the same URL and a tilted pencil. |
| R03 | Find objects input should not be so big outshining the main input above it. | Done — this pass |
| R04 | Items drawn should support multiple selection and dragging for reordering. | **Partial — Round 21:** multi-selection on canvas and in Objects, with keyboard/marquee and appearance editing. Drag reordering of several objects and coordinated movement remain deferred. |
| R05 | Support parametric and implicit curves as well like in Desmos. | **Partial — Round 36:** bounded, editable 2D parametric and implicit paths with local equations and numerical sampling; no 3D, symbolic solver, certified topology, advanced intersections or independent 2-parameter surfaces. |
| R06 | Refer to https://q.uiver.app/ for commutative diagram functionalities. | Design |
| R07 | Magnetic selection is needed. For example, choose a point on a circle, etc. like in GeoGebra. | Design |
| R08 | And choosing a point that is the intersection of two curves or lines is also widely used. | Design |
| R09 | The above two problems point to architectural issues on how items are created. There needs to be a hierarchy. | Design |
| R10 | Support currently unsupported export options. | Pending |
| R11 | The icon for Angle is indeed ugly. Redesign to actually look like a normal angle representation. | Done — this pass |
| R12 | Free hand objects should also support moving. | Partial |
| R13 | Don't need visual toolkit checkboxes anymore. Instead, each section is collapsible like in math reader and order alterable by dragging. | Done for top-level tool and settings sections — Round 13 removes remaining visible toolkit checkboxes; each section has a disclosure button and a dedicated drag handle with Alt+↑/↓ keyboard reordering. Collapse/order are independent local interface preferences, not scene mutations. Geometry's internal visual subheadings remain a separate R14 follow-up. |
| R14 | If there is too much in Geometry section, partition it like GeoGebra. | Done — Round 14 divides Geometry into four bilingual groups (Points & lines, Circles & conics, Polygons, Curves) with separate disclosure, drag handles, Alt+↑/↓ ordering and independent browser-local preferences. All original tool IDs and exported projects remain unchanged. |
| R15 | All sections after Diagram belongs to setting, so they should fall under the same section Setting. | Done — Plotting, Geometry options, New object style, Page & appearance, and Interface are inside one collapsible Settings section. The header gear opens this section; the old floating font/auto-Move panel is removed. Others remains a drawing-tool group directly after Diagrams per R26. |
| R16 | Switching between 2D and 3D drawing, or function parametric implicit should be done on the left panel right below the main input. | **Partial — Round 36:** three 2D plot choices in compact dropdown beside Construction input heading; 3D and parameter surfaces remain future work. |
| R17 | More intelligent auto switching between Move and Pan. Pan is the default unless you are above a movable object. | Partial |
| R18 | Point should belong to Geometry section not Basic. | Done — Round 12 moves the only Point button into Geometry without changing object type, keyboard handling, commands, history or project JSON. |
| R19 | Many textboxes only have small inputs like an integer, so no need to be so long. | Partial — Round 11 bounds short numeric inputs in geometry settings, appearance grids and object Properties without shortening coordinates or text fields. |
| R20 | Hence we can have more compact arrangement of these textboxes or combo boxes or other controls that fit their sizes to save space. | Partial — Round 11 also narrows simple Theme and Raster resolution selectors; broader responsive control reflow remains pending. |
| R21 | Stroke Fill Line width Opacity etc. hence could have two-column layout. | Done — Round 10: shared two-column appearance layout; Round 17 adjusts selected-object color swatches into a full-width single row (10 choices) while keeping compact Width/Opacity pairing and optional Fill/Point radius. New-object swatches remain two rows of five. |
| R22 | Regular polygon size should not appear on the right panel. | Pending |
| R23 | It should appear as a window for user input after drawing and adjustable in properties. | Pending |
| R24 | More intelligent input hinting is needed in the main input textbox. Like typing si should indicate sin in faded colors etc. | Pending |
| R25 | Refer to wolfram alpha for more input capabilities, like parenthesis pairing etc. | Pending |
| R26 | If there is too few options in Illustration, rename it to Others and put it after Diagrams. | Done — Round 12 relabels the two-tool section Others and places it after Diagrams by default; legacy internal `illustration` module and saved panel-order key remain valid. |
| R27 | The icon for infinite lines contains one line not two lines. | Done — this pass |
| R28 | All points in the icons should be filled circles, including Point Segment Regular polygon etc. | Done for current 2D tool glyphs — Round 12 renders indicated points as solid markers (Point, Segment, Bézier, Regular polygon, Polygon, Polyline, Angle and circle center). Non-point outlines remain unfilled. |
| R29 | Like GeoGebra we need functions like x(A) y(A) to extra coordinates of points. | Design |
| R30 | And more overrides like Circle(point, radius) etc. | Design |
| R31 | In short the current programmatical inputs is too lacking but don't make it as redundant as GeoGebra. | Design |
| R32 | User should be able to create a slider on the left panel (as an object that could be hidden) by typing a new letter. | Design |
| R33 | For slider details, refer to GeoGebra and Desmos for more details. | Design |
| R34 | For 3D objects, we also need a bunch of stuff in setting that alters density of parametric lines, opacity, color, position or number of light sources (for 3D visual display). | Design |
| R35 | Start with implicit 3D surface as well, so now 2D and 3D both supports function, parametric, and implicit. | Design |
| R36 | For implicit 3D, take performance into consideration as it is hard to draw. | Design |
| R37 | But it is ok to wait as long as there is notification somewhere telling the user that it is processing. | Design |
| R38 | https://c3d.libretexts.org/CalcPlot3D/index.html is a good source to refer to 3D drawing. | Design |
| R39 | But I really like to have https://www.desmos.com/3d style surfaces. | Design |
| R40 | Canvas should be customizable. Square, more ratio options etc. | Pending |
| R41 | Labels for objects could be made invisible and change positions by either dragging or by pixels like that for diagrams. | Partial |
| R42 | The current message box should not take up space in the canvas but should be displayed above the canvas. | Pending |
| R43 | There should be another Select item in Basic that allows us to select all items in a rectangle and change properties at the same time. | **Partial — Round 21:** rectangle selection works in existing Move tool without adding a redundant Basic item, and shared Properties are editable. Separate dedicated selection-tool placement remains open for user decision. |
| R44 | This may have many bugs so only allow supported simultaneously alterable properties in a floating window. | **Partial — Round 21:** existing floating/dockable Properties inspector supports single-transaction bulk Stroke, Fill, Width, Opacity and Point radius. Locked objects excluded, incompatible types skipped, mixed numeric values explicit. Advanced shared property/dependency edits remain deferred. |
| R45 | Left and right panels should support dragging to change size like math reader. | Done for the requested panel controls — Round 15 adds width splitters; Round 16 floats/resizes Properties; Round 17 independently floats/docks, drags, keyboard-moves/resizes Objects and Tools with remembered geometry, safe viewport bounds, responsive re-docking and 52px restore rails. All three panels keep separate browser-local preferences and unchanged drawing/project JSON. Further layout polish can be handled incrementally. |

## Additional submitted requests (16)

| ID | Requirement (user wording) | Status |
|---:|---|---|
| R46 | Each time, remember to summarize my requirements in detail in a single MD file that should be constantly expanding instead of having more and more files in the overlay. | Process rule — adopted |
| R47 | Development, debugging, performance, compatibility, stability should always be balanced. | Process rule — adopted |
| R48 | Either move - 100% + fit away from canvas or make it invisible when not hovering above it. | Pending |
| R49 | The Bezier icon is not displayed full. The two points are partially cropped away. | Done — this pass |
| R50 | Objects should by default be named like RegularPolygon and Point instead of regularPolygon. And this convention is customizable in setting. | Done — Round 8: default PascalCase for new projects, configurable camelCase or snake_case under New object style; existing names unchanged and legacy imports retain camelCase. |
| R51 | Delete selected button can be removed. | Done — object-menu delete and keyboard/Properties deletion retained |
| R52 | There can be three dots for each object by clicking which we can have multiple options like lock or delete etc. | Done — Hide/Show, Lock/Unlock, Delete via accessible object menu |
| R53 | Arrow should be renamed Vector. | Partial |
| R54 | Again I request general LaTeX input capability for whatever is to be displayed on the canvas aside from regular text input. | Partial |
| R55 | From Undo to Export, the buttons on the upper right corner is takes too much space. Use icon if necessary and words appearing by hover. | Done — this pass |
| R56 | The icon for Math Illustrator on the upper left corner should be the same abstract pencil not sigma. | Done — editor brand uses local pencil SVG |
| R57 | The find object input could collapse to a magnifier icon conveniently placed and displays upon clicking, disappearing after reclicking the same icon. | Superseded by R78 — Round 18 keeps the filter input visible and turns the magnifier into an inert visual icon. |
| R58 | Parallelograms etc. should be supported. You can classify by type, like points, triangles, quadrilaterals, circles, others as subsections. | Pending |
| R59 | Think of a more revealing name for Freehand and Text than "Others". | Pending |
| R60 | There should be some common colors provided not letting user select RGB every time which is too demanding and not stable. | Done — Round 9 common color swatches; Round 17 reduces the fixed palette from 11 to 10 for five columns by two rows in New object style, and one line per color property under selected-object Properties when there is sufficient width. Native color pickers remain available. |
| R61 | Gradually add vector fields, contours, domain coloring, and 3D complex plotting capabilities. | Design |
| R62 | The MathIllustrator website must initialize completely; do not ship when the tools appear blank because an ES-module dependency fails. | Done — restored the missing geometry export and added a boot-sensitive Chromium regression. The current archive’s startup failure was reproduced before the fix and the repaired module graph passed the isolated browser smoke test; real hosted deployment is not verified. |
| R63 | The pencil cover must genuinely share MathReader's visual design language, not merely depict a pencil. | Done for the already-linked Tools-page asset — dark navy field, white/pale-blue flat pencil, subtle geometric construction. Header pencil recolored to the same palette. Live-site cache propagation remains unverified. |

## New request — drawing polish (Round 5)

| ID | Requirement (user wording) | Status |
|---:|---|---|
| R62 | Ultra smooth is not smooth enough. | Done — arc-length resampling and symmetric Gaussian filtering replace the Ultra-only Chaikin treatment; committed freehand preview now uses the same cubic rendering | 

**Round 7 status:** R01 and R02 are complete in source: the homepage no longer advertises MathReader/MathIllustrator, but preserves the global Tools navigation. The Tools page now displays the prepared tilted-pencil image. Only the supplied current root pages were modified; no MathReader files changed. Hosted deployment and the rest of the website assets were not supplied for full integration testing.

## New request — near-end freehand joining (Round 6)

| ID | Requirement (user wording) | Status |
|---:|---|---|
| R63 | When free hand curve start and end with too close locations they should be joined. But not joined smoothly but with a corner unless they are almost tangent, then smoothly joined. This extra joining can be invalidated in setting. | Done — new projects auto-join endpoints within 12 screen px after a meaningful stroke; corners retain a sharp path seam, near-tangent directions (≤20° apart) use a continuous periodic spline, and **Geometry options → Free curves → Keep open · disable joining** turns joining off. Saved objects store `joinStyle` so future settings/view changes do not alter their geometry. Existing files explicitly saved with Open retain Open; missing legacy setting migrates to Open. |

**Round 6 acceptance:** new/old v1 JSON compatibility, no mutation of original samples, 24px minimum path length for automatic joining, short/canceled strokes, 12px zoom-scaled proximity, same preview and final seam, corner geometry vs tangent geometry, undo/redo, SVG and JSON export, old closed drawings and corrupt `joinStyle` import rejection. Tested on isolated Chromium/Node; true physical pen input and live site remain unverified. Always close at distant endpoints retains its legacy spline (the new corner/tangent choice only applies when endpoints are near). The homepage edits are delivered separately in Round 7, not bundled with the Round 6 freehand cut.

## Deferred root integration from Round 5 — completed in independent Round 7

**Scope:** remove both the homepage hero software links and the dedicated homepage software showcase (including now-unused scoped CSS); retain the normal Tools site navigation and all research/academic content. Replace only the MathIllustrator preview formula on `tools.html` with the existing local `mathillustrator/assets/pencil-cover.svg` tilted-pencil artwork; remove the now-unused external MathJax CDN script from that Tools page. Keep MathReader's Tools-page preview, wording, and paths unchanged. Both supplied root HTML files are treated as authoritative; no older root file was used.

**Acceptance:** no software promo in homepage markup in either language; homepage Tools navigation remains; both Tools cards and their existing links remain; pencil asset path exists, SVG parses, no external imagery; other homepage sections and bilingual text unchanged. Verify independent HTML parsing plus isolated Chromium DOM checks (full stylesheet and deployment layout are not available). Full website assets and live deployment remain unverified.

## Round 8 — object naming conventions (2026-11-13)

**R50 delivered (focused scope):** Newly created projects use PascalCase auto-generated names such as `Point 1`, `RegularPolygon 3`, and `Vector 4`. The existing `arrow` JSON object type, reference IDs, command parser and manually entered object names are unchanged. Right panel → **New object style → Object naming** offers PascalCase, legacy camelCase (`point 1`, `regularPolygon 3`, `arrow 4`) and snake_case (`point 1`, `regular_polygon 3`, `vector 4`). Choice is saved with the JSON project and participates in undo/redo; it affects **future** automatically named objects only. Opening a legacy v1 JSON document lacking `namingConvention` defaults to camelCase to preserve its historical behavior; no stored object names, IDs or dependencies are rewritten. New projects default to PascalCase. Unsupported setting values are rejected transactionally rather than silently substituted. Automatic-name collisions, including case-only ambiguity across conventions, fail before changing the object list/ID counter; users may rename the existing conflicting object manually. Explicit names still obey the original case-sensitive uniqueness rule.

**Acceptance:** check Point/RegularPolygon/Vector forms; all three modes; name/ID preservation after setting change; existing commands with explicit user names and references; legacy migration; collision failure with no partial object; invalid import rollback; JSON round-trip, SVG/export, undo/redo, locale switches, responsive settings, existing object menus/storage/touch and freehand regression. Verification evidence belongs in the existing `docs/quality/TEST_REPORT_CURRENT.md`. No multi-object rename, custom formatting template or graph changes are claimed.

## Round 10 — compact two-column appearance controls (2026-11-13)

**R21 delivered (one focused layout slice):** New object style and selected-object Properties now arrange Stroke and eligible Fill side by side, with Line width and Opacity side by side below; Point size (defaults) / Point radius (supported selected points) remain a compact separate cell. Both color columns retain the native picker and the 11 accessible color swatches from Round 9. Objects without editable Fill do not display an empty Fill control, and locked / unselected objects continue to suppress editable appearance controls. At narrow widths controls remain two columns without horizontal clipping. Geometry, drawing objects, model version, project JSON, import/export, undo/redo semantics and the actual underlying editing callbacks are unchanged.

**Acceptance:** correct grid placement at 1440/700/390/320 CSS pixels including mobile drawers; no clipped inputs or swatches; both color pickers and palettes still work; independent default and selected-object width/opacity, numeric validation and rollback; point radius; Fill available only where supported; undo/redo; JSON re-import/invalid-import rollback; EN/ZH accessibility labels, focus order, locked states and no additional browser/storage persistence keys. Existing verification evidence is appended to `docs/quality/TEST_REPORT_CURRENT.md`.

## Round 9 — common color swatches (2026-11-13)

**R60 delivered (one focused color-selection slice):** A compact fixed palette of 11 recognizable colors now appears for both **New object style → Stroke / Fill** and the matching editable color properties of the selected object. These are plain color values, not a second object style model: a click uses the existing undoable style/settings transaction, and the original native picker remains available for any custom RGB hex color. Objects without editable fill (e.g., points), locked objects, and absent selections do not display inappropriate property palettes. Buttons expose meaningful color names, group labels, keyboard focus, `aria-pressed` selection status, and reversible English/Chinese text. A native-picked custom color leaves no common swatch falsely selected. No palette preferences, project schema changes, recoloring of older objects when defaults change, or asynchronous color history are introduced.

**Acceptance:** default-vs-per-object isolation; direct swatch and custom picker consistency; new-object inheritance; no-op color selection; repeated swatch clicks with property focus; redo/undo; SVG/JSON; corrupt import rollback; locked/unselected object protection; existing presets; locale round-trips; 320/390px wrapping; keyboard/screen-reader metadata; unchanged 3,000-object behavior; no MathReader or site-root edits. Testing evidence is recorded in the existing `docs/quality/TEST_REPORT_CURRENT.md`.

## Round 11 — content-sized short numeric controls (2026-11-13)

**R19–R20 partially delivered (one limited CSS-only slice):** Geometric settings (Regular polygon sides and Snap interval), new-object Line width / Opacity / Point size, selected-object Line width / Opacity / Point radius and other bounded numeric Properties now have explicit compact maximum widths. Short enum selectors for Theme and Raster resolution are similarly narrowed. Existing two-column appearance grid, native number steppers, accessible label associations, validation, localization, keyboard focus and all project data/transaction handlers remain unchanged. Editable coordinates and free-form text stay wider for negative, decimal and long values. Input widths clamp to actual parent width to avoid mobile overflow; this is **not** a full adaptive control layout redesign.

**Acceptance:** show enough space for `100`, `0.000001`, `0.05`, `-300`, two-column width/opacity and both enum labels; no controls overflow at 320/390/700/1440 CSS pixels, in EN/ZH and mobile drawers; coordinates remain unconstrained; native min/max/step and keyboard editing retained; invalid values and malformed imports do not mutate projects; undo/redo and JSON export remain compatible. Evidence is tracked in `docs/quality/TEST_REPORT_CURRENT.md`.

## Preserved earlier product-level requirements

The user also requested, in prior rounds: a short nontechnical bilingual public interface with `?` explanations; no visible version; a Geometry category rather than duplicated Construction naming; customizable/reorderable sections; MathReader-style resizable/dockable panel behavior; label fonts and broad local LaTeX support; borderless diagram nodes by default; numerous algebraic diagram arrows (hook, dashed, curved, etc.); more intelligent Point/Move/Pan selection; freehand paths that are smooth, movable and optionally open/closed; Recently Deleted with reliable restore; a compact 2×2 Properties action area and independently closable Properties panel; longer-term general-purpose mathematical 3D, parameter sliders, implicit/parametric curves, non-lossy exports, and substantial regression/performance/cross-browser testing. These are retained as acceptance goals, even if previously partially shipped. Do **not** mistake a proof-of-concept for complete coverage.

## Current incremental delivery: compact editor chrome and geometry icons

**Scope deliberately limited to a few reversible UI changes.** This round adds compact icon-only Undo/Redo/New/Open/Save/Import/Export actions with accessible names and hover tooltips; visually reduces the object filter size without changing its semantics; renames the visible drawing tool `Arrow` to `Vector` (legacy JSON type and `Arrow(A,B)` syntax intentionally remain unchanged); fixes visually clipped Bézier endpoint circles; replaces the incorrect crossed-line and triangle-like angle icons with line/angle constructions; and fills point glyphs in relevant tools. English/Chinese tool naming remains reversible. Existing saved documents, export rendering, interaction state machine, properties and mathematical code should be unchanged.

**Explicit non-claims:** the compact search is *not yet* a collapsible magnifier; no per-object `…` menu, configurable PascalCase names, 3D engine or new object hierarchy is delivered here. Do not remove global deletion before a tested replacement exists. Full `Vector(A,B)` syntax and naming convention are deferred to a separately tested model change, retaining backward compatibility for `Arrow(A,B)`.

### Acceptance / regression expectations for this slice

- Icon geometry stays inside the 24×24 viewBox including its stroke, and appears at 320/390/700/1440px editor widths.
- All top-bar controls remain keyboard-focusable and discoverable by screen readers (`aria-label`) and mouse hover (`title`); no hidden action loses click support.
- `Vector` is localized to `向量`, but old `arrow` objects still load/save/export without type migration or data loss.
- Object search stays usable, supports clearing and the prior large-list filter; only *visual proportions* change.
- Test malformed/legacy import, editor undo/redo, SVG and raster export, old touch/mobile scripts and repeat locale changes; do not claim browsers/devices not executed.

## Current incremental delivery: per-object actions and collapsible search

- Object rows expose one keyboard-operable `⋯` control. Its floating menu offers Hide/Show, Lock/Unlock, Delete; only one menu can be open, and Escape, Tab-away, outside pointer events, row virtualization, locale changes, resizing and project mutations invalidate it. Menu actions verify the live object identity and document generation before editing.
- Delete uses the existing dependency-aware transactional pathway. Locked targets or dependents cannot be deleted; successful removal enters Recently Deleted, remains undoable/redoable, and saves with the existing project schema. Removing an unselected object preserves an unrelated selection.
- The global Delete selected toolbar button is removed. The existing explicit Properties delete and guarded Delete/Backspace keyboard shortcut remain; neither is a substitute for the object menu.
- Search begins collapsed behind a labeled magnifier. Opening focuses the search box; closing (including Escape) clears the filter to avoid a secretly filtered list; search contents are UI state, not project schema.
- Acceptance: test menu keyboard and focus dismissal, locked dependents, cascade removal, Recently Deleted restoration, stale callbacks, undo/redo, local persistence and JSON export, filtering and hidden rows, locale changes, virtual scrolling, mobile widths and maliciously malformed imports. These are regression targets, not automatic pass claims.

## Current incremental delivery: stronger Ultra Smooth and pencil artwork (Round 5)

- Ultra Smooth now stabilizes stroke geometry in arc length with a bounded Gaussian low-pass filter in screen units. This suppresses short alternating pointer tremor; it is substantially more than extra cubic subdivisions. Only newly drawn Ultra strokes change; existing saved paths and Gentle/Medium/Strong/Off behavior are unchanged. Raw capture is never modified. Open-stroke endpoints are fixed and output is capped at 4,096 points.
- Freehand preview now uses the same cubic SVG path renderer as a committed stroke; a released mouse position can still add a final sample and legitimately alter the endpoint. No freehand-to-circle/line recognition is claimed.
- The editor title bar uses an abstract tilted pencil asset, and a matching landscape pencil-cover.svg is staged for the Tools-page card. **Homepage removal and the actual Tools-page tile edit were NOT performed**, because neither current root page exists in the uploaded source. Applying the asset alone does not change those pages.
- Acceptance: screen-space tremor attenuation, exact endpoints, finite bounded output with degenerate/malformed data, unchanged legacy modes, undo/redo and SVG/JSON export/import, storage, browser input, mobile/pointer, asset parsing, no external image dependencies. Non-Chromium/hosted screenshots and root website integration remain unverified.

## Architectural design gates for the next rounds (NOT implemented)

1. **Editable object graph:** distinct semantic IDs, stable directed dependencies, well-defined object types, recomputation order, cycle rejection, transaction rollback, import and undo compatibility. A "point on circle" stores a parent reference and a parameter; an intersection stores both parents plus explicit branch choice. Keep geometric tolerances bounded and prevent false snapping. Test tangency, multiple intersections, degeneracies and source deletion.
2. **Object-list controls:** `…` for Lock / Hide / Delete and safe global-button removal are implemented; later hierarchy, multi-select with a constrained batch-property intersection and atomic changes, and drag reorder preserving IDs/dependency semantics remain pending.
3. **UI / interaction:** collapsible search, consistent pencil emblem, compact colors, popup polygon sides, genuinely movable freehand objects, proper labeling/drag offsets, **resizable side panel widths now supported on desktop**, future movable/dockable panels, ordered collapsible tool groups, pan-vs-move hit discrimination, no action chrome obscuring the SVG; preserve touch, keyboard and screen-reader access.
4. **2D mathematical input:** searchable suggestions and paired parentheses without editing math source unexpectedly; supported `x(A)`, `y(A)`, overloaded `Circle` signatures, slider variables and dependency graph. Bounded explicit, parametric and implicit curves with discontinuity splitting and cancellation.
5. **3D mathematical engine:** generalized explicit/parametric/implicit surfaces rather than domain-specific demos. Bounded adaptive samples/triangles, worker cancellation, progress feedback, numerical limits, camera controls, lights, mesh density, position/opacity and a performance ceiling. Add vector fields, contours, domain coloring and 3D complex-function plots progressively, not as fake menu entries.
6. **Diagrams and export fidelity:** q.uiver-inspired arrow configurations, multi-edges, hooks, curves and label avoidance; SVG/raster/TikZ/tikz-cd/PDF/Asymptote exported only when representation is faithful or explicitly marked unsupported. Real LaTeX source and rendering for canvas-bound math, not silent text substitution.

## Fixed development policy for each subsequent round

- Choose **one bounded cohesive development cut** (larger connected changes are allowed, but each cut must finish within 30 minutes of implementation and verification); development, debugging, performance, compatibility and stability get equal attention.
- Maintain this **single register** by updating status and a small current-scope section, not creating per-cut requirements reports. Preserve old decisions/history using the existing archive.
- Establish test baseline first, add targeted regressions for new behavior and subtle second-order failure modes: races, cancellation, stale inputs, cross-document state, errors/rollback, cache invalidation, import/export, large datasets and accessibility.
- Deliver a changed-files-only ZIP with original website-root-relative paths (including root pages only if changed). Never overwrite MathReader application files. Validate manifest/hashes, Node, browser where available, schema, TeX and overlay installation. State test provenance and unverified limitations honestly.

## Round 12 — Geometry-first palette and clearer tool grouping (2026-11-13)

**Scope (R18, R26, partial R14/R13, current-glyph R28):** Move the unique Point action from Basic into Geometry; keep Basic as always-available Move/Pan navigation. Split the visual Geometry grid with simple, bilingual heading rows for Points & lines and Shapes & curves, without introducing false independent subtool modules. Rename the two-tool Illustration section **Others** and place it after Diagrams in the default order. Preserve its persisted `illustration` module ID and `illustration` drag-order key. Remove the redundant Basic checkbox; keep the other module visibility checkboxes until a separately tested, accessible section-disclosure redesign. Fill existing glyph vertex/anchor markers where represented while keeping shape outlines unfilled.

**Acceptance:** Point exists exactly once, inside Geometry; geometry-disabled / undo / redo returns active Point to Move while the Basic navigation tools remain reachable. Other tools, command syntax, object IDs, saved module flags, existing user-customized drag order and exported scene data remain unchanged. Keep JSON v1 schemas and old projects importable, including `modules.basic=false` (inert legacy navigation visibility flag). Rejected malformed import leaves the complete project intact. Locale flips correctly translate the new headings and tool accessible names; SVG 24×24 marker bounds stay inside icon viewBoxes. Test narrow screen/scroll, keyboard, mobile, exports, accessibility, local storage, browser regressions and performance as applicable. Do not claim actual same-origin panel-preference persistence testing from an opaque-origin browser fixture.

**Not implemented:** fully collapsible/reorderable tool subsections, a fully collapsible Settings hierarchy, removal of all remaining module checkboxes, new geometry tools, dependency-aware geometric snapping, floating Properties, parametric or 3D plotting. This is a tool-palette reorganization, not a data-model migration.

## Round 13 — Collapsible/reorderable sections and Settings consolidation (2026-11-13)

**Delivered (R13, R15; R14 remains Partial):** Four drawing tool sections — Basic, Geometry, Diagrams and Others — and five settings subsections — Plotting, Geometry options, New object style, Page & appearance and Interface — have independent keyboard-accessible disclosure buttons. Settings itself has a parent disclosure; font and Auto-Move preferences move into the Interface subsection. The header gear opens Settings, including its Interface subsection, and focuses Font (also opens the right drawer on narrow screens). Dedicated drag handles reorder tools among tools and settings subsections among settings, with Alt+Up/Down keyboard support. Settings stays after the tool groups; the old Toolkits checkboxes are removed. All this is presentation state, recorded under the existing `mathillustrator-layout-v1` local preference key, **not** added to project JSON or undo history. Old `sections` preferences remain readable; the historic `plotting-` identifier is migrated to `plotting`. All existing `settings.modules` values, including false legacy values, remain validated and serialized but become inert visibility flags; imported scenes are no longer kept inaccessible by an obsolete checkbox. No version bump, change to IDs, geometry commands, model, math exports or legacy examples.

**Acceptance:** expand/collapse every tool and settings section without editing the project; parent/child nested disclosure state remains independent; drag handles do not start drags from inputs/buttons; keyboard reorder and real HTML5 drag cannot move settings out of Settings; existing custom section orders restore with legacy keys, locale changes retranslate dynamic aria labels; original font and Auto-Move choices still work; cog focus works in narrow drawer; no clipping of numeric inputs, swatches, color pickers, or geometry tool icons at 320–1440px. Existing object, selection, lock, Recently Deleted, undo/redo, history, export/import/invalid-import rollback, local storage conflict protection and 3,000-object behavior must remain valid. The new preference key object is local UI-only: it must not alter `settings.modules`, scene serialization, or trigger autosave. An offline localStorage shim tests preference serialization/restoration but is **not** real-origin browser persistence; live-site and assistive device checks remain unverified.

**Intentionally deferred:** independently collapsible/reorderable internal Geometry subgroups (R14), movable/resizable top-level panels (R45), multi-select/reorder of scene objects (R04), and other substantial mathematics features.

## Round 14 — Independent Geometry subgroups (2026-11-13)

**Delivered (R14):** Split the Geometry palette into four semantically labeled, independently collapsible and reorderable tool categories: Points & lines (Point, Segment, Vector, Infinite line, Angle); Circles & conics (Circle, Ellipse); Polygons (Rectangle, Polygon, Regular polygon); Curves (Polyline, Bézier). Preserve the top-level Geometry disclosure and its independent ordering with Basic, Diagrams and Others. The categories are purely presentation: tool IDs, object types, canvas hit-testing, command syntax, exported SVG/TikZ/JSON, semantic graph and undo/redo remain unchanged. Each category has an accessible disclosure button and separate drag handle; Alt+Up/Down reorders within Geometry only. Collapse/ordering is stored in the existing `mathillustrator-layout-v1` preference record as `collapsed[geometry-…]` and `geometryGroups`, and never enters project JSON or autosave. Earlier `sections` orders and records with no `geometryGroups` retain their old top-level order and receive default subcategory order. Duplicate, foreign or malformed group IDs are ignored; missing IDs are appended.

**Acceptance and evidence:** Verify 12 unique Geometry tools under their intended groups, four proper semantic headings, independent nested/parent disclosure, keyboard and actual HTML5 drag reordering constrained to siblings, no mutation to current drawing/selected tool/undo state, preference serialization/hydration, corrupted/legacy preference normalization, English/Chinese locale changes (including Chinese-first startup), 320/390/700/1440px, malformed project import rollback, color/appearance controls, object menu, freehand, touch, storage, and large-scene performance. Preserve active test selectors rather than allowing nested toggles to be mistaken for top-level controls. **Unverified:** real-origin cross-reload storage, browser/OS accessibility devices, physical stylus and hosted-site integration. These acceptance targets are not claims of tests not yet run.

**Deferred:** Moving/resizing principal panels (R45), multi-selection and object-layer drag ordering (R04), magnetic dependency snapping/intersections (R07–R09), and parametric/implicit/3D plotting.

## Round 15 — Desktop sidebar width resizing (2026-11-13)

**Delivered (R45 sizing complete):** Add unobtrusive vertical drag handles at the inner edges of the Objects and Tools panels for viewports above 700 CSS pixels. Drag with pointer, use Left/Right arrow keys (Shift for a larger step), Home/End for safe minimum/maximum, or double-click the separator to reset that panel's default width. Both handles have keyboard-focusable vertical separator roles and bilingual labels. Constrain open panels to 190–620 CSS px and retain at least 240 CSS px for the canvas; collapsed desktop rails use the existing 52 px width. Resizing only affects panel and SVG viewport pixels, not the mathematical model, zoom scale, user-created objects or history. Widths are stored under `sidebarWidths` inside existing `mathillustrator-layout-v1` browser-local preferences, not serialized in project JSON. Reopening a collapsed panel restores its preferred width; narrowing the desktop viewport clamps its display without overwriting the preference; restoring a wide viewport recovers its desired size. Mobile (700px or less) retains 42px rails and fixed-size drawer overlays with hidden resize handles. Older preferences without widths receive responsive defaults, and malformed/foreign values are ignored. Explicit drag cancellation (Escape, pointercancel, lost capture, blur) rolls back visually without writing a preference. No change to root-site pages, MathReader files or scene schema.

**Acceptance:** independent drag of both panels, accessible focus and keyboard controls, pointer capture outside a panel, cancel/rollback, double-click reset, collapse and reopen, responsive resizing 701–1440px, mobile drawer and touch guard, saved preference hydration and corrupt preference fallback, English/Chinese labels, preserved object export and undo/redo, no surprise scene auto-save or history entry, no canvas under 240px on supported desktop widths, no dependence on external services. Actual browser-origin preference persistence, physical touch/stylus, Firefox/Safari and assistive technology hardware remain unverified by the isolated fixture.

**Deferred:** floating/dockable/free-position panels, independent vertical Properties split, responsive custom drawer widths and tablet-specific gestures. These are not implied by resizing support.

## Round 16 — Resizable and floating Properties inspector (2026-11-13)

**Delivered (R45 further partial):** The left Properties inspector now has an independent horizontal splitter for its docked height, with pointer dragging, Up/Down keys (Shift for larger steps), Home/End and double-click reset. A **Float** control detaches just the Properties inspector into a freely movable desktop window; drag the header to move, drag its lower-right corner to resize, use Alt+arrow keys on the focused header to move, or use arrow keys on the corner to resize. **Dock** returns it to the Objects panel without changing the current selection or project contents. Each resize/move/collapse/docking preference uses the existing browser-local `mathillustrator-layout-v1` key under a validated `propertiesPanel` object; it is not scene/project JSON and does not add undo history. Last saved sidebar widths, Geometry section order and object-list scroll remain separate. Folded inspectors keep a visible header, and the floating inspector remains available when Objects is collapsed. At 700px and below, the panel automatically renders inside the left drawer and hides drag handles; returning to desktop restores the preferred floating layout. Invalid stored dimensions/modes fail back to safe defaults, and viewport shrink clamps display without overwriting the larger saved preference. Escape/pointercancel/capture loss/window blur abort in-flight pointer changes. English/Chinese keyboard labels are provided.

**Acceptance and evidence:** Test dock splitter, floating movement/sizing, keyboard adjustment, reset, hidden/collapsed Properties, opening Objects rail while floating, viewport resize crossing the mobile threshold, browser preference mock-reload, malformed stored values, undo and saved project JSON invariance; test a focused Chromium scenario plus Node geometry unit tests and existing current interaction regressions. Any unrun browser tests or actual hosted-site/origin preference persistence must be explicitly marked **not verified**.

**Still pending:** R04/R43 multi-selection and group bulk Properties (R44), docking/rearranging the entire Objects or Tools sidebars, multiple simultaneous independent inspectors, window-to-window transfer, and complete assistive-technology/device/browser matrix. A floating single-object inspector does not imply that bulk editing or all-purpose MathReader-style docking is complete.

## Post-Round-16 urgent repair — startup and cohesive cover (2026-11-13)

**Reproduced failure:** The uploaded `src/app.mjs` imports `closeFreehandStroke` from `src/geometry.mjs`, which did not export it. Chromium rejected module linking before initializing the tool palette, leaving the entire drawing UI apparently loaded but nonfunctional. This is more severe than a collapsed section preference. The prior 173/173 claim cannot be treated as proof of this ZIP: our first independent run gave 169/170 Node and browser startup failed.

**Repair scope:** Implemented the missing validated helper with open / near / always closure modes, preservation of original samples, pixel-bounded endpoint proximity and corner-versus-tangent classification. Rendering now respects `joinStyle` instead of smoothing corners away; exported SVG and the drawing preview use the same geometry. Corrected the contradictory old default-setting assertion to the current `near` default. The app entry and direct geometry import receive a one-time URL cache discriminator so a mixed cached/stale JavaScript pair does not silently persist. The already-referenced cover `assets/pencil-cover.svg` now contains a self-contained image illustration in MathReader's navy/blue/white palette (no external network request), and the small editor pencil uses corresponding colors. No site-root homepage or Tools HTML, MathReader files, scene storage key, object IDs or project schema changed.

**Verification (actual, extracted ZIP working copy):** `node --test tests/*.test.mjs` PASS **173/173**, including three new red/green geometry checks; `node --check` on `src/geometry.mjs` and `src/app.mjs` PASS. 16 applicable isolated Chromium scripts PASS: smoke, edges, mobile, object menu, naming, pencil/ultra smoothing, style grid, tool palette, numeric compact, palette sections, Geometry subgroups, LaTeX/localization, sidebars, floating Properties, touch and storage. XML-parsed SVGs and a Chromium data-URL image preview show the cover renders. The only two root-site scripts were not run because this ZIP does not include the authoritative root pages and shared site assets; localhost origin navigation is administrator-blocked here. Live deployment, CDN cache, Safari, Firefox, Edge and physical input remain unverified.

**Regression prevention:** A release that imports an unavailable named module export must fail the browser-startup gate; checking `node --check` or clicking visually in static HTML is insufficient. Do not continue R45 full Objects/Tools floating until the repaired overlay is deployed and the working tool palette confirmed.

## Round 17 — Floating Objects / Tools and interface consistency (2026-11-13)

**New user refinements (retain the original requests):**

| ID | Requirement | Status |
|---:|---|---|
| R64 | The 11 common colors look odd; display **10** in a neat **2 × 5** layout. | Done — 10 fixed palette choices; default new-object stroke/fill are five per row × two rows. Native custom picker remains. |
| R65 | Selected-object Properties has enough room: display the colors in **one horizontal line** instead of wrapping. | Done — each eligible full-width property palette has a ten-swatch row, with Stroke and Fill stacked rather than crammed into narrow half-columns; Width/Opacity still share a compact row. |
| R66 | Default MathIllustrator theme should match the main homepage, and the tutorial should share that theme. | Done with caveat — no previous editor override: accept valid site theme value (`theme`, `site-theme`, `shaodaji-theme`, `shaodaji_theme`); otherwise use the homepage screenshot's dark-blue default. An existing explicit MathIllustrator Light/Dark selection takes precedence; the tutorial reads the same preference, updates on storage/pageshow and uses the editor's variable palette. Exact deployed homepage storage key and live site are not supplied for cross-page confirmation. |
| R67 | Switch between English and Chinese with one click, like MathReader. | Done — single click on the current language control toggles English/中文 without opening a native menu; Enter/Space do likewise, while legacy programmatic select/change and settings persistence remain compatible. Chinese labels for Objects/Tools dock controls are included. |
| R68 | Learn from the broken Round 16 startup and prevent analogous blank-app releases. | Process rule, implemented test — resolve every internal named ES-module import to an actual export and execute an actual Chromium startup smoke that asserts working tools and commands, not merely syntax/lint or static DOM. These checks must gate future ZIP deliveries; the repaired Round 16 source remains the baseline. |

**R45 implementation completed in Round 17:**
- Detachable Objects and Tools panels have independent Float/Dock buttons, floating drag headers, resize corners, safe offscreen clamping, keyboard move (Alt+arrow) and resize (arrow; Shift accelerates), Escape/lost-capture/blur cancellation without preference writes, and original-position restore rails.
- The controls retain existing original object/tool DOM nodes, handlers and drawing IDs; **only** the sidebar DOM is reparented, never the SVG canvas or mathematical model. Dock widths, Properties geometry, tool-section order and scene history remain separate.
- On narrow screens (≤700px), both main panels re-dock automatically into the existing mobile drawer/rails without erasing the preferred floating positions or dimensions; returning to desktop restores them. A focused floating control becoming hidden in a mobile drawer redirects focus to the visible drawer trigger.
- Preferences are stored within the existing `mathillustrator-layout-v1` under independent `floatingPanels.left/right` objects, normalized against malformed, inherited, foreign or out-of-range persisted values; no change to editable project schema or export semantics.

**Verification and limits:** Round 17 is verified in offline isolated Chromium and Node test runners (see the cumulative `docs/quality/TEST_REPORT_CURRENT.md`), not at the deployed URL. The full homepage `index.html` and Tools root files were absent from the current uploaded source, so they were not touched or reverified. Very small browser windows may necessarily show a scrollable floating panel; the header and docking controls stay accessible. The root-site theme storage key should be confirmed against the latest full site source if provided, rather than guessed or replaced from an old copy.

**Recommended next cut (Round 18):** selectable multiple objects with bounded property edits and undo/redo, beginning with Ctrl/Shift selection and a minimal multi-selection state UI; defer grouping, hierarchy changes and 3D to subsequent focused cuts.

### Round 17 refinement — compact object controls and reorder feedback (2026-11-13)

These requests amend the existing Round 17 interface decisions; they do not reopen the full R45 or create a new independent requirements register.

| ID | User requirement | Implemented status and acceptance |
|---:|---|---|
| R69 | The lone `?` between an object's Name and Stroke wastes a row; show it directly after **Name**. | Done. Freehand vertex, live-reference and function sampling hints are consolidated beside the Name caption (keyboard focusable, with an accessible description and hover title); no loose block-level help is inserted between Name and appearance. Verify each applicable object type, bilingual Name, mobile/docked/floating Properties and unchanged edit history. |
| R70 | Dragging a reorderable section needs MathReader-like highlighted borders. | Done. A legal drop target is outlined in the current accent and marked on its **top or bottom** insertion edge; highlight clears on drag end, canceled drag, valid drop and moving off the section. Works for independent Tools, Settings and Geometry section groups; keyboard Alt+Up/Down retains its previous behavior. No model/scene change. Exact pixel parity with the separately maintained MathReader source is not asserted. |
| R71 | The upper-right toolbar Settings cog is redundant. | Done. Removed the cog and its associated event/ARIA references, retaining the single Settings collection inside Tools, including its mobile drawer entry. No duplicate settings overlay. |
| R72 | Hide, Lock, Delete should be icons with meaning shown on hover. | Done. The existing contextual object menu now displays three recognizable SVG icons (eye / padlock / trash), with native titles, visible CSS hover/focus labels and localized accessible names. Hide/Show and Lock/Unlock states change icon and tooltip together; Delete remains disabled if locked dependents forbid it, with an explanatory tooltip. Escape, arrows, focus return, stale-object guard and history/undo remain intact. |

**Quality gate:** A new `browser_ui_refinements_round17.py` exercises icon names and SVG-only presentation, hover/focus tooltips, Chinese localization, inline Name help, drag-over highlights, dragend cleanup, valid ordering, mobile menu and project export invariance. Historical focused section and menu scripts are updated only where the removed cog or now-iconic menu intentionally changes their assertions. The Node import/export gate and startup Chromium smoke from R68 remain mandatory. Do not count timed-out regression attempts as passes.

## Round 18 — Joining magnets and editor consistency (2026-11-13)

**Source provenance:** reconstructed **only** from the user-supplied `mathillustrator(1).zip` (Round 16) and the delivered `mathillustrator_round17_overlay.zip` placed on top; the latter contains the repaired startup geometry export. Retain every unrelated release and historical requirement. This is a new cumulative subsection, not a separate requirements register.

| ID | Latest user requirement | Acceptance/status |
|---:|---|---|
| R73 | Remove the redundant **Always close** free-curve setting. | Done — only Keep open and Join nearby ends are offered for new changes. Old JSON settings with `freehandClose: "always"` remain valid and render identically; a hidden legacy option can represent such projects without silently changing their data. |
| R74 | With joining selected, if the start or finish of a free curve comes near an object, magnetically absorb/snap that endpoint onto the object. | Done — when the joining option (`near`) is active, both endpoints snap to nearby visible point/object geometry within **16 screen pixels**, including points, lines/segments/vectors, circle/ellipse perimeters, rectangles, polygons, Béziers, freehand paths and diagram node/text centers. Start snap is fixed at pointer-down; finish snap updates in preview and at pointer-up. An on-canvas circular indicator appears on affected endpoints. Existing near-end closure corner/tangent classification is applied *after* snapping, with same final SVG and saved JSON. Open mode disables both magnet and automatic closure. This is **coordinate attraction, not persistent geometric dependency**: later movement of a target does not reconfigure a saved freehand stroke. Smooth curves and ellipses are approximated by bounded polylines for proximity; unusually long old freehand paths are reduced to bounded segment samples. Hidden/fully transparent targets are skipped. No schema changes, hidden writes, or extra model IDs. |
| R75 | Tutorial language must follow editor language; its two language buttons are redundant. | Done — removed tutorial's English/中文 buttons, reading the validated `mathillustrator-layout-v1.language` preference on open and updating on storage, pageshow and focus. Theme inheritance is unchanged. Browser language synchronization beyond one origin is not asserted. |
| R76 | Hovering any `?` should not display a second question-mark cursor. | Done — neutral cursor on `.mini-help`, pointer on keyboard-operable hints; existing accessible hint titles/labels remain. |
| R77 | There is no need for a `?` explaining Hidden. | Done — removed the Hidden-row help bubble, while retaining the visible checkbox and localized label. |
| R78 | Always show the search input next to the magnifier; magnifier is only an icon, never a clickable control. | Done — persistent accessible search input on desktop/mobile drawers, decorative `aria-hidden` icon, Escape clears a nonempty filter but does not collapse it. This supersedes R57. |
| R79 | Recently Deleted should show original object names, rather than only an object count. | Done — each deletion entry displays the stored name(s) of all objects removed together, including dependents, with timestamp and restore action. Missing legacy names fall back to stored IDs. Existing snapshots, IDs, undo/redo and restore validation are unchanged. |
| R80 | Switch the positions of Bring forward and Center view. | Done — the Properties action grid is reordered Delete → Center view → Send backward → Bring forward. Existing actions and history semantics are unchanged. |

**Subtle regression contract:** Gating remains named-import/export integrity and a live-in-Chromium editor startup, plus Node and focused Chromium tests. Verify start and end separately, objects hidden/zero opacity, view zoom tolerance, preview/final equality, cancellation, self-closing corners, old `always` JSON, open-mode disablement, responsive search, keyboard actions, original names for cascading deletions and restore, and cross-tab tutorial localization. A ZIP must contain only files genuinely changed relative to the supplied Round 17 overlay, rooted at `mathillustrator/` and not the unrelated MathReader app or root homepage. No Git commit or hosted-site deployment is asserted.

**Recommended Round 19:** multiple-object selection (R43/R44) as an independent bounded cut, keeping safe shared property mutations, undo/redo and rectangular-selection keyboard behavior separate from 3D.

## Round 19 — Focal ellipses, point snapping, and automatic navigation (2026-11-13)

**Supersedes the Round 18 next-cut suggestion.** The user requested a focused geometry and interface cut before multi-selection. Requirements below amend—not replace—previous decisions, including historic two-reference ellipse compatibility, R74's coordinate-only free-curve magnets, R45 floating/docking, and the Round 16 release/startup regression lesson.

| ID | New user requirement | Status / implementation acceptance |
|---:|---|---|
| R81 | Default Ellipse construction uses two foci and a third point on the ellipse, and its icon displays two solid focus circles. | **Implemented.** Three canvas clicks create a focal ellipse with `refs.length=3`; the third point is a point *on* the ellipse, not the second bounding-box corner. Rotated ellipses preserve focus direction and third-point distance sum in SVG, local drawing, geometric attraction and TikZ. A dashed live preview appears after the second focus. Reject a third point on the focal segment without adding objects/IDs or switching modes. Stable v1 JSON retains legacy two-reference opposite-corner ellipses (including degenerate imports); command input accepts legacy `Ellipse(A,B)` and new `Ellipse(A,B,C)`. The focus dots appear in the tool icon; they do not add separate SVG objects or IDs. Renderer, bounded geometric snapping approximation, world bounds, Fit and TikZ preflight must agree. |
| R82 | When placing or moving a point near another visible object, magnetically absorb the point, controlled by a checkbox. | **Implemented (coordinate attachment).** `Geometry options → Snap → Snap points to objects` defaults ON as document setting `snapObjects`, independent of `snapAnchors` and grid snap. Within 16 CSS-screen pixels, newly placed or manually dragged point coordinates snap to visible supported object perimeters/strokes/centers using R74's same attraction algorithm. Existing anchor priority remains when enabled. Hide/zero-opacity, nonfinite geometry and self/dependent targets are excluded when dragging a point. **No dynamic dependency or new reference** is added: moving the target later does not follow it. Legacy JSON without `snapObjects` loads with ON, false remains false; malformed values rejected and no silent fallback. |
| R83 | Plotting settings do not need a question-mark help icon. | **Implemented.** Removed the heading hint without affecting Plot detail. |
| R84 | Geometry options should contain Snap and Show subsections for their respective checkboxes. | **Implemented.** Inside Geometry options, Snap contains Snap interval, Snap to grid, Snap to existing points and Snap points to objects; Show contains grid, axes, point labels and point label placement. English/Chinese names use the same interface localization, preserving source IDs and persisted settings. No extra top-level settings panels or new preferences. |
| R85 | Properties floats by default and cannot collapse while floating. | **Implemented.** Absent/invalid layout preference defaults to floating on desktop; explicitly saved `docked` mode remains docked. Floating Properties is *always expanded* and its −/+ button is disabled; docking restores the prior collapsed state. On mobile Properties is rendered in the left drawer and can collapse normally, without overwriting the desktop floating preference. Default new inspector position/size opens as a compact 300 × 320 window at x=320, y=100 on a 1440px desktop, clamped safely to the viewport to reduce coverage of central drawing. Previous saved window positions and sizes always override that default; keyboard accessibility and resize behaviors are retained. Never store layout in project JSON or undo history. |
| R86 | Add a default-on checkbox for automatically returning to Pan after using other construction tools once, and switching Pan to Move when dragging over an object. | **Implemented** under Interface as `autoPan` browser-only layout preference (defaults true). Successful single-shot tools (Point, two-point tools, 3-click ellipse, completed multi-vertex constructions, nodes/text, morphisms, freehand) return to Pan; incomplete/invalid/canceled gestures do not. When Pan is active, dragging on an unlocked object beyond a small motion threshold changes to Move and selects it; point/node/text support coordinate dragging, other shapes become selected for their editable controls; tapping without dragging does not switch. Turning the option off disables both automatic transitions. Replaces the prior point-only auto-Move checkbox; previous saved scene content is not modified. |

**Subtle regression gates:** Import/export compatibility and historical 2-reference ellipse remain intact; no nonfinite/degenerate new ellipse and no false successful commit. Check rotated focal ellipse SVG and TikZ output, undo/redo, live draft cancellation, snapping priority and self/dependent exclusion, disabled-snapping coordinate retention, dynamic float/dock viewport changes, keyboard/localization, independent preferences, multi-touch interruption and browser module import/export integrity. Client asset module URLs are release-versioned to avoid the Round 16 cached-bundle startup failure. Do not infer live hosted-site verification from isolated browser tests. Relevant original requirements remain in this single cumulative register; no new separate requirements file.

**Recommended Round 20:** Multiple-object selection and coordinated style edits with rectangle selection and undo/redo, after broad geometry/UI regression verification.

## Round 20 — compact settings and tutorial-only explanations (2026-11-13)

**User-requested final UI cleanup before the next development chat.** This round builds strictly on Round 19 and preserves all prior requirements R01–R86. In particular, the Round 17 request R69 to place a `?` beside Name is **superseded** by R87: no explanatory question-mark bubbles anywhere in the editor. The earlier neutral `?` cursor rule R76 becomes unnecessary because the bubbles are gone. The title-bar **Tutorial** access remains as a non-question-mark book icon, preserving discoverability and keyboard/ARIA access. Hover/focus names for actual action icons (Hide, Lock, Delete) are *not* explanatory notes and remain required by R72.

| ID | Latest user requirement | Status and acceptance |
|---:|---|---|
| R87 | No `?` or explanatory notes anywhere in the editor; explain all controls fully in the tutorial instead. | **Done.** Removed inline object Name, label, arrow-route and collision `?` bubbles, canvas-mode help suffix, transparent-export bubble, construction hint, section-reorder paragraph, and explanatory import/export paragraphs. The toolbar tutorial `?` is replaced by a book SVG with localized accessible title. Removed the empty/locked inspector prose, retaining concise status. Crucial user-action validation and storage/conflict alerts remain visible, as they are not optional help text. All removed behavioral details are moved to expanded **English and Chinese** quick-guide sections, including curve joining, labels, routing limitations, snapping, keyboard reordering, transparency and TikZ. One-click language and inherited theme still apply to the tutorial. |
| R88 | Shorten excessively verbose combo-box choices; if the caption cannot display fully, it is too long. | **Done for the active controls.** Shortened Plot detail, Free curves, Curve smoothing, Point label placement, Object naming, Canvas, Export area, Raster resolution, arrow styles and dynamic arrow routing, preserving all stable option `value`s and legacy `always` import support. EN/ZH rendered-width tests check **all options** in nine primary Settings selectors at desktop, tablet and mobile widths of 1440/900/700/390/320px; not just the selected default. A4 and Letter remain landscape formats, explained in the guide. |
| R89 | Geometry options should have a more compact layout. | **Done.** Snap and Show are compact, visually separated subcards; short checkboxes share two columns. Snap interval remains width-bounded, Show label placement stays readable, and geometry selects align on a compact grid. Checked normal/translated labels, wrapping and responsive panel widths without altering snapping defaults, values, geometry, or persistence. |
| R90 | Settings as a whole should be more compact and attractive. | **Done in current scope.** Tightened section whitespace, line heights, select/input heights, label/value alignment and the appearance grid; reduced redundant explanatory prose. Retained drag/drop borders, keyboard focus, low-width mobile drawers, independent floating panels, full touch targets and EN/ZH labels. No new global preference or scene field. |
| R91 | The rectangle showing Stroke/Fill color must sit **right of** its label, not underneath. | **Done.** Each color input now shares a horizontal label row in both New object style and selected-object Properties; common swatches remain 2×5 in the new-object panel and a single ten-swatch row per property in the floating Properties inspector (R64–R65). All existing custom colors, object IDs, accessibility labels, undo/redo and JSON are unchanged. |

**Release lesson and verification:** Enforce Round 16 named-import/export and real Chromium startup smoke checks. Run all Node tests, standalone EN/ZH responsive dropdown-width checks, new appearance alignment checks, actual Properties editing, import/export and undo, and prior applicable Chromium suites. Do not treat a timed-out batch as a pass; independently rerun affected suites. No root-homepage, MathReader, project schema, object ID, autosave key or Git changes. Public deployment, browser-cache mixing, Firefox/Safari, hardware stylus, and actual site-root navigation remain unverified.

**Recommended Round 21:** Start bounded multi-object selection (Ctrl/Shift click and rectangular selection), then coordinated editable styles with a single undo transaction. Do not combine with full grouping, 3D, or geometric dependency engines in one cut.

## Round 21 — multiple selection and coordinated styles (2026-11-13)

**Scope / historical preservation:** Continue Round 20 unchanged model schema and semantic dependency engine. R04, R43 and R44 are partially implemented as described in the original matrix; none of their deferred clauses is silently marked complete. The selection set is transient editor state (not project JSON, browser-local layout preference or object ID). No grouping, z-order group drag, bulk delete, simultaneous anchor move or 3D rendering.

**Delivered / acceptance:** In Move, Ctrl/Cmd or Shift click toggles membership on canvas and on Objects rows. Ctrl/Cmd-click still cycles overlapping canvas hits. Focused list rows also allow Ctrl/Shift+Enter/Space. Click replaces selection; Escape clears it. Drag from empty canvas for rectangle selection; left-to-right requires whole rendered object bounds, right-to-left accepts intersecting bounds, Shift+drag unions additional hits. A 4px threshold rejects accidental rectangle taps. Cancel, blur, pointercancel, lost capture and multitouch do not commit temporary geometry; touchscreen one-tap construction/selection remains as before. Current visible selected objects are highlighted in list and drawing.

**Safe bulk property contract:** The existing Properties inspector renders a compact count (including locked) and bulk Stroke, Fill, Line width, Opacity and, for points, Point radius. Every change applies atomically through existing `update`/`validateDoc` with one undo record. Only eligible **unlocked** targets are edited; Fill is restricted to the same types as the original single-object inspector, Point radius to points/midpoints; all unrelated style fields, links, IDs, naming, ordering and untouched objects remain unchanged. Mixed numeric values start blank instead of claiming a common value. Invalid inputs reject/rollback and stale/replaced project control callbacks fail closed. Selection reconciles on deletion, undo/redo, new/imported document and storage-conflict reload; it is not included in SVG/TikZ/PNG outputs or downloaded JSON. English and Chinese selection count and mixed-value accessibility are supported.

**Focused acceptance evidence:** `node --test tests/*.test.mjs`: **190/190 PASS**, including three new pure selection tests and the static named-export integrity guard. Real headless Chromium `browser_round21_selection.py`: **PASS** for Ctrl/Shift and keyboard, window marquee, Escape cancellation, locked/ineligible filtering, mixed values, atomic styles with JSON and undo/redo, EN/ZH text, and 390px drawer. The carried-forward **24/24 applicable isolated Chromium scripts** also passed individually on this source, yielding **25/25** including the focused Round 21 test. Browser tests inline identical local modules in `page.set_content`; real deployed HTTP/MIME/cache, other engines and physical mobile hardware remain unverified.

**Next cut:** Dedicated selection affordance and coordinated layer-order or motion semantics with dependency/lock guards, only after reviewing interaction choices.

## Round 22 — permanently docked panels, compact style controls and geometric polish (2026-11-13)

This cut supersedes the **Float/Dock portions of R45 and R85** by explicit user instruction, but preserves their historical descriptions above. Previously saved panel preferences must never re-enable floating. Continue all other R01–R91 acceptance contracts, including Round 21 transient multi-selection, undo/redo, old JSON, native mobile drawers and two-language tutorial-first explanations. Do not reintroduce inline `?` help.

| ID | New / amended user requirement | Status and acceptance |
|---:|---|---|
| R92 | Properties should be docked by default; no floating support. | **Implemented.** Always rendered beneath the Objects list in the left sidebar. Collapsible ± and resizable dock height remain; persisted `propertiesPanel.mode='floating'` is normalized to `docked`. Obsolete Float control is hidden and cannot be activated. Panel geometry is editor-only, not saved in project JSON. |
| R93 | Objects and Tools must not float either. | **Implemented.** No detachable side panels or float/restore controls; retained desktop width drag/keyboard adjustments, collapsible rails, reordering of Settings, and left/right mobile drawers. Historical floating preferences no longer control the DOM. |
| R94 | Stroke/Fill in Properties should use the new-object style's matching two-column layout. | **Implemented.** Both use paired compact color picker+2×5 swatch grids. Fill still appears only for eligible object types; mixed-value bulk styles remain safe and retain locked filters. |
| R95 | Align settings controls consistently, including raster scale, theme, regular polygon sides and background color. Swap Theme before Background. | **Implemented.** Aligned Settings value-column edges regardless of control type; compact color rectangle starts at the same horizontal value column as the selectors; Theme now precedes Background. Stable storage `value`s preserved. |
| R96 | Line width, opacity, and point size inputs must be short and appear to the right of their labels. | **Implemented.** Inline numeric fields in both New object style and Properties, for single selection and applicable bulk style edits; numeric validation and single-step history unchanged. |
| R97 | Focal-ellipse construction must work when nearby point snapping causes unexpected rejection. | **Implemented targeted correction.** Prevent the second distinct focus from being merged into an earlier anchor, and if snapping the third click onto a focal-segment anchor would invalidate an otherwise valid ellipse, retain the actual click; no invalid geometry, IDs or ghost points. Exactly collinear/degenerate third points are still correctly rejected. Historical two-reference ellipses remain compatible. |
| R98 | Remove the noticeably straight/jerky automatic freehand closure seam and smooth aggressively. | **Implemented targeted correction.** Non-tangent near-closure keeps its intentionally non-smooth final corner (R83 historical decision) but the short bridging segment is a tangent-shaped cubic, not an abrupt straight line. Smooth-tangent cases retain cyclic interpolation; raw stroke samples, JSON and export consistency are preserved. |
| R99 | Default curve smoothing must be Ultra-smooth; use fewer sampled points and numerical methods for smoothness. | **Implemented for new General projects.** Arc-length Gaussian smoother now samples ~3.8 screen pixels apart (formerly 2.5), with a stronger adaptive low-pass (max sigma 14 instead of 9 pixels), bounded by 4096 samples. Existing saved projects and explicit user choice remain intact. |
| R100 | Text creation accepts LaTeX; diagram and morphism text should default to LaTeX. | **Implemented.** Ordinary Text accepts `$…$` or leading TeX-command input, validates and saves `textMode='latex'`, while plain text remains available. Properties can switch mode. Diagram node and all newly created morphisms default to LaTeX (including empty labels); existing labels/modes are unchanged. No silent fallback on unsupported LaTeX. |
| R101 | Explain what export area and export guides mean without UI help bubbles. | **Implemented.** Shorter editor names `Image bounds` / `View` / `Page` and `Grid/axes in export`, with exact EN/ZH tutorial explanations of viewport vs paper crop, grid/axes visibility, raster resolution, image transparency and SVG/JSON limitations. No additional explanatory UI notes. |

**Regression gates:** Real Chromium startup and named import/export integrity, including direct model/geometry dependency; editor-only stale floating preferences and mobile drawer; single/bulk style alignment and undo; malformed numeric rejects; focal ellipses where nearby anchors would swallow distinct foci or a third point, plus degenerate collinear errors and old two-reference ellipse; freehand closure/corner/smooth seams with no NaNs, safe smoothing under long strokes; LaTeX/new plain text, labels and export; persistent JSON and bilingual settings widths. Old floating-panel browser scripts are historically retained but **no longer applicable** after R92/R93. Tests must report actual executed counts and limits in TEST_REPORT_CURRENT.md, not infer deployed-site success.

**Recommended Round 23:** Fine-grained freehand curve visual-quality evaluation using representative mouse/stylus traces, followed by any evidence-based seam/curvature corrections. Do not combine with grouping, 3D or full dependency-motion operations.

## Round 23 — clearer tutorial and progressive GeoGebra-inspired Geometry expansion (2026-11-13)

This section continues **R01–R101** without deleting or renumbering prior decisions. In particular, R92–R93 dock-only panels, R99 ultra-smooth default, R100 LaTeX text semantics and R21 multi-selection remain in force. Geometry expansions should remain cohesive across **future rounds** until the full requested catalog is satisfactory; listing a future tool here does **not** mean it has been implemented.

| ID | User requirement | Current implementation / acceptance |
|---:|---|---|
| R102 | Tutorial type is too small, and long paragraphs must be broken into more readable bullet points. | **Implemented for the current bilingual quick guide.** Body copy and bullets are 16px at comfortable line height; headings are larger; guide is wider but mobile-responsive. Long EN/ZH passages split into short bullet points with the original meaning and action details retained. |
| R103 | Free Curve should belong to Curves rather than the unrelated Others group. | **Implemented.** Free curve appears once, in Geometry → Curves; the redundant Others group is removed. Existing freehand objects, settings and routes are unaffected. |
| R104 | Text should belong to Diagrams. | **Implemented.** Text appears alongside Diagram node and Morphism, retaining both plain and LaTeX text modes. |
| R105 | Expand the first three Geometry subsections significantly, using GeoGebra as a reference. | **First tranche implemented; further expansion pending.** Points & Lines: live Midpoint, Ray, Perpendicular bisector. Circles & Conics: Diameter circle (dynamic midpoint+circle), Circle through three noncollinear points. Polygons: three-click Triangle, four-click Quadrilateral. These are real editable/undoable objects, not placeholder menu entries. They retain IDs and JSON semantics; degenerate inputs fail transactionally. |
| R106 | Toggle a compact, essential geometry set versus the full tool catalog; enabled means essential only. | **Implemented.** Geometry → `Essential only` (中文 `仅基本工具`) starts checked for new editor layouts. Unchecking reveals advanced buttons without altering geometry, project JSON, undo or drawing exports. The choice is stored in editor layout preferences, not serialized into project files; mobile/desktop and localization are covered. |
| R107 | Add many more curve tools as Geometry develops. | **First tranche implemented; more pending.** Added editable reference-based Spline and Closed spline; ≥3 vertices and Enter to finish; closed spline interpolates a smooth join. Free Curve, Polyline and Bézier are grouped with them. Follow-up curves may include arcs, parametric Bézier chains, conics, offsets, locus, tangents and curves defined by functions, with explicit algorithms and regression checks. |
| R108 | Grow Geometry steadily, with implementation and checks in every relevant development round, until the catalog and interaction quality are satisfactory. | **Ongoing requirement.** Prioritize complete workflows (creation, preview, safe dependent motion, undo/redo, JSON import/export, SVG, responsive EN/ZH) over a large number of nonfunctional buttons. Use GeoGebra's tool taxonomy for ideas, not untested imitation. |
| R109 | Preserve compatibility with existing construction semantics and formats while adding new geometry. | **Implemented for current tranche.** The project remains schema version 1; new referenced object types are `ray`, `perpBisector`, `circleThrough3`, `spline`; UI-only `circleDiameter`, `triangle`, `quadrilateral`, `closedSpline` generate supported semantic objects. Legacy object types, historic two-point ellipses, old saved tool preferences, lock/visibility, shared style, mobile drawer, and morphism routing are not rewritten. TikZ export must explicitly disable for unsupported visible geometry rather than silently discard it. |

**Deferred geometry roadmap — not implemented as of Round 23:** perpendicular or parallel through a specified point; angle bisector, tangents, intersection point and midpoint of segment; circle by center-radius, three-point arc, circular sector, semicircle and circle through more constraints; regular polygon by edge, rigid polygon, vertex editor; conic through five points; spline control/tangent editing, curve intersections, locus, parametric curves, offset curves, coordinate transforms and dependency editing. Prioritize first-three-section fundamentals and curve quality before grouping, 3D or a full symbolic solver. Update these statuses **in place** with each delivered cut rather than creating a new requirements file.

**Regression expectations:** Validate actual click/Enter/Escape cancel paths; snap-to-existing-anchor conflicts (especially a third point); near-collinearity, repeated vertices, closed splines; atomic creation of implicit anchors, undo/redo, lock and dependency motion; document JSON round trip and old-schema imports; image/TikZ fail-closed exports, active-tool visibility while toggling essential/full, EN/ZH labels and 320–1440px layouts; dynamic screen clipping and hit targets; real Chromium startup and named module exports. Record only executed checks in TEST_REPORT_CURRENT.md.

## Round 24 — focal ellipse correctness, labels and compact layout (2026-11-13)

Continues all requirements **R01–R109**; historical delivery statuses remain unchanged. The uploaded screenshot showed non-horizontal focal ellipses with off-curve defining points, as well as number-stepper alignment and palette/header issues. The fixes below apply to the **Round 23** baseline and do not renumber existing commitments. Mark future plotting functionality as pending, not shipped.

| ID | Requirement | Status and acceptance |
|---:|---|---|
| R110 | Ellipse must rigorously use two foci and pass through its third defining point, including rotated ellipses. | **Fixed in preview and final SVG.** The mathematical model's orientation is measured in world coordinates (positive y up), but SVG rotation takes screen coordinates (positive y down). The old rendering used +angle, causing diagonal ellipses to miss their third point. Both preview and final ellipses now rotate by **−angle** in SVG; the unmodified world-space geometry, world bounds and TikZ angle remain consistent. Added analytical and actual browser-SVG equation tests. Existing three-point ellipse JSON, IDs, focus/third-point references and old two-reference ellipses are preserved. |
| R111 | New points should not be forced to grid intersections by default. | **Implemented for new General projects.** Grid remains visible, but `snap=false`; Grid snapping is opt-in and anchor/object attraction remains independently configurable. Explicit settings in imported projects are not changed. Test arbitrary off-grid mouse clicks and precision, existing points, re-enabled grid snapping and rollback. |
| R112 | Up/down number steppers should appear on the left of numeric input boxes, not the right. | **Implemented in Chromium.** Use RTL layout on native number controls while preserving right-aligned numeric values; tested actual screenshot and focus/editing. No custom JS increment controls; confirm platform-dependent native spinner positioning in other browsers before claiming cross-browser equivalence. |
| R113 | Add more page choices than A4/Letter. | **Implemented.** Infinite, A3, A4, A5, Letter, Legal, Tabloid, Square, 16:9 landscape frames use exact aspect ratios, work with page-limited image export, and validate in v1 schema; existing A4/Letter and Infinite settings remain compatible. Page names stay short, including on 320px mobile. |
| R114 | Offer more fonts. | **Implemented for plain-text labels and editor UI.** Added Verdana, Trebuchet, Palatino and Times to the existing choices, with strict font whitelisting and matching schema; actual CSS font-family values are preserved, and the visible Times option is abbreviated to fit the compact selector. LaTeX math labels continue to use the bundled renderer and its math fonts, not arbitrary plain-text fonts. |
| R115 | `Grid/axes in export` must be enabled by default; `Transparent background` disabled by default. | **Implemented for new projects.** `exportGuides=true`, `exportTransparent=false` in `newDoc`. Existing imported projects retain their explicit values and older JSON optional-field defaults rather than being rewritten. The guide explains raster/vector behavior. |
| R116 | Ten color swatches must fill the available row without a right-hand gap. | **Implemented.** Two rows of five responsive, equal-width swatches in both new-object and object Properties palettes. Custom RGB picker remains; focus, pressed state and undo/redo are unchanged. Tested in Chromium at desktop and mobile widths. |
| R117 | Every drawable object must support an optional displayed label rather than just points. | **Implemented with non-destructive semantics.** Points/midpoints retain `pointLabel` and its format; Text, diagram nodes and morphisms retain their existing `text`/`textMode`. Other geometry types (including lines, conics, polygons, curves and function plots) now have `displayLabel` and `displayLabelMode` (plain/LaTeX) in Properties. Labels track live geometry on redrawing and are preserved in JSON, SVG and raster exports; they obey Show → Labels. Restricted TikZ deliberately disables when a visible new label cannot be represented, rather than dropping it. Geometry labels initially use automatic simple anchors, **not** advanced collision avoidance or movable label handles, which remain future enhancements. Blank value means no label. |
| R118 | Align the `Hidden` checkbox caption vertically with the checkbox. | **Implemented.** Compact flex alignment with zero native checkbox margin, including bilingual labels. |
| R119 | As parametric/implicit plotting is implemented, expand Plotting settings accordingly. | **Partial as of Round 36:** Plot detail, evaluation budget and implicit grid now apply to bounded 2D function/parametric/implicit plotting, with editable parametric ranges, native v1 JSON and undo/redo. The earlier Round 24 deferral was accurate at that time. Full global cancellation, exact topology and 3D-specific settings remain pending. |
| R120 | Center the language switch vertically with adjacent toolbar buttons. | **Implemented.** Explicit toolbar-matching height/line-height and mobile height, while maintaining responsive toolbar wrapping and the stored locale. |
| R121 | Remove teal from the fixed palette, but keep purple at the end. | **Implemented.** Ten choices are Ink, White, Gray, Red, Orange, Yellow, Green, Sky, Blue, Purple. Custom colors already in projects are untouched; swatch labels, access keys and the existing native color picker remain valid. |
| R122 | Do not regress geometry, history, persistence, tool layout, localization, exports or imports while applying these changes. | **Verified for tested scope.** Scene format remains v1; optional geometric labels receive explicit validation and JSON schema entries. Existing object IDs/references, live anchor movement, two-reference ellipse import, single/multi-selection, dock-only layout, undo/redo, and user-saved Snap/export choices remain intact. Named module imports and real Chromium startup are release gates. |

**Remaining honest limitations:** Geometric labels have baseline automatic placement, not movable handles or overlap-avoidance; physical touchscreen, Firefox/Safari/Edge native spin-button placement, served-origin HTTP/MIME/module caching and public deployment were not verified. Grid snapping remains explicit for preset-specific legacy workspaces. Do not claim implicit/parametric plotting or advanced label placement implemented.

**Proposed Round 25:** Implement reference-based parallel/perpendicular through point and intersection with dynamic dependency and cancellation tests; then progress toward parametric and implicit plot-specific controls in separate cuts. Update this same register in place every round.

## Round 25 — point–line dynamic constructions and straight-object intersections (2026-11-13)

Continue all historical decisions **R01–R122**, especially R108's gradual GeoGebra-inspired Geometry catalog and R119's deferred parametric/implicit plotting. This round implements the previously proposed first-three-section **Points & lines** tools without introducing grouping, 3D, a new file format, or a general curve-intersection solver.

| ID | Requirement / engineering constraint | Implementation and acceptance |
|---:|---|---|
| R123 | Add perpendicular and parallel lines through a given point, using existing line objects as their direction references. | **Implemented.** New advanced Geometry → Points & lines buttons **Parallel through point** and **Perpendicular through point**: click an existing point (or a new canvas position), then click a straight line, segment, ray, perpendicular bisector, or a previous through-point line. The resulting infinite line follows the source's direction and the selected point dynamically. Source references are stable object IDs (`parallelThrough`/`perpendicularThrough` with `[pointId,lineId]`), not copies of sampled endpoints; a new point, if needed, is created together with its line as one undo step. |
| R124 | Construct a dynamic intersection point from two straight objects, preserving original geometry references. | **Implemented for line–line, ray, and segment straight-object intersections only.** Click two distinct straight objects. A unique crossing point is a first-class point-like object (`intersection` with `[lineId,lineId]`), movable only by changing its source geometry. Segments/rays intersect only in their actual domains; parallel, nearly parallel, coincident, noncrossing, zero-direction and out-of-range results reject cleanly. No circle/conic/curve intersections are claimed. |
| R125 | These constructions must work safely with object dependencies, interaction cancellation, history, styling and persistence. | **Implemented for the tested scope.** Through-point lines/derived intersections enter the same dependency graph as midpoints. Moving anchors updates all dependent lines/points; moves that would destroy a previously valid intersection are rejected, avoiding silent disappearance. Deleting a source removes its descendants; project JSON v1 receives validated type/ref additions, preserving existing IDs and order. Point labels, point radius, snapping, selection, SVG, Undo/Redo and clean Escape/tool-switch/touch cancellation are supported. Restricted TikZ explicitly disables for visible new types rather than dropping them; no new editor-only state is serialized. |
| R126 | Make advanced tools discoverable while preserving the compact interface and English/Chinese translations. | **Implemented.** All three appear only with **Essential only** turned off. New icon, short bilingual label and keyboard-accessible tool button. Tutorial-only usage directions; no help bubbles. Stale pending selections clear when changing tools or canceling gestures. Mobile/touch pointer capture keeps the actual hit-source identity when completing deferred taps. |
| R127 | Continue progressive expansion of Geometry, especially basic conics, polygon constructions and versatile curves. | **Ongoing.** Do not prematurely claim intersections of circles/conics or symbolic locus and transformations. Next candidates are circle/line intersection (two branches, tangency, multiplicity), angle bisector, circle with numeric radius and 3-point arc, subject to dynamic dependency and cancellation tests. Parametric and implicit 2D/3D plotting remain R119 future work, with settings expanded only when their renderers and domains exist. |

**Round 25 quality contract:** Prove mathematical direction/crossing rules in world coordinates (not just a screenshot), with ray/segment domain limits and near-parallel rejection; verify long mixed-dependency chains, malformed and cyclic JSON, valid/invalid anchor motion, descendants on deletion, existing labels and snap, undo/redo, SVG and fail-closed unsupported TikZ, real keyboard/mouse/Chromium touch, English/Chinese and narrow viewport. Run module export compatibility and genuine Chromium startup; do not call source-inlined browser checks a deployed-site HTTP check. Record actual counts in `docs/quality/TEST_REPORT_CURRENT.md`.

**Recommended Round 26:** Extend intersections to **line–circle** (zero/one/two intersections) with stable branch identities and tolerance/domain handling before adding broader conics; alternatively add dynamic angle bisectors as a smaller focused cut. Continue updating this same register rather than creating a new planning file.

## Round 26 — aggressive closed-freehand smoothing and dynamic line–circle intersections (2026-11-13)

All existing **R01–R127** requests remain binding. The user supplied a screenshot of a large near-closed free curve with a conspicuous tip/jerk and explicitly superseded the previous **corner-preserving behavior (R63, Round 6)**: *the closing cut must be AGGRESSIVELY smoothed, not merely bridged by a rounded extra segment*. No grouping, 3D, or implicit/parametric plotting in this cut.

| ID | Requirement and acceptance criteria | Round 26 status |
|---:|---|---|
| R128 | Aggressively smooth the *whole closing region*, removing a hook or wedge when a near-end stroke closes. | **Implemented.** A bounded periodic, arc-length-resampled contour and broad Gaussian seam filter act on **both sides** of the join before periodic cubic interpolation. Unlike the older single appended cubic, entry and exit tangents are continuous. Rendering runs in screen pixels for stable appearance at zoom. Both live preview and final SVG use the same path function. Open strokes are unchanged. The legacy `joinStyle` metadata remains valid/readable but a closed freehand no longer deliberately renders its corner; old curves benefit without rewriting stored samples. |
| R129 | Keep freehand input stable and robust under dense samples, older projects, malformed paths, cancellations, SVG/JSON, undo/redo, and reasonable performance limits. | **Implemented in tested scope.** No path point, object ID or format-version change; resampling is capped at 4,096 points, smoothing at three sigma, and duplicated pen endpoints are safely handled. The original per-project smoothing and auto-close settings still apply. Mouse, canvas, document import and export regressions are required; physical stylus hardware remains unverified. |
| R130 | Continue Geometry expansion with actual line–circle intersections, including two branches, tangency, and ray/segment domain limits. | **Implemented.** Advanced **Geometry → Points & lines → Line–circle intersections** accepts either object order; a secant creates both derived points in one undo transaction, tangency a single point and a miss no points. Valid source pairs are an existing straight object and a circle (center/radius or dynamic 3-point circle). Each dependent point stores signed branch `-1/+1` against the oriented source line with stable IDs. Roots are recomputed mathematically when sources change, including endpoint/domain clipping. No ellipse/ellipse or general-curve intersections. |
| R131 | Preserve dependent geometry validity, labels/snapping, JSON schema, cancellation, localization, mobile input, SVG/TikZ safety and import rollback. | **Implemented in tested scope.** Model resolver, validation, anchor-move guard, point styling, label placement, canvas hit selection, geometry bounds, undo/redo, bilingual tool button and project-v1 schema expanded. A live move destroying an existing branch is rejected; source deletion cascades to dependents; unsupported TikZ correctly disables. Branch roots may coincide at a new tangency (two existing IDs are maintained rather than silently deleted). |
| R132 | Sustain incremental GeoGebra-inspired expansion of all first three Geometry categories and Curves. | **Open, ongoing.** After this cut consider circle–circle intersections (including stable branches), angle bisector, fixed-radius circle, 3-point arc, polygon transformations, richer curve editing, then parametric/implicit plotting with dedicated settings. Preserve an Essential-only palette and keep instructions in the bilingual tutorial, not the main UI. |

**Round 26 release gates:** rigorous closure geometry, screen/zoom behavior, new/legacy JSON, line/circle branch and domain mathematics, move guards, invalid/cyclic dependency rollback, Ctrl/Shift selection, undo/redo, real isolated Chromium startup, pointer capture/touch cancellation, mobile locale and SVG/TikZ export. Record actual checks only in `docs/quality/TEST_REPORT_CURRENT.md`. Do not claim live deployment or native stylus tests.

## Round 27 — square palette, visual snapping, label avoidance, icon audit, circle–circle intersections (2026-11-13)

All requirements **R01–R132** remain binding. The user supplied screenshots showing horizontally stretched palette tiles, undersized Background picker, unattractive/misleading construction icons, a free curve apparently magnetized to empty space, and crowded labels. The user explicitly wanted the **gaps between square swatches** adjusted, not their aspect ratio changed. Continue geometry expansion steadily without introducing 3D, grouping or unrelated site edits.

| ID | User requirement / acceptance | Round 27 result |
|---:|---|---|
| R133 | Ten palette swatches remain square; adjust horizontal **gaps**, filling each five-color row without stretching colors into rectangles. | **Implemented.** Five fixed **20 × 20 CSS px squares** per half-column, `justify-content:space-between`, and consistent 4px vertical row spacing for Properties and New object style. Browser `getBoundingClientRect` measurements verify the square geometry, full row width and last tile alignment. RGB values and ordering remain unchanged. |
| R134 | Background color rectangle should match the width and left edge of the Theme combobox above. | **Implemented.** Full-width color input in the existing Settings value grid, measured in real Chromium. The semantic color value/export behavior is unchanged. |
| R135 | Audit newer Geometry icons for ugly or mathematically misleading symbols and prevent recurring visual mistakes. | **Implemented (first pass).** Reworked midpoint (two endpoints and one actual center), perpendicular bisector (perpendicular lines/right-angle square), quadrilateral (four visible vertices), regular polygon (clean pentagon with radial center marker), and two-circle-intersection icon (two circles and correctly located crossings). Icons retain 24×24 paths, consistent stroke and existing keyboard/translation behavior. Further icon polish remains open when identified by visual review. |
| R136 | Labels should **avoid overlap by default**, including displayed labels on geometry, not only points. | **Implemented, bounded best-effort.** New projects and General preset use `labelPlacement='avoid'`; all user-authored point labels and optional shape displayed labels join the same deterministic, screen-space placement pass for editor, SVG/raster export. Existing projects with explicit Standard remain Standard; older files without the optional key continue their legacy default. No label text/ID or world-space position is rewritten. Nearby points/labels are considered; global obstacle-free arrangement, movable handles for shape labels and mathematically exact LaTeX text-box measurements remain future work. Because TikZ cannot faithfully place dynamic avoided labels, that export remains disabled when the existing fidelity guard applies. |
| R137 | Stop snapping free curves to "nowhere" (screenshot shows a cut drawn toward an invisible target). | **Implemented for identified mismatch.** Previously freehand snapped to raw pen polylines and splines to invisible straight control polygons, while the editor displayed aggressively smoothed cubic curves. These can differ substantially. Snap candidates for freehand and spline now come from their **actual rendered cubic SVG centerline**, sampled in screen coordinates, bounded by tolerance and honoring hidden/opacity filters. Closed freehand visible samples are cached per source array/zoom using `WeakMap`, with a conservative bounding-box reject and no new project fields. The source curve/point values are not mutated, and unsupported changed SVG syntax fails closed rather than reintroducing hidden snaps. Exact scene-dependent behavior should continue to be checked against varied recorded stylus/mouse paths. |
| R138 | Continue Geometry toward GeoGebra-like dynamic intersections: support the two intersections of circles. | **Implemented.** Advanced **Geometry → Circles & conics → Circle–circle intersections** takes two distinct `circle` or `circleThrough3` objects, stores their ordered source IDs and signed crossing branch ±1. World-space computation uses the oriented center baseline; disjoint, contained or coincident circles reject rather than fabricating points. A new tangency creates **one** dependent point. Two previously created branches may coincide at tangency while retaining both identities. Invalidating moves are guarded; undo/redo, saving/importing JSON v1, point snapping/labels, SVG, cancellation and bilingual UI are supported. Visible derived intersections continue to disable restricted TikZ rather than silently losing data. |
| R139 | Preserve imported v1 projects, history and export fidelity, update only the sole requirements register and existing test report, provide verified changed-files ZIP. | **Verified for tested scope.** No schema version change; strict type/ref/branch validators and the schema accept the new dynamic point type while rejecting malformed refs, impossible branches and cycles. Focused Node plus isolated Chromium checks cover new defaults, data preservation, geometry, style dimensions, English/Chinese and mobile widths. Non-web-hosted browser testing cannot certify public deployment or browser cache behavior. |

**Follow-up after Round 27:** further icon consistency review; additional GeoGebra construction tools (angle bisector, fixed-radius circle, three-point arc and transformations) and explicit geometric-label placement controls. Parametric, implicit and 3D plotting remain R119 future scope; add plot-specific settings only when actual renderers exist. Do not regress snap-to-rendered-geometry semantics or square palettes in later cuts.

## Round 28 — accurate tool glyphs, object snapping, polygon edges and compact inputs (2026-11-13)

All earlier R01–R139 requirements remain in force. User supplied visual counterexamples; exact point-marker consistency and mathematically faithful construction glyphs are mandatory, not decorative.

| ID | New requirement | Status / acceptance |
|---:|---|---|
| R140 | Use uniform vertex dots on Geometry icons, matching the two endpoints in Segment; correct the circled bisector, point-perpendicular, line–circle intersection and ellipse foci icons. | **Done for identified icons.** Uniform visible vertex markers use 2px SVG radius. Bisector icon includes intersecting orthogonal lines and a right-angle marker; point-perpendicular construction is orthogonal; line–circle markers land on both the line and circle; ellipse focal markers are at ±√(rx²−ry²). Corrected other older inconsistent dots. Keep auditing future glyphs mathematically. |
| R141 | Spline's middle point must be styled like its two ends; closed spline icon must not resemble a simple circle. | **Done.** All explicit spline anchors share solid 2px markers; closed spline silhouette is asymmetric rather than circular. Icon regression confirms marker size. |
| R142 | Open JSON's toolbar icon should be rectangular instead of trapezoidal. | **Done.** Replaced the slanted folder front with a rectangular 24px-outline front; save/upload/other buttons are unchanged. |
| R143 | Every polygon edge should be a first-class segment object created alongside its polygon. | **Partial, real creation:** free-vertex Polygon, Triangle and Quadrilateral canvas tools and `Polygon(...)` command create separate `segment` objects for all edges with shared live point IDs, in a single undo step. Side objects have independent style/selection, `edgeOf` ownership and owner-deletion cascade. Strict v1 validation rejects orphan/mismatched ownership, and older polygons are not mutated. **Remaining**: regular polygons and two-corner Rectangle need calculated/derived vertex anchors before their sides can be independent dynamic segment objects; never create frozen lines or misrepresent as complete. Also consider consistency of filled parent outline and independent edge styling. |
| R144 | Numeric box value should be on left and native up/down steppers on right, for line width, opacity, point size, snap interval etc. | **Done in Chromium.** Restored LTR number-input direction and left-aligned value for all numeric fields. Browser CSS direction is measured, but spinner visuals vary across browser engines. |
| R145 | Investigate strange snapping comprehensively: "Objects" should include every geometry target, not just point anchors, and never snap to invisible locations. | **Partial with real bug fixes.** All canvas construction vertex clicks now use the same enabled object-attachment path as point creation and point dragging. Angle snapping now samples the **visible arc**, not hidden defining arms. Snap to visible freehand/splines remains based on rendered cubic shape. Hidden, zero-opacity, distant and moving-self/dependent candidates are excluded; grid/anchor/object toggles are independent; freehand endpoint attachment obeys Objects. A 10px construction/drag magnet radius reduces false grabs (the freehand endpoint feature retains its existing 16px behavior). **Future**: explicit plotted-function and routed-morphism attachment, accurate text-ink hit regions, dense-scene performance and real stylus path captures to support the literal “ALL objects” guarantee. Do not claim complete coverage. |
| R146 | Double-clicking the canvas should deselect all selected objects. | **Done in Move/Pan**, while preserving double-click completion of polygon/polyline/spline drafting and panel-resizer gestures. No project JSON changes. |
| R147 | New displayed labels should default to LaTeX. | **Done for new point-like and geometric objects** through persisted `pointLabelMode`/`displayLabelMode='latex'`, with legacy imported mode absence still defaulting to Plain. Text tool's intentional plain/LaTeX choice is unchanged. Restricted TikZ is disabled for visible unsupported math labels rather than silently flattening them. |
| R148 | Is “Delete + dependents” equivalent to directly deleting the object? | **Answered, no behavioral change requested.** Both the Properties action and object-list Delete/keyboard Delete use `deleteObject` → `affected` + `remove`, including dependent edges; deletes are guarded if any dependent is locked. |
| R149 | Continue the GeoGebra-inspired expansion and avoid regressions with the editor's original shape semantics. | **Ongoing.** Next coherent cut: complete dynamic side segments for regular polygons/rectangles, expand snap targets to plots/morphisms with actual rendered geometry and precise tests, then continue angle-bisector/fixed-radius/arc tools. Keep the existing R119 plotting road map; do not implement unrelated 3D/grouping prematurely. |

**R28 release gates:** named-module imports, actual Chromium initialization, icon SVG invariants, polygon canvas/command creation and one-step undo/redo, point move and edge dependencies, guarded deletion, edge ownership invalid JSON, snap toggles/hidden/opacity/angle and 10px tolerance, numeric stepper direction, double-click deselection, new LaTeX defaults vs legacy plain, EN/ZH, mobile and exported SVG/JSON. Only report tests actually executed in `docs/quality/TEST_REPORT_CURRENT.md`.

## Round 29 — diagram/arrow stability, geometry icons and numeric controls (2026-11-13)

Continues and preserves **R01–R149** unchanged. This round deliberately prioritizes a dependable diagram editing workflow over unrelated new geometry tools. Explicit prior user decisions remain in force: docked panels, Essential-only geometry, math/JSON fidelity, and incremental polygon-edge improvements.

| ID | User request and acceptance | Status |
|---:|---|---|
| R150 | Rename the object/bulk numeric “Point radius” caption to **Point size**, without changing stored `style.pointSize` semantics. | **Implemented.** Existing JSON still loads and exports identically. |
| R151 | Correct the inaccurate **Regular polygon**, **Perpendicular through point**, and **Line–circle intersections** glyphs. All geometric point markers match Segment's size/style. | **Implemented.** The regular-pentagon center/radius is visibly defined, the through-point actually lies on the perpendicular, and the secant's two marked points satisfy the icon circle/line equations. Standard 2px point markers. |
| R152 | Remove the disembodied circle above `\varphi`; drag the *label itself*, not a separate visible circular handle. | **Implemented.** A transparent, precisely bounded label hit rectangle covers plain text/LaTeX holes in Move mode. Direct drag creates one undo entry, Escape/blur cancel, locked morphisms do not expose it; JSON and exports contain only the actual label. |
| R153 | The hooked arrow must not render as an unattached, malformed curl. | **Implemented for Hooked and Hook dashed.** A tangent-aligned cubic hook now joins the arrow's actual tail endpoint. Solid, dashed, dotted, double-headed, tail-bar and hooked variants tested in Chromium. More decorative arrowheads remain a future aesthetics review, not a claim of TikZ-cd equivalence. |
| R154 | Automatically enable grid snapping during **Diagram node/Morphism** tools, automatically disable it on other tools. | **Implemented as transient *tool-context* behavior**, not a project file mutation or implicit undo step. The visible grid checkbox reflects the effective context; manually changing the checkbox overrides the current tool until the next tool selection. Existing imported `settings.snap` is not rewritten. Snap-to-objects and snap-to-anchors remain separate settings. Canvas creation checked for a grid-aligned node and a freely placed Geometry point. |
| R155 | Place “Avoid collisions” and “Swap label side” together, with consistent legible font size; fix side switching. | **Implemented.** Two 12px inline checkboxes. Side switching mirrors the signed arrow-path normal, independently of user X/Y offsets. Direct and routed label behavior, JSON/undo and automatic/manual layout checked. |
| R156 | Negative numeric text must display **`-36`**, not trailing `36-`, everywhere. | **Implemented for editor number inputs** with explicit LTR direction and bidi; values retain native right-hand increment/decrement controls. No text-reversing RTL hack. Numeric validity constraints, rollback and model values unchanged. |
| R157 | “Arrow routing” and its choices must translate into Chinese. | **Implemented.** Added the missing label translation and localize dynamically rendered Properties immediately, including after selection changes. The existing localized route option names remain in place. |
| R158 | Audit *every* arrow style and all available routing modes, diagram graphing and labels carefully. | **First focused sweep completed; ongoing.** Tested seven arrow styles × four route selections, live LaTeX hit boxes, side flip, signed offsets, undo/redo, export, EN/ZH, responsive/mobile and invalid values. Reexecuted five older dedicated diagram regressions including obstacle routing/crossing, cancellation, lock and JSON compatibility. More stress coverage and edge-case geometry remain active, not declared fully solved. |
| R159 | Essential-only Geometry must be on initially, with the full catalog available on demand. | **Verified existing behavior.** New layout starts checked, saved explicit layout preferences continue to be respected; opening it does not alter scene data. |
| R160 | Continue expanding Geometry and diagram features steadily, without crowding or hiding regressions. | **Ongoing.** Deferred this round: first-class sides of derived regular polygons and two-corner rectangles (requires mathematically dynamic derived vertices), expanded plot/implicit/parametric tools, and a broader arrow-rendering/collision benchmark. |

**Required future regression:** Check native number steppers and signed values on other browser engines, LaTeX label hit boxes at different zoom/large macros, touch/stylus label gestures, auto-routing under >100 dense arrows, label packing with crowded parallel/cyclic diagrams, mobile drawers, and actual deployed-site cache/reload. These are **not** claimed verified in this round.

## Round 30 — numeric alignment, docked Properties, accurate icons and math-label safety (2026-11-13)

All previous requirements **R01–R160** remain binding. This is a focused quality cut: no unrequested feature expansion, Git commit, MathReader or homepage mutation. The project JSON format remains v1.

| ID | Requirement / acceptance criterion | Implemented status and limits |
|---:|---|---|
| R161 | Number glyphs must stick to the LEFT edge of their input box, not merely appear to the left of right-hand stepper arrows. | **Implemented** for all number inputs (including object/new-object style, regular polygon sides and snap interval) via explicit LTR text, left alignment, 7px inset and right-hand native Chromium steppers. Tests measure computed direction and alignment; other browser-native steppers still require cross-engine visual checks. |
| R162 | Properties minus/collapse button must work without unexpected reopen; plus reopens. | **Fixed.** Removed a competing inline `onclick` handler; only `setupPropertiesLayout()` now toggles, applies and stores the docked preference. Real Chromium click-collapse/reopen checks pass; opaque-origin test cannot verify localStorage persistence. |
| R163 | Ellipse icon must be rounder with foci well inside the outline and mathematically representative. | **Redrawn** with `rx=9`, `ry=8`, two centrally placed filled focus dots around x=8 and 16. The indicator positions are deliberately rounded to whole icon pixels; no misleading boundary foci. Does not alter model ellipse mathematics. |
| R164 | Correct inaccurate Perpendicular Bisector, Ray, Diameter Circle and Closed Spline icons; standardize defining dots with Segment. | **Redrawn** right-angle marker on exact perpendicular lines, fully filled ray endpoint, diameter endpoints fully in bounds, and smooth noncircular closed-spline outline with all dot centers inside the 24×24 viewBox. SVG marker/in-bounds checks and visual inspection performed. |
| R165 | Make Morphism icon's two rectangles visibly distinct and not overlap the arrow. | **Redrawn** with fixed gaps between source/target node outlines and the shortened arrow shaft. |
| R166 | Dark-theme Export button is too luminous. | **Adjusted** to a darker blue only when `data-theme=dark`; normal/light primary button styling unchanged. Verified computed Chromium color. |
| R167 | Use one consistent term **Label format**, not Point label format. | **Implemented** throughout newly rendered Properties, with reversible bilingual `Label format` translation. No field name or persisted mode semantics changed. |
| R168 | New labels and Text on the canvas must default to **LaTeX**. | **Implemented** when `append` constructs new Text, Node and Morphism objects; point/object labels already defaulted to LaTeX from Round 28. Text tool no longer requires a `$...$` wrapper or leading backslash. Explicit Plain remains available; imported legacy JSON with absent `textMode` stays Plain, not silently migrated. Restricted TikZ export remains fail-closed. |
| R169 | Diagram labels should avoid overlap with other visible diagram objects automatically, not only other labels. | **Improved best-effort, not complete general collision avoidance.** New arrow labels have `labelAvoid=true`; imported arrows without a flag are treated as automatically placed without altering their JSON; explicit `false` remains manual. The layout reserves node boxes, sampled thin rectangles along visible straight/curved/routed arrow strokes, visible text annotations and already placed arrow labels. Auto placement is deterministic and bounded; densely occupied layouts are visibly marked `crowded`, not silently reported clear. A user drag disables auto placement. Future work: mathematical text measurement, other geometric shapes, globally optimal packing, stress tests for very large scenes. |
| R170 | Avoid regressions in IDs/dependencies/history/JSON, snapping, diagram routes, mobile and EN/ZH. | **Verified in tested scope.** New defaults are applied only to newly created objects; existing explicit modes and legacy absent fields are not rewritten. No change to object identity, history transactions, shape mathematics, or routing options. Named ES-module integrity, Node unit tests, real isolated Chromium startup, diagram interactions, older compatibility suites and replay of changed-files-only ZIP are release checks. |
| R171 | Continue previously deferred geometry: derived regular-polygon/rectangle edge segments, literal all-object snapping, parametric/implicit plotting. | **Pending, unchanged.** Do not count these as finished in Round 30. Continue progressively in focused future cuts; do not introduce misleading static geometry or unrelated 3D/grouping. |

**Round 30 verification provenance:** Only tests actually run may be reported in `docs/quality/TEST_REPORT_CURRENT.md`. Local isolated Chromium cannot verify public-site deployment, origin-level persistence, alternate browsers, high-density arrow-routes, or physical stylus.

## Round 31 — color, bulk inspector, TeX-style hooked arrows, names versus labels (2026-11-13)

Keep **R01–R171** as the cumulative historical baseline. This is the user’s latest explicit message, recorded without silently broadening the scope or declaring other outstanding requests done.

| ID | User request and acceptance | Status |
|---:|---|---|
| R172 | Replace the too-bright **Sky** swatch with a softer, coordinated **Cyan** in all ten-swatch palettes. Keep ten square swatches and allow old custom colors to survive JSON/undo. | **Implemented:** new Cyan `#48b6c8`, labeled in English/Chinese; old saved `#0ea5e9` remains valid as a custom color and is not migrated. |
| R173 | In multi-object Properties, **Point size** must have its number field directly to the right of the label, matching Line width/Opacity. | **Fixed at the cause:** bulk style slots had case-mismatched class `style-pointSize`; normalize to `style-pointsize` and lock row-grid alignment. Focused real Chromium two-point selection test checks element placement. |
| R174 | Hooked arrows must resemble the LaTeX `\hookrightarrow` tail: a smooth **open parenthesis-shaped hook**, not a thin J, detached curl, loop or blob; apply to both Hooked and Hook dashed. | **Implemented in the editor SVG:** open two-cubic curve based on the actual arrow start tangent, smoothly ending on the shaft; scales down on short initial route segments. Aesthetic matching in every orientation/density and external TeX rendering remain further visual-review tasks. |
| R175 | Keep **object Name** separate from **Displayed label**. Automatic names should appear as **literal ordinary text**, not italic/parsed TeX; only an explicit user-entered displayed label uses LaTeX by default. | **Fixed** point/midpoint/intersection name fallback in canvas and SVG; source Name and `name` identifiers remain unchanged. A custom `pointLabel` follows `pointLabelMode` (new default LaTeX); clearing the label returns to ordinary name text. New shape labels and Text/node/morphism labels retain LaTeX defaults; legacy absent format fields retain plain rendering. TikZ fail-closed rule distinguishes fallback name from explicit TeX label. |
| R176 | Summarize recent user messages in the **same cumulative requirements register**, update existing test report/tutorial, deliver only changed MathIllustrator files in a website-root ZIP, and provide a **new-chat handoff prompt**. | **Implemented in this cut.** No per-round requirements files, homepage/MathReader changes or Git commits. |
| R177 | Keep extending and stress-testing Geometry and diagram functions with rigorous handling of snapping, accurate icons, dynamic regular-polygon/rectangle sides, crowded diagram labels and advanced parametric/implicit plotting. | **Still pending / ongoing** from previous rounds; intentionally not represented as finished by this focused UI cut. |

**Regression policy:** For any new cut, include actual Chromium startup, ES-module imports/exports, model/JSON validation, keyboard and selection, diagram routes (both hook variants), SVG/image exports, EN/ZH, mobile. Do not call intermittent or unexecuted suites clean passes. The default LaTeX policy is about *user-entered canvas labels*, not machine-generated or user-edited object identifiers. Preserve this distinction in the next chat.

## Round 32 — reliable morphism-label hit order and derived geometry sides (2026-11-13)

All historical requirements **R01–R177 remain binding**. This round continues the first priorities in the latest handoff rather than replacing the roadmap. The Round 31 intermittent label-handle failure was observed in prior work, but did **not** reproduce reliably on a single Round 32 baseline run; no unsupported assertion of a complete race fix is made.

| ID | New / carried-forward acceptance | Round 32 status |
|---:|---|---|
| R178 | Investigate intermittently invisible/undraggable morphism labels after Undo, Redo and deselection; keep the displayed label draggable directly without separate circular grip. | **Mitigation and confirmed obstruction fix.** Morphism label graphics render above subsequently painted diagram nodes and routes; transparent text-bounds hit surfaces render at the final scene layer instead of at an object's insertion position. Actual isolated Chromium repeated label drag/undo/redo/deselect and Escape with a deliberately obstructing later node. The former intermittent Playwright null-bounds symptom remains under watch, not declared globally eradicated. |
| R179 | Complete first-class **dynamic Segment sides for rectangles**. | **Implemented for new shapes.** Four independently styled/deletable owned Segments use stable `edgeIndex` and parent anchor refs. Their real endpoints follow axis-aligned min/max corners during anchor edits; their own IDs and styles persist through JSON, history and export. Deleting the parent cascades to its remaining sides; existing saved rectangles retain their original object count. |
| R180 | Complete first-class **dynamic Segment sides for regular polygons**. | **Implemented for new shapes** with 3–100 computed sides, stable indices and mathematically shared vertices; follows center/radial-vertex movement and angle. Applies to both canvas tools and `RegularPolygon(...)` command, with rollback for invalid construction. No fictional vertex points are created. |
| R181 | Ensure references, ownership, collision of indices, validation, undo/redo, SVG/TikZ/JSON, snapping and imports cannot silently corrupt new derived segments. | **Implemented in tested scope.** Schema optional `edgeIndex`; runtime strict bounds/owner/ref validation, duplicate-index rejection and deletion dependency checks; Node tests for transformations, snap, malformed imports and legacy data; Chromium command/canvas, JSON import rollback, SVG export, history. Cross-browser behavior and huge scenes remain unverified. |
| R182 | Continue comprehensive diagram routing and label collision tests, including interactions, arrow styles, cancellation, mobile and bilingual UI. | **Partial, ongoing.** Existing routing and labels preserved; current browser checks passed after new label overlay with overlapping later node, four repeated drag/undo/redo sequences, cancellation, export, Chinese UI and 390px layout. This does not certify no collisions in dense/cyclic scenes or native stylus behavior. |
| R183 | Continue Geometry expansion, comprehensive all-object snapping verification, subtle regressions, responsiveness, icon/performance and bilingual quality. | **Ongoing**. This cut specifically verifies derived-side snapping and preserves existing snap, mobile, math labels and storage through selected browser suites. New construction tools, plotted-function and morphism-stroke snap targets, full icon review and parametric/implicit plotting remain pending. |

**Next coherent cut:** broaden all-object snap-target coverage (especially plotted function curves, morphism routes and virtual vertices), with a deterministic visible-target policy and dedicated Node/Chromium move/zoom/undo regressions. Afterward continue heavy diagram collision/routing and responsive/icon audits. Respect historical instructions to keep one cumulative register and one quality report, and deliver changed-files-only website-root overlays.

## Round 33 — Icon consistency, default appearance, morphism hook geometry, and owned-geometry hierarchy (2026-11-14)

| ID | Cumulative user request and acceptance | Round 33 result |
|---:|---|---|
| R184 | The **Regular polygon** tool icon must not join its center dot to the vertex dot with a radial segment. | **Implemented and Chromium checked.** The unwanted dashed radial stroke is removed. The two dots remain unconnected. |
| R185 | The **Closed spline** icon should be a moderately irregular smooth curve, less circular than the current version, without excessive waviness. | **Implemented and Chromium checked.** Only this user-approved icon was reshaped; its closed path retains smooth cubic curves and visible control dots. |
| R186 | Default **Diagrams above Geometry** in the tool panel. | **Implemented.** New layout places Diagrams directly after Basic, then Geometry. Explicit previously saved custom section order remains authoritative. |
| R187 | Continuously check visual/geometric icon consistency; do not change unreported icons without explicit user authorization. | **Enforced with test baseline.** New `tests/fixtures/round33_tool_icons.json` snapshots the SVG markup of all **33 registered tool glyphs** by SHA-256. `tests/round33_style_dependency.test.mjs` fails on any later unauthorized change. This round changes **only** R184/R185 icons; all other 31 retained. Future icon edits require user authorization and an intentional snapshot update. |
| R188 | Black is the default color for all newly created objects. | **Implemented:** both stroke and fill defaults are pure `#000000` in all six presets, and new object styles derive from current settings. Old project and object colors are not migrated; user custom color palettes remain available. New solid shape fills retain their existing partial fill-opacity presentation. |
| R189 | Thoroughly inspect drawn-object dependencies, ownership, stacking and visibility, including cascades, dynamic Segments, resizing, undo/redo, JSON and snapping. | **Partially implemented/audited, ongoing.** Found and fixed polygon side-count desynchronization and ownership visibility leakage: changing a new regular polygon’s side count reconciles indexed side objects atomically; shrinking rejects locked or referenced sides instead of deleting dependent constructions; deleted side slots remain deleted. Owned sides now inherit hidden/zero-opacity owner visibility in canvas, fit, snapping and list filtering. Reordering remains a paint-order operation, not a reference rewrite. Further dense/complex dependency stress and other geometric types remain pending. |
| R190 | The **Node border** checkbox and property labels should not be abnormally large; keep consistent compact typography throughout. | **Implemented in inspector scope.** Node border and other direct property toggles use 12px text and a 12px checkbox, without enlarging unrelated controls. Checked via actual Chromium computed styles and ZH label. Continued typography review is ongoing. |
| R191 | Expand Geometry with frequently used functions; do not add rare/ornamental tools. | **Ongoing, conservative.** This cut strengthens the regularly used polygon/rectangle hierarchy instead of introducing a poorly tested or niche tool. The common Geometry tools and Essential-only filter are preserved. Further tools require demonstrated utility and robust regression coverage. |
| R192 | Selecting an object must highlight it without painting over its original stroke/fill with purple. | **Fixed.** Rendered `stroke`/point outline are always the authored color; selected shapes instead receive a small outer drop-shadow and at most 0.6px thickness increase. Exporting is selection-neutral. Checked in Chromium for new black objects and previously saved blue diagram arrows. |
| R193 | Change both hooked morphism styles from roughly quarter-circle tail to a **true semicircle**, matching the LaTeX-style hook. | **Implemented.** A real SVG elliptical `A` arc with equal radii and a 180-degree span, tangent to the arrow shaft, capped for shorter routes. New hooks are inset from the clipped source endpoint to avoid extending into the source node. |
| R194 | Changing **Swap label side** must move the hooked tail to the opposite side too, and avoid hook overlaps. | **Implemented in local route geometry.** Sweep flag/normal are mirrored by the existing `swap` property; source-node intersection from a rearward hook is avoided through inset and shortened shaft. Dense shared-source multi-arrow hook–hook overlap is still a best-effort unresolved case, not claimed universally solved. |
| R195 | Preserve stability, bilingual/mobile UI, accurate exports, all previous requirements, cumulative documentation and changed-files-only ZIP. | **Checked in current scope.** Node schema/integrity, focused actual Chromium, JSON/undo/redo, local canvas/SVG, EN/ZH/mobile and isolated archive replay are release gates. No unrelated homepage or MathReader edits, no Git commits. |

## Round 34 — Visible-ink arrow targeting, conservative tool names, dense stress tests, keyboard shortcuts (2026-11-14)

**The complete cumulative requirements R01–R195 remain binding.** This round responds to the user's screenshot showing a dotted green morphism arrow pointing below `\\log x` rather than at its visible label. Do not silently change unrelated tool icons, add niche construction tools, or migrate existing JSON documents.

| ID | New user requirement / acceptance criterion | Round 34 implementation and limitations |
|---:|---|---|
| R196 | Diagram arrows must point **toward the actual visible mathematical object**, not an arbitrary bottom edge or a generously padded invisible selection rectangle (especially borderless LaTeX diagram nodes). | **Implemented for direct curved arrows and standard routing:** arrow endpoint clipping uses visible math glyph bounds when available, smaller estimated ink boxes for ordinary borderless text, and the drawn frame for bordered diagram nodes. Direct bent arrows iterate the endpoint using their actual terminal Bezier tangent rather than always using the center-to-center chord. Confirmed in real isolated Chromium on plain/math, borderless/bordered, bent and zoomed cases. Glyph outlines can be irregular within their rectangular bounds; arbitrary curvy outlines and label placements may still need additional visual routing. |
| R197 | Arrow **start and end gaps** should be reasonably consistent from the visible object, regardless of whether a node border is present. | **Implemented to an approximately 4-screen-pixel exterior clearance** for direct and corridor auto-routes, measured from visible ink/border rectangles instead of the invisible click region. This is a finite screen-space policy, not a promise of an exact glyph-contour geodesic gap under every font, zoom or overlap. The source and destination have the same specified gap. |
| R198 | Spell **Perpendicular** fully; never abbreviate it as **Perp.** or a misspelled substitute. Avoid tool names that are needlessly long, but never shorten them into ambiguous terms. | **Implemented name audit of current tools:** `Perp. bisector` → `Perpendicular bisector`, `Infinite line` → `Line`; directional `Parallel through point`, `Perpendicular through point`, and specialist circle-intersection names remain explicit. Existing tool IDs, persisted references, labels and geometry are unchanged. Both locale strings updated; users may still need to scroll in unusually narrow/mobile tool grids, without inventing ambiguous abbreviations. |
| R199 | Thoroughly stress-test **complex diagrams and complex dependency-based geometry**, because subtle failures hide in dense constructions. | **Tested in this cut:** a deterministic mixed 127-object scene with 20 diagram nodes, 43 morphism arrows and multiple owned-side rectangles/polygons checks bounds/routes, import/export, undo/redo, hidden ownership, polygon side-count reconciliation, cascading delete and strict rejection of broken references. New Node and real isolated Chromium regressions; one scene and selected branches do not exhaust all possible complex drawings. Repeated long-duration/larger-scene and cross-browser validation remain open. |
| R200 | Introduce **one-key shortcuts** for common canvas actions, modeled on MathReader's efficiency, and explain them in the tutorial. | **Implemented:** V Move, H Pan, P Point, S Segment, L Line, A Vector, C Circle, R Rectangle, F Free curve, N Diagram node, M Morphism, T Text. Shortcuts are ignored for text inputs, construction command, dialogs, other modifiers, IME and repeated keydown; standard Escape, Enter, undo/redo remain. Tooltips expose the letter. Both English and Chinese tutorials describe scope, key map and editing safety. Future shortcuts require conflict review. |
| R201 | Maintain an **icon-consistency policy** but do not alter existing icons without explicit authorization. | **Preserved:** no tool glyphs changed in Round 34. The frozen 33-icon SHA-256 regression remains in the full Node test run; any unrequested future icon modification is a failing test rather than a visual cleanup. |
| R202 | Preserve all old behavior, bilingual/mobile usability, hierarchy integrity, proper imports, history, safe exports, and a website-root changed-files ZIP with actual verification. | **Verified in tested scope:** 253/253 Node tests, 28 distinct isolated Chromium suites, static ES-module named imports and checks, JSON schema of the stress scene, English/Chinese UI, mobile viewport and clean overlay replay (see current test report). No Git commit, external homepage or MathReader modifications. Direct browser navigation to local HTTP was blocked by environment policy; live deployed-site and browser-network/cache behavior remain unverified. |

**Next continuation:** deepen high-density geometry/object snapping and diagram/arrow overlap routing while keeping common tools central and never retouching unrelated icons. End-to-end performance in very large scenes, arbitrary glyph-contour geometry, adjacent hook overlaps and browser-engine differences are ongoing limitations—not passed gates.

## Round 35 — three-point quadrilaterals, geometry measurements, authorized glyphs and smart Move (2026-11-14)

All **R01–R202** remain binding. The following are newly authorized changes; **other tool icons must not be altered without explicit permission**.

| ID | Requirement | Implementation and boundaries |
|---:|---|---|
| R203 | Rectangle must allow arbitrary orientation and require **three clicks**, not two. | **Implemented:** first edge A–B and height guide C, projected perpendicularly to AB for a true rectangle. The control guide C need not exactly coincide with the projected third corner. Existing saved two-anchor axis-aligned rectangles and `Rectangle(A,B)` remain readable; `Rectangle(A,B,C)` builds new oriented rectangles. |
| R204 | Add a simple **Parallelogram** in Polygons using three consecutive clicks. | **Implemented:** A–B–C define fourth vertex D=A+C−B. Reject collinear, repeated or unsafe anchors. No uncommon variants added. |
| R205 | Both new quadrilaterals must maintain genuine live dependencies. | **Implemented:** four owned Segment sides each with stable ID, edge index and the owner's three source references; rendering, snapping, bounds, delete/hide inheritance, JSON, SVG/TikZ and undo/redo use one derived-vertex construction. No artificial vertex objects. Additional validator allowance for three-ref **owned** segments only, with strict owner/ref matching. |
| R206 | Segment Properties must show its current **length**; Angle Properties its **angle size**. | **Implemented:** read-only live measurements, length in canvas units and smaller angle in degrees (0–180). Existing model units are coordinate units, not real-world calibrated measurements; no extra persistent JSON fields. |
| R207 | All **new** objects should default black rather than blue. | **Verified/preserved** existing General/preset black stroke and fill for new objects and owned sides; never recolor saved imported styles. |
| R208 | Tool glyph control points must match canvas construction: three for Rectangle and Parallelogram. | **Implemented**, and the only other glyph edits are those explicitly listed below. |
| R209 | Vector icon must show both endpoints; Segment and Ray endpoint dots must be the same size. | **Implemented:** two equal-sized control markers for Segment/Ray/Vector. Other icon proportions are not arbitrarily normalized. |
| R210 | Bézier icon must show all **four** controls, with two interior handles; Point must be a single dot without crosshairs. | **Implemented:** exactly four control markers on Bézier, one isolated point glyph. |
| R211 | Move mode should intelligently turn an empty-space drag into a temporary **Pan** without switching the active tool. | **Implemented:** empty click clears selection; empty drag pans; Shift/Ctrl/Cmd+drag retains selection marquee; dragging a selected object and actual Pan tool retain old semantics; Escape safely cancels a gesture. |
| R212 | Globally consider glyph-control-dot meaning and relative sizes, but do **not** redesign any other icons without permission. | **Enforced:** frozen snapshot updated only for authorized six existing glyphs plus new Parallelogram; other icon snapshots retain Round 33 values. |
| R213 | Continue cumulative documentation and real regressions; keep future chat responses **concise**. | **Implemented in release documentation:** bilingual tutorial, cumulative register, current test report, model notes, focused Node and Chromium tests. Release message should give concise results, ZIP and one next cut; no Git commit or unrelated files. |

**Next cut focus:** test snapping/constraint transforms across highly interconnected oblique shapes and dense diagrams; maintain selection and owner-side identity when source anchors are moved, hidden, imported, and deleted. Test more touch/zoom arrangements without unauthorized icon changes.

## Round 36 — structured 2D plotting and small authorized palette/glyph amendments (2026-11-14)

All **R01–R213** requirements, including existing limitations and the no-unapproved-tool-glyph-change rule, remain binding. Separate **feature architecture** and **post-observation corrections** below. Scope is 2D plotted SVG paths; no 3D shell, symbolic CAS, separate two-parameter region/surface, or hidden network fallback.

### Structural development plans — R214–R219

| ID | Requirement | Shipped scope / outstanding work |
|---:|---|---|
| R214 | Add compact **Function / Parametric / Implicit** combo box aligned with **Construction input** label, without an extra header row. | **Implemented.** Default Function mode takes `sin(x)`, `y=sin(x)`, and all historical construction commands including `f(x)=…`. Parametric mode reveals two compact inputs; implicit uses one equation field. Existing object-creation syntax is retained. The dropdown is UI state, not project schema. |
| R215 | Parametric curve uses separate **x** and **y** expressions; default parameter symbols **u** and **v**; parameter ranges editable in Properties. | **Implemented as one-parameter 2D curves:** inputs `x(u)` and `y(v)` are evaluated with **u=v=s** as s traverses the range. The single shared parameter is necessary to define a curve rather than a 2D region. Default [0,2π] can be edited using Parameter start/end, validated ascending and finite; values persist in native v1 JSON and support history. Independent u-v parameter domains belong to future **surface/region** features and are not falsely represented as a 1D curve. |
| R216 | Implicit equations in x/y, including no-equality expression interpreted as equals zero. | **Implemented.** `x^2+y^2=1` and `x^2+y^2-1` both compute the zero contour by bounded marching squares. Four-crossing saddle cells use a center-sign choice; nonfinite cells are skipped. This is approximate: isolated zeros, tangencies without sign changes, extremely thin features, true singular branches, and globally exact connectedness are not certified. |
| R217 | Expand Plotting settings appropriately; stress-test complicated pathological examples. | **Implemented controls:** Plot detail (existing), Evaluation budget 20k/40k/80k, Implicit grid 6–24 screen px. Explicit/parametric sampling is bounded and may split on suspicious jumps; implicit grid is capped. When the budget prevents a complete view the existing PLOT LIMIT warning and SVG/raster export fail-closed policy apply; native JSON stays available. Tests cover circle, spiral, hyperbola, saddle, holes/poles, all-positive field, oversized viewport, invalid ranges/equations and history. **Open:** adaptive topology certification, analytically correct holes, global sampling budgets across many curves and robust cancellation during very slow synchronous sampling. |
| R218 | Since plotting mode fixes the independent variable, avoid requiring `f(x)` syntax for new functions. | **Implemented.** Function mode accepts `sin(x)+x^2/4`, auto-generating an object name. Its inspector uses `y =`; legacy `f(x)=…` command remains accepted (without forced conversion). |
| R219 | Detailed bilingual tutorial for explicit, parametric and implicit plotting, including mathematical meaning, syntax, property ranges, settings, examples and limitations. | **Implemented** in the maintained quick guide; specialized appendix clarified. All formula rendering uses the local strict arithmetic parser, not JavaScript, eval or remote inference. |

### A posteriori glitch amendments — R220–R222

| ID | Reported problem | Correction / deliberate boundary |
|---:|---|---|
| R220 | Five-column color swatches are too dispersed; bring them **slightly closer**, center as a block and maintain equal left/right margins. | **Implemented** centered, modestly narrowed five-column swatch layout in new-object and selected-object style grids. Square 20px tiles, keyboard outlines, colors and existing color values retained. Small screens still use responsive bounds. |
| R221 | Left Objects-panel Polyline zigzag is too subtle; its Circle–line intersection glyph is a misleading diamond/square. Review rationality of the **whole left-panel glyph set**. | **Implemented the two explicitly authorized glyphs only:** stronger four-point zigzag and true line–circle/intersection diagram. **Audited** current name→glyph map: generic geometric fallback `◇` is used by some specialized/less frequent types and may mislead; record candidates before any future change and ask approval, never silently redesign other icons. Tool-palette SVG icons remain frozen byte-for-byte. |
| R222 | Keep the new plotting controls compact, preserve screenshot-level readability, and avoid ambiguity/oversimplification in labels. | **Implemented** inline mode selector, short descriptive labels and preserved full mathematical x/y/parameter names in Properties. The UI is tested at desktop and mobile. Exact accessibility with screen readers and real hosted-site appearance remain open. |

### Process and quality — R223

| ID | Requirement | Verified practice |
|---:|---|---|
| R223 | Separate structural design from post-hoc bugs in this **same cumulative requirements file**; maintain tests and quality report, concise English release message, changed-files-only ZIP, no Git commits. | Maintained here; authoritative output is `mathillustrator/` relative. Actual verification counts, first-pass defects and hosted-origin limits are recorded in `TEST_REPORT_CURRENT.md`, not represented as assumptions. |

**Next work:** multi-object plot stress and global time budget/cancellation, curve snapping, viewport-specific implicit adaptivity, numerical singularities and implicit topology. Preserve tool icons without user authorization. New plotting features are not a promise of exact symbolic geometry or unrestricted computation.

## Round 37 — consented construction glyph corrections and legacy default-color recovery (2026-11-14)

All **R01–R223** remain binding. This round contains **a posteriori UI/behavior amendments**, not a new structural Geometry/plotting feature. Preserve all unmentioned tool glyph markup, existing saved object colors and user-defined project styles.

### A posteriori amendments — R224–R228

| ID | Reported problem / design principle | Implemented scope and boundaries |
|---:|---|---|
| R224 | Quadrilateral and Polygon look too similar. Quadrilateral glyph should be unmistakably **concave**; Polygon should no longer depict a quadrilateral, preferably a hexagon. | Authorized glyph changes only: four control points outlining a non-convex quadrilateral; six vertex controls outlining a hexagonal example for the arbitrary-vertex Polygon tool. Actual canvas constructions stay unchanged; Polygon still accepts variable vertex counts. |
| R225 | Ray must show its second selection point **inside** the ray, not at the arrow tip; Line must show two **interior** selected points rather than points at its ends. | Authorized Ray/Line glyph changes only. Ray control points have equal marker radii; Line shows two points inside its two-headed infinite line. Vector still shows start and end controls; unchanged. |
| R226 | Glyphs should implicitly communicate which points to choose, with sensible dot sizes and no unauthorized icon redesign. | Preserve frozen snapshot hashes for every other registered tool icon. Update only the four explicitly authorized glyph hashes (quadrilateral/polygon/ray/line). The regular polygon remains a special two-click center/vertex tool, not a six-click Polygon; no unrelated SVG path alterations. |
| R227 | New objects **still look blue** despite repeated default-black fixes. Trace and correct actual persistence rather than repeating a claim about pristine projects. | Root cause: locally recovered projects retained the original R31 **blue/tinted preset stroke+fill pairs** in `settings`, and `append()` inherits the recovered defaults. On **local autosave recovery only**, exact historical preset pairs now become black `#000000` for **future objects**. Existing objects, IDs, styles and imported JSON remain unchanged. Explicitly custom nonmatching defaults remain untouched and the color pickers still control future colors. One exact historical color pair could also represent deliberate customization and cannot be distinguished; this bounded recovery rule is documented. No bulk silent recoloring. |
| R228 | Screenshots show strokes/markers cut off at the right edge of several icons. | Introduce a uniform 1.5-unit SVG viewBox breathing room on each tool tile, with original path data frozen outside approved changes. This reduces the rendered glyph's scale slightly instead of clipping stroke caps or rightmost control dots; selected icons and mobile layout still use the same tile sizes. Node/Chromium checks cover bounds at 1440, 980, and 390 px. |

### Verification / process — R229

| ID | Requirement | Release evidence |
|---:|---|---|
| R229 | Preserve cumulative documentation, current quality evidence, concise English release note, root-relative **changed-files-only** MathIllustrator overlay, and no Git commits. | Targeted Node/Chromium tests added; frozen approved glyph snapshot updated. Tested local-storage migration and object-color preservation, mobile viewport, undo/history and neighboring geometry/diagram/plotting suites. Do not imply a live-site cache, physical device, or user workspace was tested. |

**Next suggested cut:** Reproduce and correct any remaining real-site color/style-cache mismatch with a concrete exported project and browser evidence, and stress-test dense geometry/plotting without further icon redesign without consent.

## Round 38 — unified parametric symbols, vector fields, complex domain coloring (2026-11-14)

All **R01–R229** remain authoritative. This round distinguishes new structural plotting capabilities from corrections to already-shipped plotting UX. Scope remains strictly numerical and 2D; no network-based computation, unsafe execution or new tool glyphs. Object colors and previous drawings are preserved.

### Structural development — R230–R240

| ID | Requirement | Implemented scope / remaining boundary |
|---:|---|---|
| R230 | New parametric curves use **one** parameter, user-selectable among **t/u/v**, common to x and y, default t. Parameter choice stays consistent. | Implemented compact symbol selector beside construction mode and single-symbol parser, Properties selector atomically renaming both components. Range remains stored under tMin/tMax. Old v1 x(u),y(v) projects are still accepted as *legacy shared u=v curves*; new ones cannot mix symbols. |
| R231 | Support case-insensitive **pi** and **e** constants for real mathematics and implicit multiplication throughout math inputs. | Implemented strict interpreted arithmetic in Function, Parametric, Implicit, Vector field, and Complex modes; also supports constant expressions in point-coordinate commands such as `A=(2pi,e)`. Real functions support explicit syntax and common juxtaposition (`3x`, `xy`, `2sin(x)`, `(x+1)(x-1)`). No JS eval or property access. Mathematical operators and grouping are validated before mutations. |
| R232 | Add **Vector field** to the compact construction-input mode selector; supply two components **X(x,y)**, **Y(x,y)** only. | Implemented. Zero and undefined vectors are skipped, finite world-space samples draw SVG stroke paths with arrowheads; uses the ordinary per-object stroke/line width/opacity, selection/hidden/locked/deletion/undo/redo/JSON controls. No streamline integration or PDE solver implied. |
| R233 | Vector fields need adjustable arrow density and normalization of vector length. | Properties offers density 3–40 and a Normalize vector lengths checkbox; non-normalized magnitude changes length with a legibility cap. Sampling counts adapt to aspect ratio, capped by 60 grid rows and per-object evaluation budget; behavior is approximate visualization, not a magnitude legend. |
| R234 | Vector field domain must be a finite world-space rectangle with x- and y-ranges in Properties, defaulting to **current canvas** before manual setting. | Capture the visible canvas rectangle once at object creation. Properties shows X min/max and Y min/max; zooming later does not change region. Fit includes these saved bounds. Values are bounded to ±1e6 and require increasing ranges. |
| R235 | Add **Domain coloring** for complex functions of **z**, with common complex functions and case-insensitive `i` (as well as pi/e). | Implemented local complex arithmetic for `+ - * / ^`, sin/cos/tan, sinh/cosh/tanh, exp/log/ln/sqrt, abs/arg/conj/re/im, including `i`, `z` without case sensitivity. Phase maps to hue. Undefined/pole samples may be transparent. This is a numerical view, not proof of analytic continuation or exact branch geometry. |
| R236 | Domain-color region should default to the current canvas, with explicit x/y bounds later. | Same bounded persistent rectangular-region model as vector field; generated bitmap is stored in an SVG image *in memory*, while saved JSON stores only the editable function and region. Zooming does not silently rewrite the domain. |
| R237 | After region edits, users must press a **Redraw region** button. | Implemented as four draft numeric inputs plus one validated, atomic, undoable update; incomplete edits do not change object bounds or canvas. An invalid range leaves the previous rendering intact. |
| R238 | Include common domain-color variants in Properties, or defer if necessary. | Implemented 3 schemes: Phase + modulus, Phase only, Modulus bands, plus horizontal coloring resolution 32–256. Color values are locally generated without remote assets; SVG embeds a PNG data URI. Image export uses the normal fail-closed raster pipeline. |
| R239 | Plotting should remain safe and responsive under tricky formulas, singularities and many objects. | Each field/domain sample is bounded by a per-object evaluation limit; strict finite-coordinate and property validation; global many-object budget, asynchronous cancellation, GPU shaders and exact complex branch cuts remain open. Screenshots/visual color conventions may still require manual adjustment on real devices. |
| R240 | Provide **detailed English/Chinese user documentation** for all five modes, expression syntax, parameter choice, domain management, examples, plotting settings, export behavior and limits. | Updated maintained bilingual `tutorial.html` and README; retained earlier guidance and no changed icon geometry. |

### A posteriori corrections — R241–R242

| ID | Existing discrepancy | Correction / compatibility rule |
|---:|---|---|
| R241 | Round 36 presented `x(u),y(v)` as if separate parameters, although a plane parametric curve needs one parameter. | For newly created curves the visible symbol selector forces one t/u/v value in both coordinate functions; model import continues to accept historical shared u=v definitions and the Properties selector safely converts them. Renaming uses token positions so it does not modify function names, `pi`, numeric scientific notation or free text. |
| R242 | The existing Implicit Properties label `F(x, y) = 0` should simply read **`F(x, y)`**. | Label corrected; expressions with `=` and zero-level expressions remain interchangeable. Existing JSON is not rewritten. |

### Delivery and verification — R243

| ID | Policy | Implementation |
|---:|---|---|
| R243 | Small cohesive rounds, cumulative requirements and test report; full Node + actual Chromium checks, module checks, rollback/import/export/EN-ZH/mobile; do not invent results; concise English report and website-root changed-files-only ZIP, no Git commits. | Updated active regressions and new focused Node/Chromium suites; see `docs/quality/TEST_REPORT_CURRENT.md` for exact scope and unresolved checks. The former Round36 visual/complex test fixtures were updated to the new five-mode and consistent-parameter expectations. Frozen tool icons unchanged. |

**Recommended next cut:** Global plotting time/evaluation cap and cancellation across many simultaneous vector/domain objects; improve adaptive sampling around poles and branch cuts, then evaluate optional legends. Maintain backward compatibility and no unauthorized glyph changes.

## Round 39 — 3D plotting foundation, visual corrections and export (2026-11-14)

All **R01–R243** remain authoritative. Separate architectural additions from post-deployment corrections. This round is a bounded CPU-only 3D foundation; it does not claim GPU acceleration, perfect 3D transparency or complete hidden-surface correctness. No unrelated icons changed.

### Structural development — R244–R253

| ID | Requirement | Scope and boundary |
|---:|---|---|
| R244 | Provide a 3D switch under Interface. In 3D, only plotting is valid. | Implemented a separate `scene3d` document payload, no Geometry or Diagrams in 3D. 2D objects are untouched when switching, saved/loaded together under optional v1 extension. |
| R245 | Offer four 3D plot modes: function, parametric surfaces, implicit surfaces, vector fields. | Four numerical modes implemented with bounded CPU sampling. Three input components for parametric surfaces/vector fields. 3D uses x,y,z and, for parametric surfaces, u,v. |
| R246 | Dedicated 3D settings for projection, reference cube, lighting and transparency. | Perspective/orthographic projection, yaw/pitch/zoom camera, cube, basic face illumination and opacity. Camera orbit by dragging and zoom by scrolling. These are visualization controls, not physically accurate rendering. |
| R247 | Finite 3D regions and editable object properties. | Finite x/y/z bounds (u/v for parametric surfaces), editable through object Properties with an explicit validated redraw. Vector-field density/normalization, visible/hidden controls and per-object color included. |
| R248 | Performance-aware 3D architecture and heavy-scene tests. | Pure CPU sampling and SVG projection with per-scene limits (12,000 faces / 2,400 lines), mesh cache, deterministic validation. No GPU, workers or parallel processing delivered; global 3D scene cap fails closed on export. |
| R249 | Preserve undo/redo, JSON persistence, SVG/raster output and 2D content on 3D switch. | Integrated 3D with existing validation/history/export. Legacy JSON without `scene3d` accepted. When scene exceeds limits or image representation is incomplete, image export blocked. |
| R250 | Sharper domain coloring and plotted-object performance. | Expanded color resolution 32–1024, default 768; validated pixel cap and cached raster generation. CPU and memory increase with detail. Larger global-plotting optimization remains open. |
| R251 | More useful but restrained Interface settings. | Added Canvas coordinates and Reduced motion alongside Font/Auto Pan; no extra decorative controls. |
| R252 | Add high plotting-evaluation budgets without internal mismatch. | Standard 20k/40k/80k extended with 250k/500k/1M; model, JSON Schema and real numeric samplers must agree. No claim of immediate responsiveness at highest choices. |
| R253 | Bilingual tutorial and named-import/schema regression coverage. | Current bilingual user tutorial now explains all four 3D modes, saved regions, switching, camera, export, and performance limitations. |

### A posteriori visual and compatibility amendments — R254–R261

| ID | Reported discrepancy | Corrective rule |
|---:|---|---|
| R254 | Ray and Line look too similar to Vector because they have arrowheads. | Only the explicitly identified Ray and Line tool glyphs remove arrowheads. Vector retains its arrowhead. Two construction-point hints remain in their correct interior positions. |
| R255 | Line–circle intersections icon does not depict the construction. | Corrected only this explicitly authorized glyph; existing icon snapshot regression updated. |
| R256 | Legacy parametric fields `x(u)`, `y(v)` may no longer work. | Preserve existing interpretation that the two historical fields share one parameter (`u=v`); current 2D UI uses a single t/u/v symbol for both coordinates. |
| R257 | JSON file downloads reuse a generic filename. | Include local date and time (`mathillustrator_YYYYMMDD_HHMMSS.json`). |
| R258 | Snap and Show checkboxes waste space in two columns. | Use a compact three-column layout when the available width permits; avoid oversized labels. |
| R259 | Plot component labels lack `=`. | Display e.g. `F(z) =`, `X(x, y) =`, `Y(x, y) =` and matching 3D component labels. |
| R260 | Plot-mode selector shifts when parametric symbol appears. | Reserve the symbol's position to the left of the stable mode selector; only the symbol becomes visually hidden when not applicable. |
| R261 | Domain coloring appears low-resolution and very slow at some resolutions. | Increased resolution with finite pixel budgets, retained cache/clear invalidation and performance safeguards. Device-dependent high-resolution latency remains a known limitation. |

### Process and delivery — R262

Cohesive scope; maintain this cumulative requirements document and `docs/quality/TEST_REPORT_CURRENT.md`. Run actual Node and Chromium tests, test a dense scene, user-visible bilingual tutorial, imports and exports, JSON version compatibility, rollback and image exports; record partial/unexecuted runs honestly. Deliver only changed/new `mathillustrator/` files relative to website root in ZIP; do not modify MathReader or commit Git. Responses in this and future chats remain concise English.

**Recommended next cut:** Profile and improve global scene-budget performance/cancellation, replace CPU 3D painter artifacts where feasible (depth buffer/WebGL only if tested), and expand 3D surface sampling quality without changing existing glyphs.

## Round 40 — Complex 3D domain coloring and 2D backdrop order (2026-11-14)

All prior requirements R01–R262 and tool-icon freeze remain authoritative. Scope is deliberately limited to the two user-requested corrections/additions, not a GPU/3D-architecture rewrite.

### Structural development — R263–R265

| ID | Requirement | Implemented scope |
|---:|---|---|
| R263 | Add domain coloring to 3D; the vertical coordinate may represent the modulus or argument of a complex function. | Fifth 3D-only plot mode `domain3d`, safe expression in `z`, phase-colored CPU triangulation, selected plot Properties choosing modulus or argument, and preserving color schemes. Finite x/y bounds, sampled initial modulus-height z extent, automatic ±π argument-height range when switching defaults, explicit redraw, history, JSON and SVG/raster exports reuse 3D workflows. |
| R264 | Keep 3D complex plotting bounded and performant. | Uses existing mesh detail (8–44), cached CPU samples, scene triangle cap (12k), finite-coordinate rejection and argument-branch-cut gaps. No GPU acceleration, pixel-perfect coloring, certified poles/branch cuts, or true depth-buffer occlusion. Clipped samples are intentionally omitted. |
| R265 | Explain both 3D height choices and their numerical limitations in the bilingual tutorial. | Updated maintained EN/ZH tutorial and README; labels added to translator, and v1 JSON Schema permits/validates optional 3D coloring properties. Earlier 3D project shape remains valid. |

### A posteriori correction — R266

| ID | Reported discrepancy | Corrective rule |
|---:|---|---|
| R266 | 2D domain-color images cover the coordinate grid and axes; they should be in the backdrop. | Render all visible 2D domain-color images immediately above the background, then grid/axes (when enabled), then all other drawable objects. Use same ordering for exports and editing; pointer-free guides do not obstruct selection. Preserve authored colors, formulas and region data. |

### Process, verification and next-chat handoff — R267

Update the current quality report with executed regressions and any unverified behavior. Changed/new files only under `mathillustrator/` relative to website root, no Git commits, no unapproved tool icons. Concise English response and a ready-to-copy new-chat prompt. Next cohesive cut: profile 3D depth handling/mesh performance and introduce global cancellation for expensive plots without breaking 2D/3D persistence.

## Round 41 — Robust CPU 3D rendering, cooperative cancellation and user feedback (2026-11-13)

Retain all requirements R01–R267 and the explicit prohibition against changing existing tool icons without authorization. This cohesive cut addresses numerical mesh fidelity, camera/depth behavior and bounded live rendering; it is **not** a WebGL migration or a general 3D UI redesign. The uploaded two-page `temp3.docx` also contains additional interface feedback: preserve the unimplemented items here without claiming their delivery.

| ID | Requirement | Round 41 status |
|---:|---|---|
| R268 | Improve implicit-surface accuracy, especially visibly missing triangles and holes. | **Implemented (bounded):** conforming marching-tetrahedron face construction with correctly ordered 2+2 crossings; skip numerically degenerate triangles. A closed sphere has zero unmatched edges at tested details 16, 22, 44. Sub-grid geometry can still disappear. |
| R269 | Preserve pieces at finite world-region edges, rather than removing the entire cell. | **Implemented:** clip partial triangles against all six plot bounds; reject nonfinite/singular samples, keep argument-height branch-cut gap. |
| R270 | Improve 3D shading and occlusion. | **Implemented partially:** light response uses camera-space, axis-normalized normals, subtle shading of domain-colored faces, and depth-sorted vector strokes mixed with surface faces. SVG painter sorting remains approximate for mutually intersecting/translucent triangles. No Z-buffer. |
| R271 | Investigate GPU/WebGL acceleration and scene-global plotting limits. | **Budget implemented:** ≤60,000 per-scene 3D evaluations, ≤12,000 projected faces, ≤2,400 projected vector strokes, with export refusal if the view is incomplete. **WebGL investigated, deferred:** changing to a GPU depth-buffer pipeline would require a separately tested render/export parity path, retained CPU fallback policy, handling WebGL context loss, hardware differences, and color/opacity consistency. No GPU implementation or benchmark is claimed. 2D budget selection remains per object. |
| R272 | Cancel obsolete complicated 3D work and keep the editor responsive. | **Implemented for interactive preview:** time-sliced rows/layers and projections, explicit generator cancellation on scene/mode/camera replacement, 400-primitives-per-frame DOM painting, and strict discard of partial results. Synchronous SVG/bitmap export is still bounded but is not independently interruptible mid-sample. |
| R273 | Stress-test 2D/3D persistence, exports, performance and singularities. | **Implemented focused tests:** 80 implicit plots + global budget/export guard, cancellation then 2D switch, SVG/JSON save/reopen, depth order, clipped surfaces, poles, 2D regressions, and live Chromium module-startup. See `TEST_REPORT_CURRENT.md` for executed evidence; no cross-browser performance guarantee. |
| R274 | 3D horizontal orbit is reversed: dragging the mouse left rotates the graphic right. | **Implemented:** inverted horizontal yaw drag convention; Chromium pointer regression verifies a left drag changes yaw in the corrected direction. |
| R275 | When resizing/dragging up the 3D Properties panel, it erroneously snaps toward the bottom. | **Pending** focused dock/resizer investigation; do not claim fixed by the mesh cut. |
| R276 | 3D six bounds controls should use a tidy 3-row × 2-column layout, with Redraw below the six values. | **Partially implemented:** existing two-column grid retained, but 3D Redraw now uses the same full-width `.region-redraw` row as 2D; exact screen-density/layout QA remains open. |
| R277 | Numeric bounds accept expressions involving `pi` and `e`, not just plain decimal numbers. | **Pending:** current `<input type=number>` rejects symbolic bounds; implement safe scalar expression parsing with validation in a separate UI cut. |
| R278 | Remove persistent instructional sentences such as “Drag the canvas to orbit...” from the editor and put the explanations in the tutorial. | **Pending UI cleanup;** tutorial already covers orbit and zoom; do not remove accessibility instructions without tested replacement. |
| R279 | 3D surface color needs the same swatch/color-picker presentation as 2D Stroke/Fill. | **Pending** color UI redesign; 3D schema color remains valid hex. |
| R280 | Settings should adapt properly to 3D instead of exposing mostly 2D-only controls. | **Pending** mode-aware settings audit and layout. |
| R281 | Show optional 3D axes and grid, not just a reference cube. | **Pending** 3D visual guide implementation. |
| R282 | 3D object list should have hide, lock, delete controls with the established icon appearance. | **Pending;** do not change the existing icons in this render cut. Existing 3D Hide/Delete text buttons remain. |
| R283 | Place the four Interface checkboxes in a 2 × 2 grid below Font. | **Pending** user-interface layout pass. |

**Guardrails:** Preserve JSON v1/legacy 2D scenes, existing five 2D and five 3D plot modes, names/labels, frozen icon glyphs, undo/redo, editable exports, and conditional rendering. Never silently substitute a GPU/fallback renderer. Update only changed/new `mathillustrator/` files in a website-root ZIP; no Git commits. Heavy export intentionally fails closed when work exceeds the scene budget.

## Round 42 — Mixed 3D surfaces, detail, 3D-only settings (2026-11-13)

Carry forward **all R01–R283**; unchanged existing icons are frozen. User-provided screenshots show giant colored strips, blank/clipped surfaces, incomplete twisted/implicit meshes, a narrower Object opacity field, and 2D-only controls displayed in 3D. Interpret “maximum three services simultaneously displayed” in this graph context as **three visible 3D surfaces/plots**, not deleting services or limiting the project to three total items. Preserve all hidden plots and 2D objects.

| ID | Requirement | Delivery / boundary |
|---:|---|---|
| R284 | Correct multiple-surface camera/scaling and avoid later plots disappearing or exploding. | **Implemented:** shared union of all visible plots’ finite x/y/z regions before camera normalization. Mixed domain, parametric, implicit and function surfaces are tested at several yaw angles. Nonuniform ranges no longer use the first plot's narrow Z scale for the whole scene. True crossings remain CPU/SVG approximate. |
| R285 | Maximum **three simultaneously visible** 3D surfaces. | **Implemented:** adding/showing another automatically hides the oldest visible while retaining its data. JSON import, startup recovery, undo/redo and other-tab reload normalize legacy >3-visible scenes; all entries persist. Direct projection of unnormalized legacy scenes marks output incomplete instead of misleadingly exporting. No cap on total saved objects beyond the preexisting 80-plot scene schema. |
| R286 | Mesh detail maximum must exceed 44 for smooth 3D domain-color modulus bands. | **Implemented:** UI/model/JSON Schema max **96**, default 22 unchanged. Adaptive face allocation and up to 66,000 overall projected faces protect three mixed surfaces from input-order starvation. Coloring is still per-triangle, not a GPU-fragment gradient; visible faceting remains possible at sharp modulus contours. |
| R287 | Allow substantially more but reasonable CPU/mesh memory for demanding scenes. | **Implemented:** global 3D budget 230,000 sampled evaluations, 66,000 faces, 4,800 vector segments; 128 MiB estimated world-mesh cache cap; no 12-entry arbitrary cache cutoff. Sampling remains finite and cooperative; over-limit and partial exports must be disclosed/refused. Browser-managed storage quota is **not** adjustable by web code; users should export JSON backups. Unlimited memory would risk a frozen tab. |
| R288 | All 3D Properties form controls, including Object opacity, match the select-field width and alignment. | **Implemented:** 3D-only layout rule for direct property fields. Does not alter 2D field sizes, color palettes, or prior iconography. |
| R289 | 3D settings should not expose 2D-only Plotting, New object style, Page & appearance and Geometry controls. | **Implemented:** 3D-only Settings group for camera/detail/lighting/opacity, background, raster export resolution, theme and transparent background; 2D-only settings hidden in 3D and restored in 2D. Reuses existing settings values for shared export/appearance choices; common Interface remains visible. Settings align with existing grid/spacing conventions. |
| R290 | No decorative canvas instructions in 3D. | **Implemented:** stage badge reduced to `3D`; detailed orbit/zoom guidance remains in tutorial, and an old duplicated 3D settings help paragraph is removed. |
| R291 | Stress-test multi-surface camera rotations, 96-detail color, visibility, persistence and exports in Node and genuine Chromium. | **Implemented and validated as recorded in `TEST_REPORT_CURRENT.md`.** Explicitly distinguish CPU SVG limitations from genuinely corrected camera starvation. No GPU or WebGL claim; no changes to any existing tool icons or Git. |

**Round 42 historical carry-forward (superseded by Round 43 results below):** 3D hide/lock/delete icon parity, full 3D color swatches, 3D grid/axes, draggable Properties splitter behavior in 3D, π/e range expressions, and genuinely correct depth-buffer-based mutual occlusion. The currently delivered 3D range inputs are still numeric. Do not report these as finished until separately implemented and browser-tested.

## Round 43 — Full `temp3.docx` reconciliation, invariant lighting and complex implicit surfaces (2026-11-14)

**Source audit.** Rechecked both pages and all screenshots in user-provided `temp3.docx`, plus the later report about dramatic lighting changes while orbiting and many simultaneous-surface defects. This section supersedes the older *Pending* statuses R275–R283; it does not rewrite what was incomplete when R41/R42 shipped. All prior frozen icon glyphs, 2D drawing compatibility and three-visible-surface rule remain in force.

| ID | User requirement / reported failure | Round 43 disposition |
|---:|---|---|
| R292 | Four Interface checkboxes should be a **2 × 2 grid immediately below Font**. | **Implemented/Chromium verified:** 3D toggle, Auto Pan / Move, Canvas coordinates, Reduced motion in a stable two-column grid beneath Font; hide 2D-only Auto Pan / Move while in 3D without altering its saved value. |
| R293 | Dragging left must rotate the graph in the **same** direction. | **Reverified in Chromium:** mouse movement changes yaw with the Round 41 corrected sign; no separate camera-angle rewrite was needed. |
| R294 | 3D **Properties divider must expand upward**, not snap the pane to its minimum. | **Reproduced and corrected:** the resizer erroneously treated the flex-height 3D object list as fixed-height overhead. Exclude both flexible 2D and 3D object lists from docking limits; Chromium reproduction before fix: 230 px → 38 px on a −120 px drag; after fix: 230 px → 350 px. Drag both directions and keyboard ↑/↓ verified. |
| R295 | Six x/y/z bounds in a **3 × 2 table**, Redraw below; accept **pi and e**, not only decimal literals. | **Implemented/Chromium verified:** section heading spans both grid columns, six labeled fields appear as three two-column rows, full-width redraw below. Inputs are safe mathematical expressions (`-pi`, `e`, `2pi`, `1.5e2`) strictly parsed without JavaScript evaluation; malformed, nonfinite or out-of-range data roll back the **entire** redraw. Numeric bounds stay serialized as ordinary numbers for old projects. Parameter u/v bounds also accept finite expressions. |
| R296 | Remove persistent 3D orbit/zoom instructions from the editor; explain in tutorial. | **Reverified from R42:** no redundant canvas/settings sentence; orbit, zoom, drag/resizer, lock, bounds and 3D limits documented in the bilingual tutorial. |
| R297 | 3D **Surface color** picker needs the familiar **ten-swatches plus custom color** layout. | **Implemented/Chromium verified:** reuse the existing 2D swatch renderer, alignment and color palette without changing existing icon glyphs; swatches update the saved 3D plot color. For phase-colored domain3d, hue/brightness comes from the selected complex-color scheme, so the solid plot color does **not** override those computed per-triangle colors. |
| R298 | Separate, compact 3D settings; show optional **grid and axes**; 3D list must use existing **hide/lock/delete icons**. | **Implemented/Chromium verified:** R42 3D-only settings retained; optional z=0 grid and RGB coordinate axes in 3D visualization with persistence and SVG; reuse unchanged 2D eye/lock/trash SVG paths in 3D list. Locked plots cannot be deleted or edited until unlocked. Hide/unhide preserves all formula and bounds data. |
| R299 | Surface lighting must **not change dramatically just because the camera orbits**. | **Reproduced and corrected:** previously the light dot product used camera-rotated surface normals. Lighting now uses fixed world-space normals/light direction and a two-sided face response; normalized light/color distribution is invariant across yaw/pitch. Lighting still intentionally reflects **world geometry**, not photo-realistic shadows or a GPU shader. |
| R300 | Check intricate implicit, domain, parametric and mixed surfaces for **holes, truncation, starvation, performance, exports and cancellation**. | **Corrected and tested:** previous implicit mesh hard-cap (24k faces) could truncate complex topology; new bounded full-mesh allowance reaches the scene 66k ceiling, preallocates fair per-plot face/230k-evaluation budgets, adaptively reduces detail **before** sampling, and resamples unusually complex meshes rather than painting broken partial output. Oscillatory sample `cos(x+y+z)=cos(x)+cos(y)+cos(z)` now yields 57,360 complete faces at requested detail 96 as a single plot, or 19,848 complete faces per plot with three instances; no scene-limit flag in these tested cases. Node and actual Chromium cover mixed surface modes, cancellation, JSON/SVG, singularities, camera and layout. |

**Known limitations / honest scope:** Drawing still uses CPU sampling and SVG painter sorting, not a WebGL depth buffer. Mutually intersecting transparent surfaces can show incorrect occlusion; sharp domain-color modulus bands remain polygon-faceted; phase-based domain3d ignores its solid Surface color for the phase-filled polygons. Thin implicit components, singularities or under-resolved zeros can still disappear; more mesh detail increases CPU, DOM and export cost. Browser localStorage capacity is controlled by the browser, not expanded by this app. The renderer can show at most three visible 3D plots, while keeping additional project objects hidden. Synchronous SVG/raster export may block the UI within budget; live preview cooperatively cancels stale work. A live hosted HTTP deployment and hardware GPU/browser matrix have not been verified.

**Acceptance rule:** `docs/quality/TEST_REPORT_CURRENT.md` distinguishes regression scripts actually completed from interrupted groups and records source-to-ZIP replay evidence. Deliver only changed/new website-root `mathillustrator/` paths; do not alter existing tool icons, root HTML or MathReader, and do not commit Git.

## Round 44 — Compact, consistent interface and diagram construction (2026-11-14)

Carry forward R01–R300, the frozen tool-icon rule and legacy JSON compatibility. The immediate user feedback rejects a narrow 3D Background picker, obsolete Interface toggles and "Essential only", requests independent 3×3 freehand modes, reliable Swap label side and general symmetrical, compact Properties controls. This round addresses those cases without a wholesale UI rewrite.

| ID | User requirement | Round 44 disposition |
|---:|---|---|
| R301 | Make 2D and 3D Settings follow the **same alignment rules**: Background must be **after Theme** and use the full width of its select cell. | **Implemented, Chromium verified** for both modes; native color control remains clickable. Shared CSS applies equal label/control edges while retaining mode-specific settings. |
| R302 | Remove obsolete **Canvas coordinates** and **Reduced motion** toggles; use the 2×2 Interface area more usefully. | **Implemented:** replaced with functional **Auto-place arrow labels** and **Tooltips** controls, alongside 3D mode and Auto Pan / Move (2D). The former two controls and their retired persisted keys are no longer used; existing status/footer coordinates are not removed by this unrelated preference change. |
| R303 | Freehand curves need independent **Solid/Dashed/Dotted** × **None/End/Both arrows** Properties selects, giving **nine combinations**. | **Implemented** in live SVG and saved project data; default remains Solid / None for old documents. Path strokes use SVG dash patterns; arrows follow local first/last tangents, not tool-icon changes. Strict model validation rejects malformed or non-freehand style keys. Zoom and raster/SVG output inherit the constructed SVG geometry. |
| R304 | Remove **Essential only**; make **all Geometry tools available**. | **Implemented:** toggle and hide/show handler deleted; previously advanced geometry buttons appear by default in their existing sections (3D still has its dedicated plotting workspace). Existing constructions/JSON unaffected. |
| R305 | **Swap label side** must place morphism label on the opposite side even when auto collision avoidance runs. Prefer automatic diagram-label placement, with manual offset only as a last resort. | **Reproduced and corrected** by constraining auto label collision candidates to tangential/outward displacements on the chosen side. Tested straight, vertical and curved arrows; direct and alternative routing; collision near an extra node. Auto-place toggle allows opting out of global automatic relocation without changing object/manual offsets. Crowded diagrams are still best-effort. |
| R306 | Fix morphism Arrow style input width and audit Properties/Settings for a **shared right-hand control edge** and readable short labels. | **Implemented, Chromium checked** common property select/input alignment, including Name, freehand styles, Arrow style, routing and the 2D/3D Background/Theme pair. Preserve all existing icons and color palettes. |
| R307 | Group adjacent **short numeric fields into compact symmetrical two-column rows** where practical. | **Implemented:** morphism Label position/distance/shift X/shift Y in 2×2; 3D Mesh detail/Opacity/Yaw/Pitch in 2×2; existing 3D x/y/z bounds keep their requested 3×2 layout. Property labels wrap above their numeric inputs; no new manual help labels. |
| R308 | Maintain bilingual instructions, legacy import, undo/redo, faithful exports, and actual **Node + Chromium** regressions; deliver only changed/new `mathillustrator/` files and no Git commits. | **Tests and evidence:** see `docs/quality/TEST_REPORT_CURRENT.md`; isolated real Chromium plus schema/model and format roundtrips. The old TikZ exporter still deliberately disables freehand paths because translating a smoothed stroke to a few TikZ points would not be faithful. |

**Known limits and deferred work.** Automatic collision avoidance cannot guarantee globally optimal placement in exceptionally dense diagrams; manual dragging/offsets remain available. Freehand arrow geometry uses the tangent to the rendered ends; closed/noisy/self-intersecting curves may produce visually overlapping heads. A full redesign of every historical section is out of scope; a representative layout/property-wide audit was performed rather than claiming every viewport/font combination is perfect. Native browser color inputs may render differently across operating systems. Real-site/CDN deployment, physical touch and non-Chromium browsers are not verified by the isolated test harness. No existing tool glyphs were altered.

## Round 45 — Actual 3D Lock, recoverable deletion and responsive orbit (2026-11-14)

Carry forward all requirements through R308, the three-visible-plot rule, unchanged existing tool icons, and strict website-root ZIP overlays. User reports continued dramatic lighting changes during drag, failure to list deleted implicit surfaces in Recently Deleted, slow implicit-surface interaction and possible decorative 3D Lock.

| ID | Requirement and failure mode | Implemented result and boundary |
|---:|---|---|
| R309 | Orbit must not visibly paint only part of a complex 3D mesh, causing false dark/light bands or temporary missing faces. | **Implemented:** build all new SVG primitives offscreen, then swap the complete group atomically. A partially constructed frame is never displayed. Keep the previously complete scene until the new frame is ready. World-anchored face-light calculations remain unchanged. This addresses progressive-redraw flicker, **not** the inherent painter-order artifacts of overlapping translucent surfaces. |
| R310 | Implicit surfaces are slow to orbit; avoid repeatedly restarting expensive full-detail computation on every pointer move. | **Implemented:** temporary interactive detail capped at 12, with a queued-latest-pose coalescer during active drags. On release, restore the actual user-set detail (up to 96). Cached meshes share immutable formula/bounds/parameters; changes to camera, object name, color, opacity, visibility or Lock no longer invalidate expensive samples. Bounds, formula, domain color mode and parameter changes still invalidate the correct geometry. Browser test observes 42,504 complete triangles at rest → 5,808 during drag → 42,504 after release. Temporary preview resolution does not persist to JSON or affect high-resolution SVG export. |
| R311 | 3D Delete must place implicit and other 3D plots in Recently Deleted and support reliable restoration. | **Implemented:** 3D deletion records full plot JSON in the same bounded, locally persisted trash list as 2D; restore works in either mode, preserves original ID, formula, bounds, color, hide/lock state, updates `scene3d.nextId`, enforces three-visible plots and refuses conflicts or invalid full scenes without discarding the trash entry. Storage remains browser-quota-limited; users should back up projects by downloading JSON. The existing 2D trash schema stays compatible (`objects` array retained). |
| R312 | Decide whether the 3D Lock icon is real or decorative. | **Existing and now explicitly regression-verified:** Lock disables a plot's Properties edits and Delete; Unlock restores those actions. Hide/Show and global camera orbit remain possible because Lock protects the plot definition, not the view. Keep the existing lock icon unmodified. |
| R313 | Run numerical, cancellation, persistence, UI and earlier 2D/3D regression tests. | **Verified as detailed in `TEST_REPORT_CURRENT.md`:** Node tests plus live headless Chromium interaction, recovery/conflict storage shim, previous 3D and 2D diagram tests. Never call CPU/SVG sorting a true depth buffer or imply WebGL acceleration. |
| R314 | Lock/Delete and other 3D list actions must work with a real physical click immediately after editing a numeric setting. | **Reproduced and fixed:** the focused setting committed on `change` and fired the same change a second time on blur triggered by the next button's pointerdown. That no-op mutation rebuilt the 3D list before pointerup, removing the clicked button and dropping the click. 3D settings now skip edits when the validated value equals the current scene option. Chromium verifies real pointer Lock/Hide/Show/Unlock/Delete clicks directly after changing mesh detail. |

**Remaining limitations:** Actual translucent intersections and coplanar overlapping surfaces still use depth-sorted SVG polygons and can show occlusion/brightness order changes at some angles. Low-detail orbit preview is deliberately less smooth than the settled scene, especially near very thin implicit components. Initial high-detail sampling, full SVG DOM repaint and synchronous image export can still be expensive at 3×96 mesh detail. The renderer is not GPU-backed. A web page cannot raise the browser's storage quota. Screenshots from the hosted website, Firefox, Safari, hardware GPU profiling and physical devices have not been validated in this round.

## Round 46 — Unified compact color controls, vector magnitude ramps and parametric layout (2026-11-14)

The user's three screenshots after Round 45 show a right-squeezed 3D swatch palette, three instead of four Interface checkboxes, and vertically stacked `uMin/uMax/vMin/vMax` fields. Keep all earlier aesthetic rules: two-column symmetry, no new tool icons, legacy project compatibility, and optional color controls that do not change the user's previously saved drawings.

| ID | User requirement | Round 46 disposition |
|---:|---|---|
| R315 | 3D Surface color must occupy the **left half**, ten swatches arranged in **two centered rows of five**, not squeezed to the right. The right half is **Multi-color** and Object opacity. | Implemented. One compact two-column inspector shared by surface and vector plots; native custom picker above centered 5×2 swatches; checkbox and opacity vertically aligned on the right. Single color picker/swatches visibly disable while a gradient is selected. Existing 2D properties unaffected except vector-field styling. |
| R316 | Add a red→purple→blue **multi-color surface** switch, and matching vector-field **Color range** switches in **2D and 3D**. | Implemented: sampled world-space z height sets color on surface, parametric and implicit triangles. Vector arrows use magnitude, even if their displayed lengths are normalized. The hue mapping uses fixed red `#ef4444`, purple `#a855f7`, blue `#3b82f6` endpoints. Selected original single color and opacity are saved independently; no geometry resampling when toggling color. 3D complex domain coloring keeps its phase/modulus scheme by default, with optional `Single color` scheme and explicit Multi-color override. Flat vector magnitudes map to purple; near-zero/undefined samples remain omitted. |
| R317 | Arrange uMin, uMax, vMin, vMax in an exact **2×2** grid. | Implemented with compact editable inputs and the existing safe expression parser, transaction, and validation. Visual browser assertions check both rows and columns. |
| R318 | Fill the vacant fourth **3D-specific Interface** checkbox with a useful functional control. | Implemented **Fast 3D orbit**, default on. This governs the existing detail-12 interactive preview and can be disabled to request full-detail orbit. It is a local UI preference, not a project-model setting. It is hidden in 2D but preserves its preference for the next 3D session. |
| R319 | Debug 3D along with color/layout changes, including mixed plots, canceled tasks, export and persistence. | Node checks exercise five plot modes, old/new project models, invalid saved flags, face-color stability across camera moves, mesh cache keys, cancellation. Actual Chromium checks cover 2D/3D palette geometry, color/opacity switches, 2×2 inputs, mixed 3D scenes, local prefs and JSON download. Consult the latest test report for exact completed gates. |

**Known limits:** This is CPU/SVG face or arrow coloring, not continuous GPU per-fragment shading. Surface colors are sampled at face centroids, so visible bands can remain at finite mesh detail. Flat scalar ranges show purple (center). The red-purple-blue hue scale represents world z (surfaces) or vector magnitude (fields); it does not imply scalar physically meaningful temperature. Unlike real Z-buffer rendering, transparent overlap remains approximate. Renderer budgets and browser storage quotas are not removed. No Git commits, no existing tool-icon changes.

## Round 47 — Higher real implicit mesh detail; 2D/3D object order; first of 12 Geometry additions (2026-11-14)

Continue from the Round 46 authoritative source. The user specifically reports that increasing Mesh detail does not improve implicit surfaces, asks for continued 3D performance improvements, staged implementation of the **12 previously proposed nonredundant geometry operations**, strict construction glyph semantics, and drag-reordering every object row in the left panel in **both 2D and 3D**. Existing tool icons are frozen. New icons must truthfully show the number of construction clicks, their control dots must be consistent with established sizes, and the marks must depict the construction being produced. Do not confuse list order with mathematically correct 3D depth-buffer occlusion.

| ID | Requirement | Round 47 disposition |
|---|---|---|
| R320 | Make increasing 3D Mesh detail increase **real implicit surface mesh density**, not merely a displayed setting, while preserving complete topology and budget behavior. | **Implemented and Node/Chromium checked:** the previous 52-cell/axis hard cap was replaced by a monotone 10–88-cell resolution mapping; a cached low-resolution pilot estimates formula-dependent triangle density before high-detail sampling. A tested oscillatory implicit surface increases 19,848 → 59,856 → 113,676 → 161,832 → 199,200 complete faces at requested detail 22/44/65/80/96 when alone. High detail can still be budget-reduced in multi-plot scenes; this is explicit, not a quality guarantee. |
| R321 | Continue improving 3D performance, memory allocation, and the response to expensive implicit surfaces. | **Implemented:** 850,000 scene evaluation budget; up to 210,000 triangle faces for one visible face-producing plot and **135,000 total for two or three** such plots; vector-only plots do not unfairly consume the triangle budget. A cache bounded by an estimated 192 MiB reuses meshes and the small pilot; scalar evaluation avoids per-cell temporary coordinate arrays; worker-like cooperative frame scheduling and low-detail orbit preview remain in place. This is **not** real GPU acceleration or a cancellation mechanism for synchronous exports. Very high mesh quality intentionally costs more rendering time/DOM memory. |
| R322 | Start implementing the 12 recommended Geometry items in **small, testable increments** with strictly correct new glyphs and dynamic dependencies. | **1/12 implemented: Angle Bisector**. Choose three point anchors A–B–C; B is the vertex, and the constructed **ray** follows the normalized interior angle bisector as anchors move. Invalid zero-length rays or straight 180° angles are rejected. The **only new** tool glyph has exactly **three equal r=2 control dots** depicting A/B/C and one interior bisector ray. No older glyph is touched. The construction supports undo/redo, saved JSON and SVG, and `AngleBisector(A,B,C)`; restricted TikZ remains unavailable rather than silently flattening the curve. |
| R323 | Allow **all displayed 2D and 3D object rows** in the left panel to be reordered by drag. | **Implemented and Chromium checked:** a dedicated grip on each listed row supports drag and drop; keyboard **Alt+↑/↓** changes order without a mouse. Reordering modifies the actual persisted draw-order array, preserving stable IDs and references, undo/redo, JSON and hidden objects. The 2D list is virtualized; drag targets must be in the currently rendered list viewport (scroll first for distant rows). In 3D, mathematical camera depth still determines most surface occlusion; row order is not a substitute for depth-buffer rendering. |
| R324 | Investigate numerical completeness, high-detail budget behavior, compatibility and existing regression stability. | Node and real headless Chromium tests include actual implicit polygon counts at multiple detail levels, conforming 3D meshes, geometry dependencies, frozen icon snapshots, undo/redo ordering and legacy projects. See current test report for completed scripts and environmental limits; never credit interrupted runs as passing. |

**Remaining Geometry queue (11/12):** Point on Object; Perpendicular Foot; Tangent to Circle; Circular Arc; Parabola; Hyperbola; General Intersection; Geometric Transformations; Locus / Trace; Fixed Length / Angle; Triangle Centers. Implement each with genuine dependencies, nonredundant UI and glyph click counts matching actual behavior, not cosmetic placeholders. Before adding a tool, check existing constructions to avoid duplicate capability. New buttons should not distort the established icon grid or existing labels.

**Known limits:** CPU/SVG still uses painter-order depth sorting and cannot guarantee correct transparency for intersecting 3D surfaces. Up to 200k polygons can be expensive to paint or export; raising finite budgets does not promise constant frame rate. Rapid features, singularities and surface components smaller than the grid may still be missed. Browser storage quotas remain browser-controlled. Large scene/high-detail export is synchronous and may temporarily block the UI. Browser tests use local injected modules, not the live production website. No Git commit.

## Round 48 — 3D lighting depth, square palette geometry, compact inline controls (2026-11-14)

This round follows the user's six screenshots after Round 47. Respect the cumulative pixel-layout conventions; do not change any existing tool icon or construction count.

| ID | User requirement | Result |
| --- | --- | --- |
| R325 | Multicolor 3D surface lighting must reveal curvature without changing intensity as the camera orbits. | **Implemented.** Gradient faces now use a stronger world-fixed, two-sided normal response, with a 26% geometric ambient floor and RGB brightness factor of `0.38+0.62*shade`; light-off is unchanged with `shade=1`. Fixed world normals mean camera yaw/pitch do not remap a face's light or color. Phase-domain coloring remains more gently shaded so argument hue semantics stay legible. This is flat per-face lighting, not per-pixel GPU shading. |
| R326 | Common swatches in the 2D and 3D inspectors must remain squares with equal spacing and visually equal left and right margins. | **Implemented.** Every two-row five-column inspector palette now uses a centered maximum 116px grid with 4px gaps and responsive, aspect-ratio-1 square tiles (maximum 20px); neither 2D nor 3D can stretch a palette into horizontal rectangles. Controls remain mouse and keyboard accessible. |
| R327 | In 3D Interface, 3D plotting mode must be the upper-left checkbox, Fast 3D orbit the upper-right, while 2D keeps its existing options. | **Implemented** using explicit grid positions and mode-specific visibility. No new settings or persistence fields. |
| R328 | Keep the 2D vector-field Properties layout from the preceding release, with Color range to the right of Vector color. | **Preserved.** The 2D vector arrangement and its width/opacity properties remain unchanged; only shared square palette sizing is corrected. |
| R329 | Give 3D vector fields an independent Line width in the same compact right-hand column as Color range and Opacity. | **Implemented.** Width accepts a finite 0.1–12 CSS/SVG pixel value, default 1.5 (including old JSON with no width field). Line shafts and arrowheads scale with the width. Validation, undo/redo, JSON and SVG honor it; changing it does not re-evaluate vector equations or invalidate the mesh cache. |
| R330 | In compact two-column 3D fields, labels and inputs must share a single line, like x/y/z drawing region fields. | **Implemented.** Parametric u/v min/max remain a two-by-two grid with labels immediately left of inputs. The 3D opacity and vector line-width inputs also use aligned inline labels rather than stacked fields. |

**Regression and limits:** The dedicated Round 48 Node and Chromium suites test world-fixed shading and strong gradient brightness differences, classic 2D/3D palettes, exact square dimensions/centering, interface checkbox positions, in-row parametric controls, old/new vector width, export and persistence. The full Node suite passes 315/315. The actual 3D overlay is still CPU/SVG; no claim of correct occlusion, GPU depth buffering, per-fragment lighting or fast 200k-triangle rendering. Web-hosted caching and mobile device-specific browsers require separate checks.

## Round 49 — Consistent compact styling and second new Geometry construction (2026-11-14)

The user's five screenshots after Round 48 establish a **single global layout rule** for selected-object Properties, batch-selected Properties, New object style and vector fields, while retaining the familiar square 5×2 centered palette. No existing tool glyph may be changed. All numeric edits, project files and separate 3D workspace must remain compatible.

| ID | Requirement | Round 49 disposition |
| --- | --- | --- |
| R331 | Make the four 3D Visualization guide checkboxes **compact**, symmetric 2×2, similar in spacing to the single Transparent background checkbox. | **Implemented** with compact grid rows and matched column positions; do not enlarge the label spacing or move them into a long vertical list. Chromium asserts actual positions. |
| R332 | Opacity and line-width inputs must have **matching widths**; 2D vector controls must not overlap their color picker or square swatches. | **Implemented** with one shared stroke-only grid. Centered color picker and palette use the left column; the right column contains compact equal-width numeric inputs. Existing vectors and new shapes share these sizing rules. Chromium checks nonoverlapping actual rectangles and input widths. |
| R333 | For **every stroke-only style**, move **Opacity first, Width second** to the right of Stroke; if Fill is present, keep both values below the color controls. Caption abbreviations in tight spaces: `Opacity`, `Width`. Order must not vary across tools. | **Implemented** for single-selection, multi-selection, 2D vector-field, 3D vector-field and default new-object style. Existing fill-capable style retains a wider full-width lower row. Both selectors remain available independently. |
| R334 | Parametric 3D bounds must read `u min`, `u max`, `v min`, `v max`, while keeping labels on the **same line** as inputs, in the existing 2×2 grid. | **Implemented**, including Chinese labels. No changes to bounds validation or persisted numeric keys. |
| R335 | Continue the twelve strictly nonredundant Geometry tools with dynamic dependencies and truthful tool glyphs. | **2/12: Perpendicular Foot** implemented. Click a point, then an existing straight line/segment/ray; the dependent projection is a point on the **unbounded supporting line** (even beyond a segment or behind a ray), and moves when either anchor or line changes. The **new glyph only** has **two equal-size click markers**; old icons stay byte-identical. `Foot(P,LineName)` works with dynamic refs, undo/redo, JSON and SVG, and refuses invalid refs/cycles. |
| R336 | Debug 3D while making the layout changes; no false performance/occlusion claims. | **Regression checked:** module startup, 3D Properties, bounds, checkbox positions, 3D vector numeric alignment, gradient controls, cross-mode behavior and existing object-ordering. No change to the 3D mesh sampler or renderer budget in this cut; GPU Z-buffer and transparent intersecting surfaces remain unresolved. See quality report for exact gates. |

**Remaining 10/12 Geometry queue:** Point on Object; Tangent to Circle; Circular Arc; Parabola; Hyperbola; General Intersection; Geometric Transformations; Locus / Trace; Fixed Length / Angle; Triangle Centers. The existing first tool is Angle Bisector. Keep glyph marker count equal to required construction clicks, control points consistent in size, and do not alter older glyphs. Reuse working construction operations rather than invent redundant tools.

**Known limitations:** The new Foot is defined on the supporting infinite line, not clipped to a segment/ray domain. Clicking an existing line can require a clear visible stroke in crowded scenes; the separate Geometry picking system is not a guarantee of target availability behind dense plots. Deeply overlapping translucent 3D faces still require a real depth buffer to fully resolve. Browser testing here uses injected local modules and does not assert live hosted assets, Firefox/Safari or GPU performance. No Git commits.

## Round 50 — Remaining Geometry foundation (2026-11-14)

The user requested **all ten** previously proposed Geometry *categories* in one code-focused cut, explicitly leaving layout polishing and comprehensive debugging for a later round. Round 50 adds fourteen individual buttons covering ten groups, organized under seven concise Geometry subsections: Points & measurements; Lines & constructions; Circles & conics; Polygons & centers; Intersections; Transformations; Curves & loci. All existing glyph paths remain unchanged.

| Requirement | Current implementation / testable scope |
| --- | --- |
| R337 Point on Object | Two clicks: select supported geometric object, then its on-object position. Saved scalar parameter recomputes dependent point; points can be dragged along sampled source path. Segment, ray, line, circle and selected conics/curves supported. A line is previewed within a finite window. |
| R338 Tangents to circle | Two clicks: external point, circle; creates both tangents. No tangents for a point on/inside circle. Dynamic dependencies, JSON and SVG. |
| R339 Circular arc | Three clicks: start, through-point, end. Circumcircle-derived arc; near-collinear anchors rejected. |
| R340 Parabola | Two clicks: focus point and existing directrix. Sampled world-space conic, rejects focus on the line. |
| R341 Hyperbola | Three clicks: two distinct foci, one point on branch; samples the branch selected by that point. |
| R342 General intersection | Two clicks: choose curves. Numerically samples world-space polylines and creates stable-index crossing points for detected roots, capped at 32. Near tangencies and branch discontinuities may be missed; this is **not** an exact algebraic conic solver. |
| R343 Geometric transformations | Reflection (source + line), rotation (source + center, numeric degrees), translation (source + start/end points), dilation (source + center, scalar). Transform copies dynamically resample source geometry; no source mutation. Polygon/rectangle/regular polygon closure and Bézier source paths supported. Nested unsupported objects may be unavailable. |
| R344 Locus / trace | Two clicks: dependent target point + constrained Point on Object driver. Samples 65 dependency states. Intentionally not available above 250 2D objects to prevent runaway recalculation. No symbolic locus analysis or exact tracing through singularities. |
| R345 Fixed length / angle | Two-click fixed length segment follows direction anchor with entered exact finite positive length. Two-click fixed-angle marker uses reference point + vertex with entered degrees. **Angle feature is a measurement/arc marker, not a full solver constraining another vertex.** Expressions may use pi/e via the restricted math parser. |
| R346 Triangle centers | Three vertices, dynamic centroid by default; Properties selector switches to incenter, circumcenter, or orthocenter. Collinear vertices rejected. |
| R347 Glyphs & regression | Every new tool icon has exactly its 2 or 3 **equal-radius control markers** corresponding to selection clicks; reference objects count as one click each; no extra markers for computed points. Frozen older glyphs remain byte-identical. Node and real Chromium basic test provenance in current quality report. |

**Accepted R50 limits:** Basic construction/persistence/renderer integration only. Geometry picking beneath overlapping strokes, exact roots near tangency, continuous conic branch identification, trace accuracy at singularities, and exhaustive drag/undo/export/device performance are *next-round debugging* rather than claimed passes. SVG and JSON reflect new objects; restricted TikZ refuses unsupported shapes. Source names, object IDs, dependency graph, and legacy JSON version remain unchanged. No Git commits, no unsupported fallback, and only changed/new `mathillustrator/` files in the overlay.

## Round 51 — temp4 first, focused UI and measurement repair (2026-11-14)

The authoritative incoming sources are the user's **Round 50 `mathillustrator(5).zip`** and the illustrated single-page **`temp4.docx`**. These are the current requested rules; implementation status follows and supersedes contradictory historical tutorial statements where indicated.

| ID | Requested behavior / constraint | Round 51 temp4 disposition |
| --- | --- | --- |
| R348 | Stroke color rectangle must sit **beside** the Stroke caption, not on a new row; 2D/3D Properties must remain compact/symmetric with five-by-two square palettes. | **Implemented** for fill-bearing shapes, stroke-only shapes and 3D single-color pickers. Opacity/Width alignment and existing swatches retained. |
| R349 | Move-mode **single-click** selects without navigating the Objects list; **double-click an object** in the drawing to reveal the corresponding left Objects row. Empty-canvas double-click can clear selection. | **Implemented**. Uses the last actual pointer hit because a canvas redraw can retarget the later `dblclick` event to the SVG root. Search filtering is cleared only if needed; virtualization scrolls to the item. No project or history state changed by navigation. Not claimed for non-Move modes or 3D orbit. |
| R350 | Triangle, quadrilateral, other polygon, rectangle, parallelogram, regular polygon, circle and ellipse **area** in the same read-only Properties measurement position as segment Length and Angle. Read-only Length box matches the width of adjacent input boxes. | **Implemented** with pure live measurements from the existing resolver. Areas use square drawing units; regular/derived polygons use the authoritative live vertices; both 3-point focus ellipses and legacy 2-reference ellipses supported. Invalid, zero-area, self-crossing or unresolved geometries show `—` instead of a false number. No saved derived values or JSON schema changes. Fixed-length segment also measures its exact authored length. |
| R351 | Align 3D `u min` / `v min` and drawing-region `x min` / `y min` numeric input origins without misaligned labels. | **Implemented** by identical fixed caption columns in both 2D and 3D compact region editors, retaining evenly spaced two-column layout. |
| R352 | Any field with a numeric range should show a short hint when the label is hovered. | **Implemented** for dynamic numeric fields with min/max, static Settings numeric limits, 2D region bounds, 3D region and parametric bounds and parametric start/end constraints. Hints express actual ranges or finite/ordered-bound conditions. Numeric validation remains authoritative. |
| R353 | Avoid diamond/rhombus glyphs in the Objects list. One family glyph per subsection is sufficient; **do not alter any existing tool icon**. | **Implemented**: previously generic diamond list badges for new construction types use concise family glyphs; no existing palette tool SVG path or click marker modified. Existing glyph marker-click parity remains governed by Round 50 regressions. |
| R354 | Object subtitles should be short, ellipsized when necessary, with complete text on hover. | **Implemented** for 2D and 3D object list summaries; complete original descriptions remain available as hover titles without shortening project data. |
| R355 | Redesign user tutorial into smaller subsections, rather than dense uninterrupted bullet lists, in English and Chinese. | **Implemented**: drawing, controls, and geometry information reorganized under topical subsections; added dedicated measurement/inspector guidance; corrected double-click instructions in both languages. No legacy technical guide deletion. |
| R356 | Repair subtle second-order defects exposed during temp4 test, without widening scope into an unbounded Geometry/3D rewrite. | **Implemented**: repeated unchanged field `change` events and already-applied x/y numeric blurs no longer rebuild Properties and swallow the next row click. 3D double-click no longer manipulates 2D selection. Browser tested. |

**Round 51 next cuts (not claimed resolved here):** numerical General Intersection root accuracy/branch persistence near tangencies, Locus continuity across invalid samples, transformed curve ownership/closure and fixed-length/angle behavior under degenerate source motion; deeper 2D selection/drag/undo and SVG export adversarial cases; implicit 3D completeness, orbit redraw costs, world-fixed lighting and overlapping/translucent surfaces. Current 3D is CPU/SVG with approximate painter ordering, not an exact depth buffer. Investigate confirmed failures with red/green tests before changing algorithms. Respect frozen existing tool icons, changed-file-only `mathillustrator/` root ZIP overlays, actual Chromium tests, and **no Git commits**.

## Round 51 — Cut B: Geometry ordering, glyph correctness and circle inversion (2026-11-14)

The user supplied a screenshot of the Polygons & centers palette and explicitly requested:

| ID | Requirement | Implementation / limits |
| --- | --- | --- |
| R357 | In Polygons & centers, put **Triangle first**; remove **Quadrilateral**. | Triangle now leads the subsection. Quadrilateral removed from tool palette and new-tool registry; arbitrary four-sided figures remain possible with Polygon; existing polygons/edge references and JSON are unchanged. |
| R358 | Within **every** Geometry subsection, sort tools from easy/basic to advanced. | All seven subsections explicitly reordered in source. Translations appear first under Transformations; circle inversion last. UI-level reorder of whole subsections remains supported; in-section order fixed. |
| R359 | Add **reflection against a circle**, mathematically circle inversion. | Added two-click Circle inversion tool (source object, defining circle). Uses C + R²(P-C)/|P-C|², center undefined, dynamic circle radius/center and source dependencies. It samples straight segments as curved images (instead of transforming only endpoints), splits singular results so paths cannot bridge through infinity; supports JSON, undo/redo, SVG and drawable selected source types. It does not alter original objects. Invalid center images and wrong reference types are rejected; valid objects cannot be dragged into a configuration with no finite image. |
| R360 | Redesign **all newly introduced** SVG tool pictograms elegantly and faithfully; construction markers must coincide with their actual mathematical features and real clicks. | Replaced all 14 Round 50 pictograms and designed Circle inversion (15 total); same marker radius `2`, exact counts (2 or 3), actual source/guide control locations; computed points indicated by hollow, not filled, dots. Parabola focus/directrix, hyperbola foci, tangent point/ring, triangle centroid/medians, transformation centers and source/image positions now have explicit geometric meaning. **Older icons remain unchanged**, per frozen-icon rule. |
| R361 | Debug/test **every** Geometry item, including subtle second-order failures. | Chromium executes/picks all **44** Geometry palette buttons and confirms the exact seven subsection order; validates all 15 redesigned glyph click counts/radii and spot-checks marker positions on depicted paths. Focused real Chromium construction verifies point/segment inversion, rejection of center singularity, undo/redo, downloaded JSON. New pure Node regressions cover exact involution, arc curvature, circle inversion, singular splits, wrong reference validation and move guards; previous full Node/Chromium suites cover earlier constructions. **Not** a claim of exhaustive interactive construction/drag for all 44 tools or proof of numerical intersection/locus accuracy. |
| R362 | Do not introduce hidden fallbacks, alter existing icons or unrelated 3D pipeline, commit to Git, or ship unrelated files. | This cut touches only changed source/docs/tests under `mathillustrator/`. Existing 3D rendering limitations, exact General Intersection tangencies and Locus continuity remain queued for dedicated cuts. |

**Second-order fix:** a transformed-copy label previously anchored to an average of its *source* references instead of the resulting image; calculate the anchor from the actual transformed path, including circle inversions. Preserve legacy document semantics. On visually discontinuous inversion images, the renderer/export now emits separate SVG polylines rather than connecting a missing point across a pole.

## Round 51C — User feedback, canvas navigation, labels and subtle Geometry compatibility (2026-11-14)

The user reports that Round 51's object double-click navigation did **not** work reliably in practice: single-click in Move must select without navigation; **two real successive clicks on the same visible object** must reveal/focus the matching row in left-side Objects, even when a search filter excludes it. Never rely solely on the DOM `dblclick` target after the SVG redraw, which can replace the target element. Exclude a drag or two different objects from double-click detection; reset gesture history on tool switches and document restoration. Must test *real pointer sequences*, including point and curved objects.

Object-list subtitles must be **ultra concise** (generally a short geometry name, not verbose construction prose). Every summary must have a meaningful full hover title. For two-circle and line-circle intersections, **never** show `?` or unexplained `+`/`−` branch signs, and never refer to unknown parents as if known. Display two distinguishable object names in their main title; use a short type subtitle, with actual defining names available on hover. Avoid ungrounded placeholder references anywhere user-facing.

**All newly created label-capable objects**—Geometry points/shapes/curves, Text, Diagram nodes, Morphisms, and imported `tikz-cd` morphisms whether labelled or empty—must default to LaTeX. Their unique **Name** remains ordinary untypeset text. Legacy imported JSON explicitly set to Plain must remain Plain, and pre-format legacy labels without a mode must retain historical rendering unless the user opts in. Name and optional displayed label are independent. The LaTeX setting must not silently rewrite existing label text.

In Settings → Show, put **Label placement** above Grid / Axes / Labels checkboxes. Tutorials are for end users: give steps and short examples, not release notes or developer QA remarks (like past icon, palette or input alignment changes). Preserve bilingual English/Chinese user guidance. Detailed implementation notes and test caveats belong in documentation, not the live tutorial.

**Second-order Geometry audit:** account for old, still-rendered 2-point rectangle and 2-point ellipse representations when newer numerical construction tools call `r50SourceShape` for intersections, constrained points or circle inversion. Sampling must be consistent with the existing renderer, dynamically follow their original anchors, and fail conservatively for degenerate bounds. Keep backwards-compatible project JSON, no silent format rewrite.

**Self-critique (mandatory at each cut):** name the precise defect reproduced, distinguish algorithmic checks from actual browser interactions and live-host verification, list uncovered edge cases openly, and avoid presenting palette-selection checks as exhaustive construction validation.

## Round 51D — Geometry glyph correction pass and sweep (2026-11-14)

The user requested a focused **glyph-correction round** rather than adding more Geometry tools. Scope: redraw the newly designed Geometry glyphs so their depicted objects are mathematically correct and elegantly positioned; keep older frozen icons untouched; then run a Geometry debugging sweep.

| ID | Requested behavior / constraint | Round 51D disposition |
| --- | --- | --- |
| R359 | Redraw new glyphs so object positions are mathematically accurate and visually clean. | **Implemented** for Point on object, Fixed length, Fixed angle, Perpendicular foot, Tangents to circle, Parabola, Hyperbola, General intersection, Locus, Rectangle, Parallelogram and all Transformation glyphs. |
| R360 | Point on object glyph should show a random curve and a chosen point on that curve. | **Implemented** with a nonstraight curve and on-curve markers. |
| R361 | Fixed length should start from the Segment glyph and use two equal perpendicular tick marks. | **Implemented**; dashed placeholder removed. |
| R362 | Fixed angle should start from the Angle glyph and use two arcs. | **Implemented** with the original angle shape and two concentric angle arcs. |
| R363 | Perpendicular foot glyph should not show a separate point on the horizontal line. | **Implemented**. |
| R364 | Tangents to circle must draw both tangents correctly and indicate both tangent points. | **Implemented**. |
| R365 | Parabola glyph should not place a marker on the directrix. | **Implemented**. |
| R366 | Hyperbola glyph should show two vertices and two foci, with no stray joining segment. | **Implemented**. |
| R367 | Rectangle and Parallelogram glyphs must show all four vertices. | **Implemented**. |
| R368 | General intersection glyph should show two nontrivial curves and their actual intersection point. | **Implemented**; the first redraw was corrected after the browser sweep caught an off-curve point. |
| R369 | Transformation glyphs must not use dashed paths, hollow point circles, arrowheads or a rotation radius; use a cross for the transformed image. Circle inversion should remove the point on the inversion circle; rotation and circle inversion should use a larger radius. | **Implemented**. Crosses now denote transformed images in Reflection, Rotation, Translation, Dilation and Circle inversion. |
| R370 | Locus glyph should show a dashed random curve with a point on it. | **Implemented**. |
| R371 | After glyph changes, test all Geometry items for debugging. | **Implemented** with a full 44-tool Chromium palette sweep plus current Geometry construction and regression scripts. Exact construction correctness for every tool under every drag/undo/export path is **not** claimed; see quality report. |

**Design clarification:** this cut intentionally prioritizes mathematically faithful glyphs over a rigid one-filled-marker-per-click convention when those two goals conflict. Filled circles indicate defining points when useful; transformation outputs use crosses. Older pre-Round-50 icons remain unchanged.

## Round 51E — Exact Objects/Tools glyph parity (2026-11-14)

**User requirement R372:** Every icon in the **left Objects panel** must depict **the exact same glyph as its corresponding right Tools-panel icon**, except plotting objects, which retain their separate plot symbols. Preserve all existing right-panel glyph paths and geometry; do not redesign any icons in this cut.

**Implemented:** Both sides now call the same SVG factory, so paths, markers, viewBox, stroke widths, dimensions, and color rules are shared rather than copied. This applies to all valid Geometry and Diagram object types, including restored legacy objects. A `transformCopy` object uses the icon for its specific transform (`reflect`, `rotate`, `translate`, `dilate`, or `invert`); closed splines use the Closed spline icon. Plotting objects (`function`, `parametric`, `implicit`, `vectorField`, `domainColoring`) retain their earlier Unicode symbols, and the 3D Plot list remains unchanged. The existing virtualized list, search, selections, click navigation, drag order and object actions are unaffected. Asset URLs for app JavaScript and CSS are cache-busted to `round51e`.

**Acceptance:** Exact SVG markup for new Geometry/Diagram objects, full supported-type map, transformation subtypes, closed/open curves, plotting exception, real rendered left rows and right tiles in Chromium, current Node suite, startup/selection/undo/redo/export and geometry interaction regression; no Git commits, changed-file ZIP under `mathillustrator/` only.

## Round 51F — Timestamped exports and unified plot/Geometry pictograms (2026-11-14)

| ID | Requested behavior | Disposition |
| --- | --- | --- |
| R372 | Every exported file must contain the local date and time in its filename. | **Implemented:** Save and Export filenames use `mathillustrator_YYYYMMDD_HHMMSS.ext` for SVG, PNG, JPEG, WebP, TikZ, and JSON. The semantic tikz-cd export retains its distinct `mathillustrator-tikzcd_YYYYMMDD_HHMMSS.tex` prefix. Time is captured when the download begins; document content and schema are unchanged. Unsupported PDF/Asymptote/animation remain disabled. |
| R373 | Redesign glyphs of all five 2D plotting modes to depict their mathematics. | **Implemented:** Function uses a single-valued graph on axes; Parametric uses a figure-eight curve; Implicit uses two disconnected level curves; Vector field depicts rotational quiver arrows; Domain coloring uses six colored phase sectors. The same SVG is displayed beside the plot-mode selector and in the left Objects row. 3D selectors keep their own non-2D behavior. |
| R374 | Make Geometry glyphs more consistent in tilt, marker size and strokes; maintain left/right parity. | **Implemented:** aligned Segment, Midpoint, Line, Ray, Vector and Fixed Length along matching 45° diagonals; normalized filled Geometry point/control markers to 2 SVG units; retained the shared stroke style and existing SVG factory in both panels. Specialized curve/angle/conic glyphs retain their mathematically meaningful geometry. |
| R375 | Concise delivery: changes and ZIP only; change/new files under `mathillustrator/`, no commits. | **Maintained.** Full Node and local Chromium verification are reported in the existing current quality file. |

**Boundaries:** timestamp naming applies to filenames, not metadata embedded in exported SVG/PNG/TeX; parallel downloads within the same second may receive the same suggested name and the browser decides how to disambiguate. SVG plot glyphs represent *types of plot*, not a preview of the user's actual expression. Cross-browser, hosted HTTP cache behavior and real GPU rendering remain outside this cut.

## Round 51G — transformation sketch alignment and Geometry glyph uniformity (2026-11-14)

The user supplied a hand sketch for the five **Transformation** glyphs and requested another strict geometry-icon cleanup. This cut is intentionally visual and consistency-focused.

| ID | Requested behavior / constraint | Round 51G disposition |
| --- | --- | --- |
| R376 | Use the supplied sketch to correct the five Transformation glyphs. | **Implemented.** Translation, Reflection, Rotation, Dilation and Circle inversion were redrawn to follow the provided sketch logic. |
| R377 | All glyph points should have the same size as Point. | **Implemented.** All filled point markers in glyphs now use the same radius as Point, including plotting-mode markers. |
| R378 | Angle and Fixed angle should use the same tilt. | **Implemented.** Fixed angle now reuses the same ray tilt as Angle, with two arcs added. |
| R379 | Remove the point on the horizontal line of Perpendicular foot. | **Implemented.** |
| R380 | Tangents to circle should be truly tangent, with correctly placed tangent points. | **Implemented** in the glyph drawing. |
| R381 | Hyperbola should show detached foci and vertices. | **Implemented.** |
| R382 | Rectangle should be a non-square and not tilted. | **Implemented.** |
| R383 | Remove the point on top of Regular polygon. | **Implemented.** The glyph keeps only the center point. |
| R384 | Be more uniform in Geometry glyph design. | **Implemented** for point size, angle tilt, and related line/diagonal orientation. |

## Round 51H — Derived points and lines should be usable everywhere (2026-11-14)

**User requirement:** Points created by line/circle, circle/circle and general intersections, perpendicular projections, midpoints, triangle centers and point-on-object constraints must be treated as regular point operands. Geometric straight lines created by constructions (fixed-length, parallel/perpendicular lines and tangents) must be usable as line operands. Do not prevent mathematical constructions merely because the object is computed rather than directly drawn. Preserve dynamic dependencies, avoid coercing diagram nodes or curves into points/straight lines, and respect genuinely undefined or degenerate geometry.

| ID | Scope | Implementation |
| --- | --- | --- |
| R385 | Remove restrictive type subsets from point-consuming tool click handlers. | **Implemented:** all resolved `POINT_LIKE` points can be used by Tangents to Circle, Parabola, Locus target, Rotation/Dilation center, Translation endpoints, and first point of Perpendicular Foot / Parallel / Perpendicular Through. |
| R386 | Make constrained, computed and intersection points reliably pickable and snappable. | **Implemented:** one shared `POINT_LIKE` registry drives the spatial index, source qualification and command/model validation; no free-point re-creation when choosing an existing derived point. |
| R387 | Treat computed straight tools as lines, not only primitives. | **Implemented:** one `geometricLine()` capability check uses the existing supporting-line resolver for straight/derived line types; strict invalid/degenerate rejection remains. Geometry source selection uses expected object roles even under overlapping markers. |
| R388 | Fix missed clicks caused by asynchronous canvas redraw. | **Implemented:** construction taps use live SVG hit-stack fallback on background-targeted pointer events. Object selection respects tool-required geometric roles when multiple objects occupy the same pixel. |
| R389 | Verify dynamic dependencies, Undo/Redo, JSON and compatibility. | **Implemented:** focused Node model/spatial-index tests and actual Chromium construction of circle intersections, tangents, rotation, translation and perpendicular foot. See latest verification report. |

**Remaining beyond this cut:** a transformed *copy* of a point or line is currently a `transformCopy` object and is not automatically promoted to a primitive point/straight-line role; nonlinear plotting curves and arbitrary freehand paths likewise remain non-straight. These require separate explicit geometric contracts rather than unsafe point/line guessing.

## Round 51I — mathematically grounded glyph corrections (2026-11-14)

| ID | Requirement | Disposition |
| --- | --- | --- |
| R392 | All Geometry point markers should actually render at the same **larger** size, including transformation results; no crosses for transformations. | **Implemented:** one shared 2.4-unit SVG marker radius for every Geometry tool. The five transformation icons use filled points, not crosses, hollow markers, or dashed lines. Both tool and object panels use the same glyphs. |
| R393 | Circle inversion glyph must be mathematically correct rather than merely pictorial. | **Implemented:** the depicted source and image lie on the same ray from the center, on opposite sides of the inversion circle boundary, with product of distances equal to squared radius; no spurious point on the circle. |
| R394 | Tangents-to-circle glyph must show two true tangents from a clearly separated, tilted external point. | **Implemented:** two exact analytically computed tangent feet on the circle and both tangent lines. On-circle and orthogonality tests are run in Chromium. |
| R395 | Hyperbola foci must be detached from both branches and vertices must not be marked. | **Implemented:** two separate branches with only their two foci marked outside the vertices; no marked vertices. Chromium verifies distance from each focus to the displayed branches. |
| R396 | Actually redesign both Parametric and Implicit plotting glyphs. | **Implemented:** Parametric uses an open parameter-traced spiral with two endpoint markers; Implicit uses two nested closed level contours without parameter markers. Their SVGs appear consistently in the mode preview and plotted-object list. |
| R397 | Critically validate the final rendered glyphs instead of passing stale source-string snapshot tests. | **Implemented:** new browser verification measures rendered SVG radii and geometric relationships directly. Existing glyph size test was updated from 2 to 2.4 rather than being waived. |

**Scope:** glyph-only changes; no modification of mathematical construction algorithms or saved project schema. Continue exhaustive Geometry computation tests separately.

## Round 51J — Plotting glyph and transformation scale corrections (2026-11-14)

| ID | User requirement | Implementation |
| --- | --- | --- |
| R395 | Translation glyph's paired horizontal segments are too short. | Both segments now span 16 of 24 glyph units and retain the four symmetric, filled endpoint markers. |
| R396 | Rotation and Circle inversion need larger radii. | Rotation arc radius is 10 units; Circle inversion circumference radius is 9 units. The latter satisfies the exact inversion product `CP × CP′ = 9²`, with neither source nor image on the circle. |
| R397 | Geometry glyph point sizes still appear inconsistent. | One runtime `GLYPH_POINT_RADIUS=2.8` applies to all filled Geometry markers, including the standalone Point tool, in the shared tool/list glyph definitions. Explicit DOM assertions check every rendered Geometry icon. |
| R398 | Parametric mode needs a more circular spiral with no point markers. | A smooth Archimedean spiral with over two circular turns, sampled to a continuous SVG cubic path; no filled circles or point markers. |
| R399 | Implicit mode should use an elliptic curve. | Draws an authentic nonsingular real Weierstrass elliptic cubic `y²=x³−3x+1` with a compact oval and separate unbounded component (clipped to icon bounds), not an ellipse or generic nested contour. |

No changes to Geometry construction, exported project format, SVG/JSON naming, or other tool icons. Existing left Objects and right Tools panels reuse the same icon factories.

## Round 51K — Remove redundant Intersection Point palette button (2026-11-14)

The user explicitly requested removal of **Intersection Point** because **General Intersection** is available. Removed only its button from the Intersections subsection and legacy construction-tool listing. The General Intersection tool remains. The existing `intersection` model type, imported JSON, resolver, rendering, dependency handling, undo/redo and historical saved objects remain supported. The three visible Intersections tools are Line–circle intersections, Circle–circle intersections and General Intersection; the Geometry palette now has 43 entries. No mathematical geometry algorithm or project schema was changed. Full numerical equivalence for all line/ray/segment domain cases and tangencies is not implied by this palette-only change.

## Round 51L — actual SVG point-size uniformity and separated Translation segments (2026-11-14)

- R396: Uniformity must refer to the *visible* circle marker diameter, not merely its `r` attribute. A filled marker must have radius 2.8 (matching Point) **and no inherited outline stroke**, across all Geometry glyphs and both panels. Fixed: SVG glyph normalization now ensures `stroke="none"` for every filled point, including older shape icons. Distinct non-filled geometric circles remain outlines.
- R397: Translation's two depicted segments were nearly aligned. Keep both longer, but increase their horizontal displacement: upper segment `(2,6)`–`(16.5,6)`, lower segment `(8.5,18)`–`(23,18)`. Both measure 14.5 units, with 6.5 horizontal shift. Other transformations retained.
- Keep Intersection Point removed from the visible palette, but legacy intersection objects remain loadable and have their existing icon fallback.
- Acceptance: real Chromium verifies every Geometry marker's computed stroke and 5.6-unit bounding-box diameter, Translation end coordinates and line lengths, left/right SVG parity; run full Node suite and startup.

## Round 51M — point/parallel/fixed-angle glyphs and bulk point-size collision (2026-11-14)

- Point on object glyph: **one** filled marker, exactly on the depicted curve (the source curve itself is not another point).
- Parallel through point: move its filled marker to the **upper parallel line**.
- Fixed angle: retain Angle's ray tilt; replace the two inexact quadratic curves with concentric circular arcs about the common angle vertex, radii 4 and 6.4 (separation 2.4).
- Bulk Properties: when selected objects include a point and a fill-bearing shape, Point size must have its own **fourth grid row**, never sharing the Opacity or Line width row; keep the Point size field within the inspector.
- All other tool glyphs, model data, selected/undo/export behavior and both left/right icon mappings remain unchanged.
- Acceptance: actual Chromium marker/arc checks, selection of a Point + Polygon and bounding-box non-overlap; existing 43-tool Geometry and historical layout regressions; full Node suite.

## Round 51N — Upright construction glyphs and New object style overlap (2026-11-14)

- R401: **Circular arc** glyph must be upright rather than tilted. Draw a centered upper semicircular arc with three equal filled markers at the start, top (through-point) and end.
- R402: **Line–circle intersections** glyph must show a horizontal line through a circle, with two markers exactly at the circle's left and right intersections, not a slanted chord.
- R403: **New object style** in the right Tools/Settings panel must place Point size *below* Opacity and Line width, never overlapping their label text. This is distinct from the selected-object Properties panel addressed in R51M. Use an explicit fourth grid row, with a full-width Point size slot and aligned numeric input, including narrower widths.
- R404: Verify actual Chromium label/input rectangles, not merely CSS declaration or a mock selected-object inspector. Keep left/right SVG parity, existing geometry constructors, imports, and undo/redo unchanged.

## Round 51O — Website Tools card accuracy (2026-11-14)

- **Confirmed:** the website-root `tools.html` falsely described advanced 3D as unavailable even though the supplied editor/tutorial implements a dedicated 3D plotting workspace, implicit surfaces, domain coloring, and vector fields. The bilingual card was also missing current 2D intersection, transformation, and locus capabilities.
- **Implemented:** update the MathIllustrator card in both languages to describe current 2D/3D features and explicitly characterize numerical/3D limitations without asserting certified mathematical exactness. Preserve original launch/tutorial links and MathReader card.
- **Scope:** website-root copy only, plus new focused regression and quality documentation. Full Geometry behavior, locus accuracy, rendering speed and inspector collision research remain independent pending cuts.
- **Packaging exception:** `tools.html` is physically a website-root file, so a functional overlay must contain that root path; putting it inside `mathillustrator/` would not update the advertised tools page.

## Round 51P — Point size numeric alignment (2026-11-14)

- R405: In the right-panel New object style grid, the **Point size numeric textbox must have the same horizontal position and width as the Opacity numeric textbox** directly above it, rather than aligning to the far-right Line width textbox. Preserve the fourth row and keep labels/inputs non-overlapping at desktop and narrow drawer widths. Do not alter selected-object Properties layout or behavior.

## Round 51Q — shared 2D/3D plotting mode glyphs (2026-11-14)
- The five 3D plotting modes in the left-hand plotting selector must inherit, without redesign or duplication, the corresponding 2D SVG glyphs: Function/Surface, Parametric/Parametric surface, Implicit/Implicit surface, Vector field/Vector field, and Domain coloring/Domain coloring.
- The 3D Objects list must likewise use the same mapping for each plot type. Preserve the five authoritative 2D glyph definitions and existing geometry icons, SVG dimensions, tool behavior, and document schema.

## Round 51R — 2D/3D plotting Properties consistency (2026-11-14)
- Plot expression captions in Properties omit the terminal `=` for all five 2D/3D plot families; 2D function uses `f(x)`, 3D explicit height uses `f(x, y)` rather than `z(x, y)`.
- New 2D parametric curves exclusively use `t`, with `x(t)` and `y(t)` inputs and compact side-by-side `t min`/`t max`. Remove the visible parameter-choice control. Imported curves with legacy `u`/`v` syntax remain renderable and are converted atomically on expression edit rather than silently modified on load.
- 2D and 3D region editors have no Redraw Region button. Press Enter in any bound to validate and commit the complete draft atomically; blur alone must not commit. Invalid edits leave model bounds unchanged. Double-click a numeric bound's caption to prepare symmetric `[-r,+r]` ranges on every plot axis without committing until Enter.
- Retain undo/redo, persistence, plotting semantics and compatibility. Expand browser regression to cover ranges, invalid input, parameter labels and 3D.

## Round 51S — coordinate axes as construction objects (2026-11-14)
- Treat visible 2D x and y coordinate axes as fixed, mathematically infinite, selectable construction supports, usable by Point on Object, General Intersection and all operations accepting a straight supporting line (including perpendicular foot, reflection and line–circle intersection).
- Axis selection must work on the displayed guides, without creating duplicate drawn objects, draggable lines, extra list entries or allocating persistent numeric object IDs. Axis-linked derived objects must remain valid through drag, undo/redo, import/export and toggling Show axes.
- Maintain backward-compatible JSON v1; reference virtual axes through stable reserved `axis-x` and `axis-y` IDs and reject illegal use of axes as point references or serialized editable objects.

## Round 51T — Geometry audit requirements (2026-11-14)

User requests recorded, with implemented items distinguished from unresolved ones:
- **Implemented R51T:** suppress empty/redundant Objects-list subtitles; remove global regular polygon sides control and prompt for sides for each new regular polygon; default new focal ellipses to no fill without changing imported older ellipse styles; permit triangle excenters A/B/C via Properties with dynamic dependencies; finish polygons/closed splines by re-clicking first point instead of Enter/double click; bring the two perpendicular ticks in the fixed-length tool glyph closer together.
- **Not yet implemented / requires focused follow-up cuts:** fixed-length construction should create draggable endpoint constrained to chosen length after first-point and length entry; fixed-angle should create movable endpoint constrained to invisible angle ray; tangent-circle should show both tangent points; hyperbola should extend to the viewport as parabola does; selected construction references should stay visibly emphasized until canvas double-click or new selection; General Intersection must accept any eligible geometry curves and transformed/point sources with robust zero-dimensional semantics; retain line–circle intersections for straight/round combinations; improve polyline snapping to existing point anchors; freehand arrowhead placement must use post-smoothing geometry; more complete Geometry subtle-regression audit.
- **Compatibility:** new `ellipseFilled:false` only for newly drawn ellipses, with old ellipse records preserved; existing `polygonSides` setting stays accepted by JSON import and presets even though its visible control is removed.

## Round 51U — geometry dependencies, curve endpoints and intersections (2026-11-14)

- **Implemented:** freehand arrowheads attach to the actual final smoothed SVG path and align with its local tangent; both-end arrows share the same method.
- **Implemented:** Fixed Length now prompts immediately after picking its start point, then takes a direction click; an independent displayed endpoint is constrained at that exact distance, draggable around the start without moving unrelated existing points. The private direction guide is a hidden locked point, preserving the existing document schema.
- **Implemented:** Fixed Angle retains the existing angle arc and adds a draggable constrained point on its invisible rotated ray. New point records use optional `constraintMode: angleRay`; preexisting saved constrained points retain their original arc semantics.
- **Implemented:** tangent constructions draw the two tangent-foot markers (one for each tangent object); hyperbolas extend much farther to resemble branches of unbounded curves.
- **Implemented:** reference objects highlighted on first geometry selection and after intersection/tangent construction; a different selection or empty-canvas double click clears transient emphasis. Transparent hit target clones never inherit highlight styles.
- **Implemented:** one visible straight/circle intersection tool now handles straight–straight, straight–circle, and circle–circle, while retaining legacy circle–circle and straight–straight object types for imports and undo/redo. General Intersection supports point and transformed-point sources, uses exact straight/circle solvers, and retains sampled curves for other geometry. Overlapping source selection avoids reselecting the first source where a second exists.
- **Implemented:** locus samples preserve invalid-parameter gaps rather than visually joining across undefined positions, and bypass stale cached traces during point dragging. Existing anchor-based polyline snapping is preserved and tested.
- **Still open:** exact general intersection of arbitrary nonanalytic/singular curves (sampled fallback), topological root tracking under tangencies and branch swaps, hyperbola viewport-aware adaptive extension rather than long finite sampled branches, robust snapping to every curve/derived vertex under all zoom levels, interactive tangent-point objects instead of drawable markers, complete all-tools drag/undo/persistence matrix, and 3D performance/lighting/overlap analysis. No legacy tool glyphs other than previously authorized edits are changed.

## Round 52 — Simplified diagram routing and glyph consistency (2026-11-14)
- Diagram arrow routing exposes only **Automatic** (best-effort node/crossing and label avoidance) and **Direct** (user-controlled straight/curved arrow). No rectangular/sharp-corner arrow routing. Legacy routing values remain importable and semantically unchanged until the user edits the selector.
- `Swap label side` remains its own checkbox; the separate `Avoid collisions` checkbox is removed from the Properties UI, with automatic label avoidance enabled by choosing Automatic and disabled by choosing Direct. Existing native JSON `labelAvoid` is preserved for backward compatibility.
- Diagram node, morphism and text tools enforce grid snapping, including when the ordinary setting is off; other tools retain the saved project snap preference. Snap is visibly checked and disabled in diagram mode without rewriting persisted preferences.
- Fix the clipped outermost circle-inversion glyph point without changing other glyphs. Preserve user-selected morphism color when swapping label sides or when label placement is crowded. New morphisms use 1px stroke and closer (10px) label offset; old ones retain their explicit width/distance or the historical 17px fallback.
- Automatic routes use curved joins rather than sharp rectangular turns; collision/crossing avoidance remains bounded and best-effort (48-arrow global limit). Future improvement: validate displayed rounded strokes against obstacles and refine label arc-distance fidelity for complex routes.

## Round 53 — Startup recovery after Round 52

- **A posteriori glitch amendment (critical):** The Round 52 release modified `src/app.mjs` without updating the `index.html` module script query. Production Chrome showed empty Basic/Diagrams/Geometry panels and empty Properties; stale cached entry modules are a plausible cause. Update the entry URL on every subsequent runtime release, including when the app module is the only changed source file. Never claim production cache behavior was tested locally.
- **Process/quality:** Verify HTML module URLs against the shipped changes, run Node import/export validation and Chromium startup, and test that actual tool buttons exist after startup. Preserve local projects; never suggest clearing site storage as a refresh workaround.

### Round 54 — Deployment startup recovery (2026-11-14)
- User reports Round 53 did not restore the hosted tool palette; do not present a locally passing startup test as proof of production functionality.
- Keep all first-party ES module import URLs in a release synchronized to one cache-version token, not only `index.html` or the entry module. Preserve the complete module graph and prevent stale mixed-version imports.
- A failed module import or interrupted application initialization must surface a visible, non-destructive diagnostic rather than silently showing empty tool panels. Never delete saved local projects for startup recovery.
- Browser fixture must include up-to-date module dependencies and fail if tool initialization is missing. Hosted deployment requires separate real-site confirmation.

## Round 55 — geometry module deployment contract (2026-11-14)

- Production error: `geometry_round50.mjs` did not export `generalCrossings` while `app.mjs` and `model.mjs` required it. Original source ZIP contained an obsolete geometry module; Round 51U updated it but Round 52–54 overlay releases omitted the module.
- Requirement: all required changed source dependencies must accompany website-root overlays, and browser startup must be tested with real URL-based ES module imports, not only inline/data URL rewrites.
- Fix: ship the matching geometry module and version both import edges; preserve project data and geometry behavior.

### Round 56 — Direct morphism arrows only (2026-11-14)
- Remove Arrow routing entirely from Properties. New and existing morphisms display directly, with manual Curve / bend shaping; never use automatic node/crossing rerouting or rectangular routing.
- Keep Swap label side and user-adjustable label positioning. Preserve historical routing values in project JSON without rewriting them on load; render them using Direct.

## Round 57 — Circle inversion glyph (2026-11-14)

- Render only the inversion circle and two horizontally aligned source/image points joined directly by a segment, with **no marked center or segment to the center**. Inversion distances must satisfy CP × CP′ = R²; markers must be visibly separated and stay inside the glyph. No unrelated glyphs changed.

## Round 58 — Morphism and freehand arrow notation (2026-11-14)

- Expose two **independent** style choices on both morphisms and free curves: **Line style** (Solid, Dashed, Dotted, Double, Wavy) and **Arrowheads** (None, End, Start, Both, Double end (epimorphism), Hook, Tail, Harpoon). Combinations must not require dozens of redundant presets.
- Morphisms must explicitly support **no arrowhead**; default remains ordinary End. The epimorphism has **two arrowheads on one shaft**, while Double is a separate two-shaft line style. Preserve direct/manual curved routing; do not introduce orthogonal paths or automatic rerouting.
- Morphism tips use open, LaTeX-like arrow branches rather than freehand's filled heads. Preserve free-curve arrowhead visual styling and use the **actual smoothed SVG path** for all endpoint/tangent positions, including when a start or double-end head is selected.
- Preserve existing projects: legacy morphism `arrowStyle` and freehand `curveArrows`/`curveLine` must remain readable and render with their former intent. Store new independent selections in additional optional validated fields; reject malformed fields on unrelated objects.
- SVG/JSON must retain the selected styles, Undo/Redo must behave normally. Restricted TikZ-cd export must reject new unrepresentable styles rather than silently downgrade them. No changes to unrelated Geometry glyphs or 3D plotting.

## Round 59 — Diagram and Geometry debugging (2026-11-14)

- The double-ended morphism arrowhead should be labeled simply **Double end**, with no awkward parenthetical “(epi)”; keep the semantic rendering and compatibility unchanged.
- Continue focused, comprehensive regression investigation of diagram and geometry construction, dependency resolution, selection, drag, undo/redo, import/export and subtle numerical edge cases.
- General Intersection must recognize analytically that a point belongs to a line, ray, segment or circle, including transformed point copies, regardless of the arbitrary sampled visualization extent. Both selection orders must agree; outside-domain or nearby off-curve points must not yield false intersections.
- Preserve the Direct/manual-curved morphism interaction, all preexisting arrow styles, and compatibility with Round 58 JSON.

## Round 60 — Free-curve arrowhead simplification
- Free curves expose only None, End, Start and Both arrowheads; morphism choices remain unchanged.
- Preserve imported legacy freehand arrowhead choices without schema breakage.
- Make filled freehand arrow tips visually sharp beyond rounded stroke caps and large enough to span double-line strokes.

## Round 61 — Morphism harpoon, hook and TikZ-cd interchange
- Swap label side must also mirror a morphism's single-sided harpoon arrowhead; swapping must not alter style or color.
- Restore the exact inset semicircular TeX-style morphism hook (not a pointed quadratic approximation). Keep it tangent to a shortened shaft and never modify freehand arrowhead appearance.
- Provide TikZ-cd export of morphism constructions with supported styles: arrowless, ordinary, reversed, both-ended, two heads, hook, tail, harpoon, and solid/dashed/dotted/wavy strokes, plus a double shaft with ordinary arrowhead. Preserve side-swapped labels.
- Round-trip supported styles through the TikZ-cd interchange parser. Reject combinations whose semantics cannot be represented faithfully rather than silently discarding a decoration. Do not claim arbitrary diagrams are representable as grid-based tikz-cd: mixed Geometry content, non-grid nodes, nonzero bends and complex labels remain explicitly gated.

## Round 62 — Dedicated 2D/3D plotting cleanup and regression (2026-11-14)

- Remove misleading executable Geometry-construction command tutorials from the bilingual quick guide, the historical extended-guide command section, and the README. Preserve existing legacy parser and JSON handling in code for backward compatibility; the documented UI workflow is Geometry/Diagram tools for constructions and the expression selector for plotting.
- Correct stale plotting instructions: new 2D parametric curves use `t` only (legacy u/v files remain readable); all 2D/3D drawing-region bounds commit atomically via Enter without a Redraw button; 3D bounds support pi/e arithmetic. Polygon/closed-spline completion and direct morphism routes must match current editor, not archived UI.
- Fix sampled 3D explicit/parametric/domain surfaces dropping a whole mesh cell when only one of its four corner samples is undefined: retain a finite three-corner triangle after edge, branch-cut and bounds checks; never bridge missing two-corner cells, and never produce nonfinite faces. Preserve existing complete-quad triangulation, clipping, colors, work budgets, cache, and cancellable rendering.
- Double-click of a 3D drawing-region bound must accept the same strict finite mathematical expressions as the Enter commit (e.g. `2pi`), fill all x/y/z ranges symmetrically as *drafts*, and preserve atomic undo/redo. 2D retains finite numeric bounds.
- Continue plotting audit: deep topological fidelity of singular curves and 3D implicit sheets; GPU depth buffering and exact occlusion/transparency; performance in multiple huge/high-detail translucent surfaces remain limitations, not solved by this cut.

## Round 63 — Hook scale and headless decorative strokes (2026-11-14)
- Shrink the LaTeX-style morphism semicircular hook (maximum arc radius 5 screen px, previously 8), maintaining the smooth semicircle shape and Swap label side behavior.
- For **both free curves and morphisms**, Double and Wavy stroke patterns deliberately suppress arrowheads. Arrowheads property shows **None** and is disabled for these two patterns, and immediately becomes editable again for Solid, Dashed or Dotted. No conventional single-shaft arrowhead should be drawn on a Double/Wavy stroke.
- Preserve the stored arrowhead mode for existing documents and while toggling line style: switching back to a compatible line restores prior arrowheads without changing JSON or history unexpectedly.
- Preserve export fidelity: SVG reflects headless rendering; semantic TikZ-cd wavy export uses `no head`; unsupported arrowless double-shaft TikZ-cd combinations must fail explicitly, never silently substitute a misleading arrow.
- Keep all other morphism and free-curve glyphs unchanged; no Git commits; website-root ZIP overlay of changed/new files only.

### Round 64 — Locus/trace point picking and guidance (2026-11-14)
- User reported that Locus / Trace displays “Choose an existing point” after clicking a point. Prioritize reliable picking of visible, resolved point-like constructions over nonpoint SVG overlays; never silently create or select an unrelated point.
- Locus uses **target (dependent point) first; point constrained to existing object second**. A free point cannot drive the locus. Include a genuine dependent-point example (fixed A, circular driver P, midpoint M) in usage guidance.
- Retain point picking index for performance, with a bounded screen-distance fallback only when a regular hit fails; skip hidden/transparent/invalid points. Avoid repeated linear driver lookup in numeric sampling. Preserve backward-compatible document data and existing tool glyphs.
- Add real Chromium regression for point selection, constrained driver, dependent construction and rendered locus; do not count fixture-only or static assertions as equivalent to hosted-site tests.

### Round 65 — Semantic point recognition for transformed constructions (2026-11-14)
- Every geometrically valid point must be treated as a point silently, regardless of construction origin (ordinary, derived, or a transformed image). Do not require conversion or a special selection mode for transformed copies such as a dilation image Q of constrained P.
- Locus / Trace must accept transformed dependent Q as target, and constrained P as the driver. The example Q = O + 2(P-O) for P on a circle centered at O must produce a circle of twice the radius.
- A transformed curve is not a point; invalid, singular or cyclic transformed references must be rejected rather than guessed. Preserve existing serialization and glyphs.

### Round 66 — Semantic geometry roles (type-hierarchy audit)
- Objects must be accepted by their mathematical **role** (point, straight line, circle, curve), not the construction tool name. A transformed point—including nested transforms—must be usable wherever a point input is mathematically defined; UI selection alone is insufficient.
- Point dependencies must resolve through transformations in the core model, remain valid after JSON save/load, and reject singular/undefined results rather than silently substituting coordinates. Keep transformed curves distinct from points.
- Follow-up audit: extend the same semantic role discipline to transformed lines/circles and intersections, point labels/pointSize on transformed points, analytic versus sampled curve behavior, object drag/persistence, and graphing/3D representation boundaries. Do not alter existing glyphs or arrowhead rules.

### Round 67 — Contextual diagram snapping and notification (2026-11-14)
- Choosing **Diagram Node** or **Morphism** activates grid snapping automatically as a temporary editor state; selecting an existing node/morphism while using **Move** does likewise.
- Once that diagram editing focus ends (switching tools or deselecting), restore the user’s saved snap setting, not a hardcoded false value. Avoid altering project JSON, undo history, or exports.
- Show a short toast on activation and restoration, not repeatedly during re-render. Display the forced state in Settings and prevent changing it while the diagram context requires it.
- Keep existing text-tool snapping behavior. No glyph/arrow/style changes.

### Round 68 — Cross-tool Geometry & Diagram semantic-role regression (2026-11-14)
- Audit Geometry and Diagrams as **mathematical object roles**, not a catalogue of tool names: primitive/derived/transformed points must remain points; affine images of straight lines must remain true straight supports; similarity images of circles must remain exact circles. A transformation image must be acceptable to any compatible downstream construction (including point-on-object, parallel/perpendicular constructions, tangent, intersections, and nested transformations). Preserve legacy JSON object types and serialization.
- Do not mistake an **inversion** image of a line/circle for the same analytic kind: inversion can change the object's role or produce a puncture. Never turn a collapsed dilation into a valid line/circle or fabricate a finite point when undefined.
- A transformed point must have the same point label, marker size, appearance, hit-testing, and Properties controls as a point built directly. Point-only bulk styling must include genuine transformed points without treating transformed curves as points.
- Affine-transformed circles must draw a precise circle; straight lines, rays, segments, and vectors must preserve their mathematical domains and visual extent after transformation. Infinite transformed lines should be clipped against the current viewport rather than shortened by an arbitrary sampling range. Preserve vector arrowheads.
- Disambiguate overlap by honoring the clicked **visible source object** for source-first geometry tools (e.g., dilation applied to a circle), without changing point-first tools. Overlapping points must not silently steal a click intended for a circle/line stroke.
- Preserve Diagram Node/Morphism auto-snap focus, saved-setting restoration, existing glyphs, direct-only routes, smaller semicircular hook, Double/Wavy arrowhead suppression, and explicit TikZ-cd representability limits. No opportunistic restyling.
- Repeat full Node tests plus actual Chromium construction/render/Properties/selection/Diagram compatibility. Keep narrow historical tests separate when they assert obsolete glyph dimensions; document blocked hosted tests and sampling limitations truthfully. Deliver only a website-root ZIP overlay; do not commit to Git.

**Open follow-up audit inventory:** mathematically exact inversion classification (line ↔ circle and singularities), arbitrary-curve intersections and branch identity on perturbation, support of transformed noncircular conics, dense-marker hit-ranking, drag/dependency rollback under near-degenerate geometry, SVG/TikZ-cd export of unsupported mixed scenes, diagram label overlaps, and scalability of large nested dependency graphs. These require separate focused proofs and regressions, not a blanket assertion that every tool is certified.

### Round 69 — Additional 2D sweep (2026-11-14)

- Audit **areas beyond Round 68**: explicit/parametric/implicit plotting, vector fields, complex domain coloring, numeric parser and work limits; diagram/freehand stroke interaction; affine/derived-object hit-testing; 2D measurements and polygon validity; save/load, property edits, and SVG export. Tests must distinguish inspected behavior from mathematically certified behavior.
- **Confirmed implicit-pole defect:** signs of `1/x` and `1/(x-0.14)` change across a pole without any zero. Do not draw an invented zero contour. Verify candidate marching-square edge crossings with bounded evaluations and a shrinking bracket, reject nonfinite/singular cases, and preserve genuine `x=0`, `x^2+y^2=1`, `xy=0`, and `1/x=2` curves. Keep the plotting evaluation budget hard, never return a partial curve as a successful complete result, and ensure finite SVG coordinates.
- **Confirmed hit-target defect:** render/export condition precedence allowed transformed straight lines to create transparent editor pick paths even in SVG export or with zero opacity. Group the visibility/export guard over every eligible type, including affine images. Invisible objects must be unpickable. Editor pick paths must not be exported.
- **Confirmed stale-cache key:** parametric curve path cache must include `parameter`, not only its two expressions and t-range; saved legacy `u=v` curves and user-selected `t` curves must never share the wrong path under the same camera.
- Update obsolete browser expectations for Double/Wavy freehand lines: these strokes **never have arrowheads**, preserving the stored arrow mode for later compatible patterns. Do not change any glyphs.
- Bust browser ESM cache for this website-root overlay, without changing the project's v1 JSON schema or previous object IDs. Preserve Round 67 diagram snap, Round 68 geometry roles, and Round 63 arrow and hook conventions.
- Update bilingual 2D plot tutorial: explain numerical pole rejection versus real zero contours; acknowledge the remaining even-multiplicity/tangent-zero limitation. Correct the documented locus count to 129 positions (0 through 128), without changing sampling.
- **Outstanding targeted audits:** even-multiplicity implicit zero curves such as `x^2=0`, sub-grid loops and isolated roots, analytic/certified topology, sampled arbitrary-curve tangent intersections, large pathological polygon area cost, and multi-object high-density 2D performance. These must not be represented as solved by edge refinement.

### Round 70 — Comprehensive 3D debugging sweep (2026-11-14)

- Investigate the **entire active 3D stack**, not only visible surfaces: safe expression parsing and imported scenes; scalar-function, parametric, implicit, complex-domain and vector-field geometry; region clipping; normals and fixed-direction lighting; orbit and camera preview; vector arrows, field colors and opacity; mesh memory/evaluation budgets, invalidation, project save/restore/undo, object visibility/lock/trash, and SVG/raster transparency.
- **Confirmed implicit-pole bug:** a genuine `F(x,y,z)=0` surface must not be synthesized merely from a sign change at a discontinuity. The pre-fix `1/x=0` generated 5,832 false faces at detail 23 and 16,200 at detail 45. Use a bounded, cached, shared-edge root verification; reject singular or uncontracting brackets without breaking genuine planes/spheres or creating dangling partial tetrahedra. Treat the result as a *numerical safeguard*, not a complete topology proof.
- **Preserve increasing 3D detail and performance:** extra edge probes must count toward the existing global work limit. Estimate their surface-area-dependent cost using a low-resolution implicit pilot before high-detail sampling, and scale down *proportionally* rather than in a coarse step that makes detail 96 render worse than detail 80. Preserve fair sampling among three visible surfaces, complete-frame atomic rendering, camera/lighting invariance, cancellation, and bounded reusable world meshes.
- **3D transparent export must work:** the persistent screen background stays visible regardless of exported alpha; `Transparent background` must omit the SVG backdrop in 3D SVG/PNG/WebP export, just as in 2D. Opaque exports must still contain their chosen background. JPEG remains disabled with alpha enabled. Export must use the same scene geometry as the screen and never serialize editor-only affordances.
- **No side effects on invalid 3D plot creation:** failed expression, mode or bounds validation must not consume a persistent plot ID, hide an existing plot, or append a partially validated object. Preserve legacy plot fields, JSON version, scene ordering, history and visibility semantics.
- **Audit remainder, not claimed fixed:** SVG painter-order approximates self-occlusion and translucent interpenetrating surfaces; there is no GPU depth buffer or per-fragment optical compositing. Even-multiplicity implicit roots, coincident sheets, poles at exactly sampled vertices and high-frequency/sub-grid components are not mathematically certified. Browser tests are Chromium-inlined, not production-origin, and old archived UI assertions may not match the latest compact controls.
- Retain all existing 2D Geometry/Diagram semantics, current 3D panel layout and glyphs, direct-only morphism policy and arrowhead constraints. Supply a website-root changed-files-only ZIP, update both cumulative docs, run all Node tests plus real Chromium regression, and make no Git commit.

### Round 71 — Second 2D sweep: selection, Fit, persistence, and large-scene responsiveness (2026-11-14)
- Audit a **different cross-section** of the 2D editor than the recent implicit-pole/rendering cuts: semantic point picking, snapping, viewport Fit, interaction state, undo/redo, project round trips, exported figures, and dense-scene index cost. Retain mathematical type-hierarchy behavior and compatibility with all existing Round 63–70 projects.
- A computed/transformed *point* must appear in the same indexed hit-testing and object-snapping infrastructure as an ordinary point, not merely in the rendered SVG or special-case construction-tool fallback. Discard singular/undefined, hidden, fully transparent, and ownership-hidden point candidates.
- **Fit** must frame actual resolved geometry, not the coordinates of its construction references: this includes transformed points, derived point types, transformed circles with their full exact radius, and the finite endpoints of transformed segments. Respect visibility; no JSON geometry edits on Fit.
- Spatial-index buckets should exclude remote off-canvas anchors that can neither be clicked nor snapped, but retain near-edge markers using the actual marker radius and 12px snap tolerance. Keep lookup bounded for dense saved scenes.
- Keep controls, glyphs, morphisms, free-curve arrows, Diagram grid-snap override, and current plot types unchanged in this cut. Verify actual Chromium startup, selection, Fit, property edits, undo/redo, SVG/JSON, plus a representative cross-section of 2D, Diagram and 3D tests. Update the cumulative current test report with red/green evidence and explicit unverified paths.
- Future section-by-section work should independently assess correctness, rendering, performance, keyboard/touch and import/export/persistence, with a red test before each fix and a browser check for each UI change; no opportunistic large rewrite.

### Round 72 — Section-by-section bug discovery, not repair (2026-11-14)

- Use the user-provided latest authoritative Round 71 ZIP. Starting in Round 72, debug 2D then subsequent application sections systematically for mathematical correctness, stability, performance, responsiveness, compatibility, input modalities, persistence, import/export, and UX. Look explicitly for subtle, second-order, boundary, dynamic, and cross-feature issues. Retain existing glyphs and the complete cumulative requirements.
- **Special Round 72 instruction:** **locate as many defects as possible first; make no fixes of any kind.** Document reproducible problems, distinguish confirmed failures from speculative audit targets, and preserve explicit failing correctness tests separate from the ordinary green regressions. Deliver documentation and audit tests only as a website-root changed/new-files-only ZIP. No Git commits.
- Round 72 begins with **2D Points & measurements / Lines & constructions**. The detailed 12-item open-bug register, evidence, severity and known missing certification are in `docs/quality/ROUND72_POINTS_LINES_BUG_AUDIT.md`. As subsequent rounds address issues, change status only after independently observed red→green regression and real Chromium verification; keep the active cumulative quality report updated.

### Round 73 — 2D Points & Lines: focused analytic intersection repair (2026-11-14)

- Move from discovery-only Round 72 to small red-to-green fixes, beginning with demonstrably wrong **general intersection/incidence** results (R72-04, R72-06, R72-07). The mathematical solver must reject nonincident points and disjoint circles/lines at small radius and near tangency, without widening an absolute squared-coordinate epsilon into fictitious roots.
- Preserve legitimate tangencies and two distinct roots just inside tangency; preserve finite line segment/ray domains, exact affine roles, visible point semantics, and the unchanged JSON v1 schema, UI glyphs, Diagram and plotting behaviors.
- Avoid making formerly valid saved projects unloadable after tightening numerical tests: keep old `generalIntersection` objects in JSON if the former algorithm invented their root; show no marker while geometrically undefined. Reject new invalid intersections before creation. Maintain undo/edit/save/restore correctness.
- Require active Node red→green regression and real Chromium UI import/creation/export smoke. Do not declare unrelated R72 issues fixed. **Next focus:** stable general-intersection branch tracking (R72-08), Fit clipping (R72-01/R72-12), and deep transformation resolver overflow (R72-11), each in a separate limited cut with source and browser regressions.

### Round 74 — Resolve remaining Round 72 defects (2026-11-14)

- Repair **all nine outstanding Round 72 issues** (R72-01/02/03/05/08/09/10/11/12) with independent green correctness tests, full Node gates and real Chromium. Maintain the prior Round 73 incidence repairs. Fit must permit framing distant finite points below the former 5px/unit navigation floor, but must distinguish genuinely oversized screen-space labels from wide world geometry.
- Ray and infinite-line constrained points must move to arbitrary representable finite distances without 15/30-world-unit cutoff; keep legacy `parameter`-only v1 points at their old locations, and add an optional validated *signed distance* only for new/unbounded point constraints. Undo, save, import and drag must work. Do not reinterpret fixed-length and ordinary finite segment parameters.
- Use relative conditioning for noncollinear tiny triangles and consistent near-parallel straight-line solvers; keep signed stable branches for **analytic** circle–circle and line–circle intersections. Preserve the historical root order for arbitrary **sampled** curves to avoid silently moving existing imported intersection points.
- Return more than 32 genuine roots; reject excessive counts explicitly rather than silently truncating. A 4,000-deep point-transform chain must resolve iteratively without stack overflow; transformed exact segments must show live length. Keep UI glyphs and JSON v1 project format unchanged.
- Deliver only changed/new website-root-relative files, update user tutorial, cumulative requirements and current quality report. No Git commits.

### Round 75 — Second-pass discovery without fixes (2026-11-14)

- After repairing the nine outstanding defects, search for **new** subtle and second-order failures in Points & Lines, including tiny-scale incidence/tangent tests, transformed-shape Fit, fixed-angle ray constraints, cubic-curve intersections and nonpoint dependency stacks. Do **not** fix any newly discovered defect during this discovery phase.
- Place proven failures and minimal reproducible *expected-RED* tests in `docs/quality/ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md` and `tests/round75_followup.pending.mjs`. Keep speculative targets clearly separate from reproduced failures and exclude the expected-RED suite from ordinary release acceptance. Continue section-by-section repairs in later focused rounds.

### Round 75 — Focused 2D Points & Lines repairs (2026-11-14)

The approved section-by-section repair proceeds in small validated cuts, without changing glyphs or the v1 JSON format. **Completed this round:** R75-01 (distinct nearby points must not produce false crossings), R75-06 (Fit transformed curve extents, even through nested affine images), and R75-10 (avoid recursive stack overflow for deep transformed nonpoint curves). Preserve unresolved legacy intersections during JSON reimport. Keep seven follow-up issues open: R75-02/03 near-contact and on-circle tangents, R75-04 microscopic polygon area, R75-05 small segment crossing, R75-07 unbounded Fixed-angle ray constraint, R75-08 closely spaced Bézier crossing topology, R75-09 sampled circle/polyline precision. Every repair must have independent green Node cases and real Chromium startup/behavior checks. Do not weaken historic failure oracles or alter any existing glyph.

## Round 76 — close all seven remaining confirmed Round 75 defects (2026-11-14)

- All ten R75-01–10 minimal reproducible correctness oracles must now pass without weakening assertions. Close R75-02/03: two near-external tangents and a single exact tangent at an on-circle source; the actual UI must create the correct number of lines, and historical signed branches must not make project import fail.
- Close R75-04/05: tiny nondegenerate polygon areas and small perpendicular piecewise-linear intersections must survive scale-independent absolute precision cutoffs. Continue rejecting degenerate/self-crossing polygon areas and parallel lines.
- Close R75-07: a constrained point on a Fixed-angle ray must drag arbitrary finite distances. New points store an optional nonnegative world-space `distance`; legacy v1 parameter-only Fixed-angle points keep their former 30-unit interpolation. Preserve undo, Fit, JSON save/import and all glyphs.
- Close R75-08: crossings between a true four-control-point cubic Bézier and a straight supporting line should not depend on 160 drawing samples. Use finite analytic polynomial root isolation, with distinct close branches and supported single tangencies. Historical sampled-spline root ordering is unchanged.
- Close R75-09: intersections between an exact circle and finite piecewise straight objects (polylines, polygons, rectangles, regular polygons, parallelograms) must lie on the analytic circle instead of a sampled chord approximation. Do not falsely claim exactness for arbitrary splines or inverted curves.
- Deliver one website-root-only changed/new-file ZIP, full Node and actual Chromium regressions, updated original issue disposition and quality documentation, with no Git commit; provide a concise next-chat prompt.

## Round 77 — Circles & Conics discovery-only continuation

- Preserve Round 76 as the authoritative baseline; audit the next 2D section, **Circles & Conics**, for exactness, stability, interactions, performance and second-order failure modes before making fixes.
- Record confirmed defects with independent RED numerical tests and full reproduction inputs; do not fix in the discovery-only round. Eight defects R77-01–06/08–09 confirmed; one passing control R77-07.
- Fix these systematically in later small focused rounds, retaining stored project v1 compatibility, current glyphs, cumulative requirements, import/export and real Chromium regression gates.
- Deliver only new/changed files in a site-root overlay ZIP and never create Git commits.

### Round 78 — Circles & Conics numerical integrity
- Keep genuine, very close intersection branches distinct; no scale-inappropriate tolerance may turn a secant into a tangent.
- Return a single unique point for tangent circle pairs; preserve resolution of old saved plus-branch intersection objects at a tangent and avoid document schema changes.
- Preserve oriented branch identity for two-root crossings, including very close center configurations; avoid introducing phantom roots for disjoint circles.
- Continue Circles & Conics in focused repair rounds: R77-05/06/09 next for circle scale and collinearity consistency; R77-08 for valid hyperbola construction. Keep failure evidence/tests and update cumulative quality documentation each cut.

### Round 79 — small-circle mathematics and arc consistency
- Accept positive finite circle radii below 1e-9 world units at construction, resolving, transformed-circle propagation and analytic intersection; never accept true radius zero.
- For three-point circle and circular-arc primitives, use one translated, scale-independent near-collinearity test and reject nearly collinear triples consistently, while retaining tiny well-conditioned triangles.
- Preserve existing glyphs, v1 JSON layout, and previously repaired Circle Intersections from Round 78; regression-test small geometric scales, JSON roundtrip, and dependent edits.
- Round 79 closes R77-05/06/09. Continue Round 80 with the still-open R77-08 degenerate hyperbola check. No Git commits; deliver a website-root ZIP overlay of changed/new files.

### Round 80 — Circles & Conics / hyperbola construction
- Validate newly made hyperbolas against the actual sampled shape: do not create invisible curves from coincident foci, an anchor on the focal line, or an anchor on the perpendicular bisector.
- Apply creation validation **after** point snapping/reference resolution, rather than relying on raw pointer samples.
- Keep preexisting v1 saved projects importable when a hyperbola becomes degenerate after anchor edits; do not rewrite old projects, change glyphs, or add document fields.
- Round 80 resolves the final outstanding Round 77 confirmed defect R77-08; all eight are closed. Continue discovery of second-order Circles & Conics issues in a separate audit before expanding repairs.

### Round 81 — cross-section audit handoff (discovery only)

User requested one larger comprehensive sweep of previously unaudited sections, priority-ranked and reproducible, without PowerShell commands or unrelated fixes. On the Round 80 baseline, 16 new confirmed, reproducible defects were isolated in `tests/round81_cross_section_audit.pending.mjs`; see `docs/quality/ROUND81_CROSS_SECTION_AUDIT.md` for complete ranked evidence. No glyph, runtime, JSON, tutorial or application UI behavior changed in this audit. Subsequent rounds should fix one coherent section at a time, keeping tests and cumulative requirements current and using changed-files-only website-root overlays.

### Round 82 — broad repair and subsequent discovery

User requested repairing all Round 81 defects, then discovering more bugs, with concise English responses and no PowerShell command blocks. Repair the 16 corrected assertions in one larger release and keep their tests permanent. Original R81-04 used a degenerate on-axis hyperbola point; corrected to an off-axis nondegenerate input. New R83-01/02/03 analytic general-intersection bugs were reproduced and deliberately left pending for a focused next round. Preserve glyphs, JSON v1 compatibility, cumulative documentation and website-root overlay delivery; no Git commits.

### Round 83 — fix open defects, then discover more

User requests all currently open R83 intersection bugs fixed before further discovery, concise responses, no PowerShell. R83-01/02/03 repaired and permanently regression-tested, with mathematically strict world-coordinate incidences separated from UI tolerance. R84-01/02/03 newly reproduced endpoint leak defects remain pending for next repair. Preserve all prior graphics, import/export and glyph requirements. No Git commits; website-root changed-files-only ZIP overlays.

### Round 84 — intersection endpoint repairs and further discovery
- Fix R84-01/02/03 finite-support numerical boundary leaks consistently in polyline, circle-vs-segment, analytic line intersections, Bezier-vs-line and sampled curve-vs-line paths. Maintain true endpoint inclusion, signed circle branches, and v1 JSON compatibility.
- Keep the UI hit-test radius separate from geometric intersection tolerance. Preserve all existing tool glyphs and unrelated features.
- Follow up with additional source-based cross-section debugging, record reproducible issues as intentionally red tests, and leave those new defects for the next focused round. Current R85-01/02/03 are detailed in `docs/quality/ROUND85_FOLLOWUP_AUDIT.md`.
- Deliver changed-files-only website-root overlays, no Git commit, concise English, and no PowerShell commands.

### Round 85 — cumulative bug register (ongoing requirement)
- Maintain one separate, **constantly updated** `docs/quality/BUG_REGISTER_AND_DEBUG_ROUTE.md` as the authoritative bug-status and future-debugging route register across all rounds. Preserve original detailed audit reports as evidence. Update the master after every bug discovery, fix, or reprioritization. Never erase the provenance of corrected tests.
- Close R85-01/02/03 with permanent numerical regressions; track R86-01/02/03 as newly open degenerate geometry cases. Preserve glyphs, JSON v1 compatibility and one-section-at-a-time repair discipline.

## Round 86 — systematic verification requirements (2026-11-15)

User requested replacing open-ended iterative bug-hunting with a **systematic verification framework**. Verification must proceed from numerical kernel through shared geometric primitives, mathematical constructions, dependency graph and real application integration. Require deterministic property-based and metamorphic tests, explicit seed/scale/failure reproduction, independent oracles where feasible, a machine-readable coverage inventory, ranked root-cause repairs, completion criteria and an honest list of unverified scope. Maintain one cumulative bug register and continue updating test/requirements documents; preserve glyphs, v1 compatibility and changed-files-only website-root ZIP releases. Round 86 establishes the framework and catalog without changing application code. Do not confuse a passing property sample with global correctness.

### Round 87 verification framework continuation
- Continue bottom-up, invariant-driven verification; do not revert to arbitrary fixed counts of newly found bugs.
- Mathematical construction validity must be scale-aware and identical between model creation and geometry path resolution; protect microscopic shapes and forbid degenerate closed paths.
- Keep persistent bug register, coverage catalog, verification plan and quality report current each round.

## Round 88 — verification-first continuation

Continue rapid, focused rounds and machine-readable property coverage; no PowerShell commands in delivery. Round 88 adds analytic intersection symmetry and incidence property families, preserving all existing glyphs and compatibility. Future work prioritizes bounded-domain/tangency oracles and moving branch identities, without misrepresenting sampled properties as mathematical proofs.

## Round 89 framework continuation
- Continue fast, focused framework rounds, keep one cumulative bug register, avoid PowerShell instructions, preserve website-root changed-file-only ZIP overlays and no Git commits.
- Require seeded multiscale boundary and tangency testing, dynamic saved intersection branch identity, and explicit inventory coverage rather than endlessly creating isolated defect lists.

### Round 90 framework continuity

Continue bounded, deterministic verification of dependencies, including anchor recomputation, cascading deletion and cyclic graphs. Preserve existing project compatibility and glyphs; do not broaden the verified scope beyond tested dependency families.

### Round 91 verification continuation

Preserve rapid, framework-driven cuts and honest coverage labels. Verify JSON project round-trip and actual Chromium import/undo/redo/export; maintain the cumulative bug register and distinguish a narrow browser smoke test from full state-machine property coverage. Keep changed-files-only website-root ZIP overlays, no commits, and concise delivery without PowerShell instructions.

## Round 92 verification request

Continue rapid, focused incremental invariant-driven verification; cover undo/redo with real Chromium state-machine tests. Keep cumulative bug register, coverage and quality documentation updated; retain unchanged glyphs and backwards compatibility.

## Round 93 verification checkpoint

Continue invariant-driven coverage with real Chromium input checks. Keep undo/redo and selection semantics stable; canceled drags must not mutate documents, locked points must not move, and empty-canvas double-click deselects. Extend verification to pointercancel and touch in later focused rounds.

### Round 94 verification policy
- Continue fast, focused release rounds and concise English reports with no PowerShell instructions.
- Preserve the cumulative bug register and the invariant coverage distinction: browser smoke is not automatically a seeded property family.
- Verify pointer cancellation, lost capture, additive selection and eventually touch and marquee interactions without changing glyphs or unrelated application behavior.

### Round 95 verification milestone
Continue finite verification framework. Check touch gesture event ordering, marquee selection, and subtle UI state invariants with real Chromium tests; keep platform-specific touch hardware explicitly unverified until device testing. Preserve existing glyphs, schemas and site compatibility.

### Round 96 verification milestone
Maintain fast, focused verification-framework rounds. Check conic mathematical invariants independently across world scales and avoid fixed absolute sampling spans for microscopic valid geometry. Preserve historical/legacy behavior at normal scales, cumulative bug records, glyphs, schema compatibility, and real Chromium checks.

### Round 97 verification continuity
Continue incremental, fast, invariant-driven verification with honest covered/unverified distinctions, a persistent bug register, and Node plus actual Chromium regressions. Spline/Bézier property families added (21/28 operations); keep glyphs, schema, and existing behavior stable.

### Round 98 verification continuity

Maintain deterministic finite-value rejection and scale-aware domain/tolerance regression checks. Progress: 23/28 core verification operations; unverified areas remain point incidence, 2D/3D plotting, seeded browser interactions, and performance. Preserve application behavior and release speed without implying that sampled tests prove correctness.

### Round 99 verification continuity

Point incidence is property-verified (24/28 core operations, 33,600 sampled cases). Continue fast, focused rounds: 2D plotting, 3D plotting, browser interaction, then performance. Treat sampled verification as evidence rather than proof; preserve glyphs, persistence compatibility, and cumulative bug records.

### Round 100 verification continuity

Maintain cumulative verification toward 28/28. The 2D plotting operation has a scoped 1,200-case property family; do not conflate this with full renderer/contour/pole correctness. Next focused verification: 3D plotting, seeded browser interactions, and performance. Preserve no-glyph-change, overlay-only delivery, and concise replies.

### Round 101 verification continuity

Progress from Round 100 to **26/28** catalogue operations with 3D mathematical properties, retaining explicitly scoped coverage and preserving glyphs and data formats. Next target browser interaction and performance, with reproducible seeded input sequences and measurable budgets.

## Round 102 update

Round 102: Preserve deterministic Chromium interaction evidence as a separate framework class from Node property testing; keep real-device touch explicitly unverified.

- Round 103: maintain a measurable performance verification gate (Node 3D projections, real Chromium import and SVG render), document environment-specific budgets and limitations; prioritize reliable completion criteria over endless ad hoc bug hunting.

## Round 104 — verification quality

Maintain the already completed 28-operation initial coverage catalog, and independently harden reliability with measured cache churn, bounded memory and DOM growth, deterministic repeated rendering, and Chromium checks. Never equate sampled performance or a passing memory check with the absence of leaks. Do not alter glyphs or unrelated runtime behavior for a framework-only round.

### Round 106 — continued verification

Keep verification rounds concise and fast. Exercise actual 3D Chromium scene edits, camera orbit, rendering cancellation and mode switches with bounded memory/DOM checks. Retain numerical-property and historical-browser coverage, distinguish isolated browser stress from live/GPU/device guarantees, and record open risks without inventing defect IDs. Continue website-root changed-files-only ZIP overlays, with no PowerShell commands and no Git commits.

### Round 107 reliability follow-through

Keep exported 3D SVG/PNG images and JSON project snapshots consistent with current scene edits and viewport, avoid stale exports and unintended model edits, and preserve the existing export format and glyphs. Retain fast focused Chromium and Node regression gates, and distinguish verified file validity from unverified visual pixel fidelity.

## Round 111 reliability closure

The user requested completing all remaining release steps in one pass, without PowerShell instructions. The initial verification campaign is finished locally: export cancellation, confirmed-defect triage, regression and compatibility checks. The deployed website cannot be authenticated from this environment and is explicitly left for one live-site sign-off (see `docs/quality/RELEASE_EXIT_GATE.md`). Thereafter favor maintenance for reproduced failures and user-requested features rather than indefinite blanket audits.

## Round 112 verification requirement

The verification engine must provide one fail-closed release command, execute rather than merely locate browser/performance checks, distinguish the initial catalog from complete application coverage, use reproducible adversarial mathematical seeds, document realistic configurable performance budgets, and preserve cumulative bug/test records.

## Round 113 — optional GPU acceleration for dense 3D

Accelerate dense 3D screen rendering using WebGL2 where available, without changing expression evaluation, mesh topology, camera, lighting, export semantics, saved projects, glyphs, or object model. Retain an explicitly labeled CPU/SVG fallback on unsupported hardware. Verify GPU batching, fallback, export equivalence and scene lifecycle at the end; do not claim physical GPU FPS benefits without real hardware measurements.

## Round 114 — cached 3D sampling budget and responsiveness

Continue GPU-era 3D acceleration incrementally without changing mathematics or silently assuming a hardware GPU exists. Cached world-space meshes (including the implicit pilot) must count as **zero new mathematical evaluations** during camera orbit, redraw and style changes. Check the existing cache before downshifting resolution under the per-frame work budget; edits to one expression must not force resampling of other unchanged plots. Preserve original mesh clipping, exports, fallback behavior, cancellation and stored scene format. Test fresh, repeated, camera-only, single-plot edits and cancellation.

### Round 115 — Implicit surface bottleneck and GPU sampling feasibility (2026-11-14)
- Preserve exact legacy mathematical semantics and numerical safety checks when accelerating implicit surfaces, especially poles, zero values, nonfinite samples, clipping, face winding, and cancellation.
- CPU optimization: reject strictly same-sign lattice cubes before allocating world-space vertices or iterating their tetrahedra. GPU mesh rasterization from Round 113 is unchanged.
- GPU *mathematical* sampling is not enabled: a safe expression compiler, float-render-target detection, numerical equivalence gate, and CPU fallback are prerequisites. Never represent GPU rasterization as GPU evaluation or claim hardware speedups without a genuine GPU benchmark.

### Round 116 — implicit 3D sampling hot path
- Optimize 3D implicit surface sampling while preserving mathematical semantics and the existing WebGL2 presentation/CPU fallback architecture.
- Avoid per-cell allocations when all eight sampled cube corners are strictly on one side of the zero level; retain the full boundary/pole/tetrahedron path for zero and nonfinite samples.
- Preserve existing triangulation and cancellation, validate with exact-mesh regression fixtures and real Chromium checks. Actual GPU-side mathematical evaluation remains deferred until numerical equivalence and WebGL2 hardware execution can be verified.

### Round 117 — 3D GPU failure recovery
- Keep mathematical sampling on the authoritative CPU path until a numerical-equivalence-verified GPU expression compiler and real WebGL2 hardware execution are available.
- The WebGL2 raster path must fail closed if context acquisition is blocked or throws. An active canvas context-loss event must rerender via CPU SVG and suppress future GPU attempts for this page session to avoid an infinite retry loop.
- Releasing a superseded GPU context during ordinary camera movement must *not* be treated as a device failure. Exports and prior project formats remain unchanged.

### Round 118 GPU sampling roadmap

Restricted expression-to-GLSL compilation added as non-production groundwork. Keep CPU sampling authoritative; do not activate GPU numerical sampling until real WebGL2 shader execution, float32 discrepancy gates near zero-crossings/poles, and actual GPU measurements pass. Preserve SVG export and fail-closed fallback.

### Round 119 GPU numerical verification (2026-11-14)
- Pursue GPU-side mathematical evaluation only with explicit shader execution, CPU/GPU numerical comparison, hardware compatibility and transparent failure reporting. Round 119 adds an isolated WebGL2 numerical readback diagnostic; production 3D meshes stay on CPU until hardware validation proves safe.

### Round 120 GPU numerical verification hardening (2026-11-14)
- Batch scope: GPU probe fail-closed tolerance validation, malformed/readback-input validation, untouched framebuffer sentinel, and precision-boundary regression cases. This diagnostic is not wired into production 3D sampling.
- Real WebGL2 numerical execution and GPU speedups remain unverified until tested on a WebGL2-capable physical/browser environment. A simulator or CPU reference never counts as GPU parity.

### Round 121: Batched GPU numerical safety (2026-11-15)
- Require sign agreement for nonzero implicit-field CPU/GPU values, even when absolute tolerance would otherwise accept reversed signs; preserve zero-boundary handling.
- Require full fragment highp float32 precision before accepting GPU readbacks; do not silently treat unavailable GPU qualification as passing.
- Preserve precise framebuffer sentinel alpha and clear GPU color masking for diagnostic readback.
- Keep GPU mathematical sampling diagnostic-only pending actual supported WebGL2 hardware equivalence testing.

### Round 122 — Batched GPU diagnostic and topology safety
- Batch related GPU verification improvements per development pass; preserve CPU production path until genuine WebGL2 hardware numerical equivalence is demonstrated.
- Restrict the experimental GPU diagnostic to 256 samples per draw and 4,096 per batch. Fail closed on unavailable hardware or any failed chunk; never publish partial data as complete.
- Preserve implicit-surface topology by rejecting zero/nonzero and opposite-sign discrepancies at sampled points, even inside the numerical tolerance.
- Require adequate float precision in both vertex and fragment shader stages.

### Round 123 — larger development batches (2026-11-14)
- User requested materially larger related batches per iteration, rather than repeated small GPU-probe-only passes. Retain complete Node, mathematical, real Chromium, export, cache, and performance checks.
- Next priority: improve 3D responsiveness and memory/performance while preserving numerical/topological equality. Never claim production GPU numerical acceleration before hardware equivalence is established.

### Round 125 — benchmark-driven 3D scheduling and reliability (2026-11-14)
- Continue in substantial coherent batches: improve responsiveness during 3D surface sampling, projection, and SVG staging without changing the mathematical output, existing glyphs, or document interchange.
- Heavy implicit voxel traversal must be cooperatively interruptible inside rows; cancellation must not publish or cache partial geometry.
- Each 3D projection step must have a bounded work unit count even when performance clock resolution is coarse; zero-duration steps must make progress and cancellation must be idempotent.
- Keep previously committed 3D drawings visible on transient compute errors; stage SVG within frame-time and primitive-count budgets instead of appending arbitrarily large batches.
- Prove CPU-reference mesh equality, warm-camera cache reuse, and real Chromium lifecycle/export behavior; distinguish native hardware GPU tests from simulated execution.
- Source alignment caveat: supplied authoritative ZIP currently contains GPU diagnostic modules but not the production WebGL2 raster renderer expected by `browser_gpu3d_acceleration.py`. Do not claim production WebGL2 acceleration was validated from this ZIP.

### Round 126 — Higher-resolution 3D mesh ceiling (2026-11-15)
- User requests sharper 3D results through raised mesh/grid ceilings in light of GPU acceleration work.
- Allow Mesh detail 8–128 (previously 8–96); raise implicit grid ceiling 88→114 cells per axis, 3D evaluation ceiling 850,000→1,900,000, single-surface face ceiling 210,000→240,000, shared multi-surface face ceiling 135,000→150,000, and mesh LRU memory ceiling 192→224 MiB.
- Retain cooperative cancellation, strict bounded CPU fallback, cached geometry reuse, project-schema compatibility, and a fast low-detail drag preview; do not imply unverified GPU numerical sampling is enabled.
- Existing project files at detail ≤96 are unchanged; users opt into greater quality by raising Mesh detail. High resolutions take longer and consume more RAM on CPU/SVG configurations.

### Round 127 — dense implicit-surface display performance (2026-11-15)
- User reports approximately 11,751 ms for an implicit 3D surface at Mesh detail 96, versus a remembered approximately 1/10 runtime in earlier rounds; preserve high mathematical sampling fidelity while reducing latency.
- Distinguish sampling, projection, SVG DOM creation and actual GPU hardware acceleration; do not claim GPU execution without hardware-level evidence.
- For dense 3D scenes, replace hundreds of thousands of on-screen per-triangle SVG elements with a bounded high-density canvas raster embedded atomically in the editor SVG. Maintain SVG vector export, exact sampled triangle geometry, existing camera/cache semantics, color, lighting, ordering and opacity. Retain normal SVG for smaller scenes.
- Longer term: use a verified WebGL2 framebuffer for rasterizing dense triangles, or indexed-mesh acceleration, to approach the former roughly one-second time without lowering fidelity.

## Round 128 — expression-aware drawing regions and centered scopes

- Accept mathematical constants and arithmetic in drawing-region bounds: `4pi`, `-pi/2`, `sqrt(2)`, and equivalent strict arithmetic notation. Never evaluate JavaScript or permit free variables in bounds.
- Allow an explicit **Centered half-range** input with **Apply ±** for both 2D vector/domain-coloring regions (center `(0,0)`) and 3D plot regions (center `(0,0,0)`). For radius `R`, each axis receives `[-R,R]`; existing asymmetric min/max fields remain available.
- Region changes are atomic, undoable, export as numeric bounds (no new schema field), and reject invalid/out-of-range expressions without partial mutation. Keep old label-double-click symmetry and Enter-to-commit behavior.
- Preserve existing 2D bounds cap of ±1e6 and 3D cap of ±1e4. Do not change mathematical sampling limits, mesh detail, or any tool glyphs.

- Round 129: The centered half-range apply control must be compact (30 × 30 px, ± glyph), aligned to the 30 px scope inputs; retain an accessible label and tooltip, and preserve existing shortcut behavior.

### Round 130 — compact centered range and strict drawing conditions
- Remove the ± Apply button. Commit the centered positive half-range by pressing Enter only.
- Keep centered half-range within the **left column** of the scope editor, aligned with the two-column bounds inputs; use the **right column** for an independent strict inequality, applied by Enter.
- A 2D inequality uses x/y; a 3D inequality uses x/y/z. Accept one `<` or `>` with safe arithmetic (examples `x>0`, `x^2+y^2<4`, `x^2+y^2+z^2<16`); clear then Enter to remove the restriction. Reject chained/non-strict comparisons, malformed expressions, and unknown variables without changing the project.
- Restrict geometry, not just the visible controls: 3D surfaces/implicit/domain meshes and vector-field segments, and 2D vector fields/domain coloring, with scene export and persistence compatibility. Preserve old projects without conditions.
- Implement smooth/linear boundary approximation rather than exact symbolic inequality boundary solving; protect performance for unrestricted plots.

## Round 131 — Requested Geometry glyph adjustments (2026-11-15)

- Enlarge Regular Polygon to approximately Polygon glyph bounds; preserve its center marker.
- Enlarge Circle inversion circumference and separate inverse point markers while preserving their inverse-distance relation and keeping the center unmarked.
- Increase the Ellipse glyph eccentricity slightly, maintaining mathematically located foci.
- Enlarge/recenter Rotation sweep arc within the glyph without changing its three control markers.
- Remove two dashed control-handle segments from Bézier; retain the four defining points.
- Standardize ordinary single-circle glyph radii to 8 SVG units unless geometric overlap/layout specifically requires otherwise.
- Restrict edits to these explicitly requested glyphs.

### Round 132 — Icon clearance and scope capitalization
- Circle inversion glyph: increase the distance between the two visible inverse points while keeping the geometric reciprocal-radius relation and common point size.
- Scope bounds across 2D/3D must use lowercase variable names (x min, x max, y min, y max, z min, z max); keep serialization identifiers unchanged.

### Round 133 — graphing threshold and domain-coloring resolution
- User report: 2D domain coloring fails when its resolution exceeds 1000; audit graphing thresholds across 2D/3D rather than merely changing an input maximum.
- Confirmed cause: 1024×1024 samples require 1,048,576 evaluations, beyond the shared 1,000,000 Plot budget; sampling returned a limited blank image. A 1.2-million-character plot cache also failed to retain some high-resolution PNGs, making redraws unnecessarily expensive.
- 2D domain coloring has a separate, explicit **2,359,296-pixel** resource ceiling (maximum width and height 1536), independent of the general curve/vector evaluation presets. User-entered resolutions 32–1536 must be preserved; rectangular bounds retain their aspect ratio subject to the height ceiling. No silent fallback/downsampling when the limit is exceeded.
- Preserve existing budgets for implicit and parametric curves and vector fields; preserve 3D mesh/detail caps and export raster bounds. Retain a bounded 12-million-character plot cache for high-resolution raster redraws.

- Round 134: Circle inversion glyph direction refined to point east again while preserving larger circle radius and wider point separation.

### Round 135 — UI control audit
- Verify interactive controls and on-screen alignment across desktop, tablet and compact viewport widths; ensure toolbar, properties and plot input functionality remains usable and preserves existing icon design.
- Keep approved four-point Bézier glyph and one-center-point Regular Polygon glyph; update obsolete test expectations rather than modifying artwork.

### Round 136 — stateful UI audit continuation (2026-11-15)
- Continue systematic **real-interaction** coverage of every subsection of Properties, Settings, Geometry, Diagrams, 2D/3D Plotting, object management, toolbars, imports/exports and responsive layouts. Exercise selection transitions, editing, Enter/change commits, toggles, dragging, undo/redo, storage reload, invalid inputs, theme/language switching, asynchronous rendering and stale handlers. Fix reproducible issues at their source and add corresponding tests. Do not alter existing glyphs without authorization.
- Mobile panels must remain dismissible when the open drawer covers the opposite panel toggle. Round 136 adds outside-pointer and Escape dismissal, preventing the dismissing pointer from falling through to drawing tools. Further comprehensive section-by-section audit is still pending.

### User-facing math functions and tutorial (Round 137)
- Expand the actual mathematical expression evaluator substantially, including ordinary functions such as `min` and `max`, multi-argument syntax, common inverse/hyperbolic functions, logarithm variants and utility functions.
- Publish separate, accurate lists of supported **real** and **complex** functions in both English and Chinese, covering syntax, argument counts, examples, branches and unsupported capabilities. Only document functions implemented in the production evaluator.
- Make `tutorial.html` an end-user guide rather than a release history, developer reference, or verification log. Remove round/version chronology; organize by actual tasks and expected user interactions. Preserve technical historical documentation separately.
- Preserve existing geometry, plotting, glyphs, saved-project compatibility, and 3D numerical parity.

## Round 138 — Chinese display and locale transitions (2026-11-15)

User requirement: Chinese mode must translate user-facing 2D/3D Settings and Properties completely; investigate display overflow and locale switching without changing object names, formulas, glyphs, or project serialization. The audit includes the screenshot-reported 3D visualization and vector-field editor.

Implemented: added missing 3D settings labels (mesh detail, opacity, camera yaw/pitch), 3D region action labels, symmetric range/inequality fields, object search placeholders, accessible help labels, and common controls. Fixed stale dynamic plot-mode choices when switching zh → en → zh. Existing mathematical expressions and user-defined object names are deliberately language-neutral. Camera yaw/pitch numeric display is limited to two decimal places, without quantizing stored camera state. No glyph, mathematical engine, or schema changes.

### Round 139 — Reversible localization of region extras
- Centered half-range / 中心对称半宽 and Region inequality / 区域不等式 must switch reversibly when the UI language changes, including labels and accessible names.
- These two captions must align left (not centered) in the Properties panel in both languages, without changing glyphs or the region editing semantics.

### Round 141: historical regression follow-up

Preserve immediate point dragging after selection, even when the second pointer press occurs within the double-click interval. Double-click navigation must remain available for stationary clicks. Historical test assumptions about exported guides and regular polygon edge objects must follow later user requirements rather than roll back existing behavior.

## Polar parametric plotting and algebraic geometry interaction
- Show mouse-coordinate x/y values with two fixed decimal places in a stable canvas-footer slot; prevent saved-status position jitter while hovering. Preserve precision of stored coordinates and editable Properties fields.
- Provide an optional, default-off polar checkbox for 2D parametric objects. In polar mode use `r(t)` plus editable `t min`/`t max` only; no radial clipping bounds. Preserve original `x(t)`/`y(t)` values while toggling, including in saved JSON and undo/redo.
- Recognize mathematically unambiguous affine functions, linear/standard-circle implicit polynomial equations, straight parametric segments, full sine/cosine circles, and full-turn constant polar circles as semantic lines/circles, usable in existing compatible geometric constructions. Reject inferred semantics for incomplete arcs, noncircular ellipses, general sampled curves and unsupported syntax. Do not change glyphs.

### Free curve shape gestures (Round 146)
- The Free curve tool allows an editable shape mode **Free / Ellipse / Polygon**. Its **Regular** checkbox defaults to enabled. The same compact two-column controls appear before drawing (with Free curve selected) and in a selected curve's Properties.
- **Ellipse + Regular** produces a circle; Ellipse without Regular uses the gesture's elliptical bounds. **Polygon + Regular** replaces an inferred multi-corner outline with a regular polygon; disabling Regular retains corners recovered from the gesture (e.g. a triangle or rectangle). Mode labels remain "Ellipse" and "Polygon".
- Shape modes use only Solid, Dashed and Dotted. Arrowheads are unavailable and disabled for non-Free shapes. Free retains its original line styles and arrowheads. Line style/Arrowheads share the second compact row; Shape/Regular share the first.
- Preserve the original gesture in editable JSON so changing mode or regularity does not permanently discard the original stroke. Older Free curve objects retain their legacy schema/behavior. Reject invalid or degenerate shapes without creating an object. Do not alter existing glyphs.

### Round 147 — Compact controls and Free Curve geometry interoperability
- Identify, but do not automatically redesign, matched two-column opportunities for short preset comboboxes and short numeric style/resolution fields. Keep all formula, name, text and label editors comfortably wide; align paired controls as in existing Properties. Preserve color swatches and glyphs.
- A drawn `Ellipse + Regular` has exact circle semantics for supported analytical circle constructions; a nonregular ellipse remains a curve. Shaped polygons and ellipses must participate in compatible native-geometry intersections and constrained-point constructions. Snap to the rendered outline, not an invisible smoothing approximation. Generic free strokes must not be promoted to exact circles. Existing project data stays compatible.

### Round 148 — compact predetermined controls and reversible localization

- Use matched, aligned two-column rows for pairs of short predefined selectors and numeric style controls where readability is maintained. Implement in 2D Plotting (detail/budget), Geometry options (free curves/smoothing), Page & appearance (canvas/bounds, raster resolution/theme), 3D Visualization (raster resolution/theme), and Diagram morphism Properties (line style/arrowheads).
- Do not compress user-entered formulas, object names, label text, LaTeX, or other longer strings. Preserve full-width Background controls following Theme and existing glyph artwork.
- English/Chinese switches must restore original English text, including triangle center choices Excenter A/B/C, toolbar accessibility labels, and import/export dialogs.

## Round 149 — Object list information density and inspector spacing

- Show a second line in an Objects list row only when it contains object-specific user text, a mathematical expression, coordinates, or a numeric property such as polygon side count. Do not repeat generic tool/type names.
- Place short, style-oriented numeric inputs immediately next to their labels, particularly Point size and standalone numeric Properties fields; retain compact grids already in use.
- Give editable object names and displayed-label text the full inspector width, with the caption directly above the editor. Preserve read-only measurement layouts and all existing glyphs.

### Round 150 — point Size inspector alignment
- In selected-point Properties, use the concise label **Size** (Chinese: **大小**) rather than Point size.
- Align the Size numeric input precisely with the Opacity and Width numeric fields in the right column; do not affect the value, saved object representation, or rendering.

### Round 151 — Free Curve pre-draw presets
Selecting Free Curve must show the new-stroke Shape / Regular / Line style / Arrowheads controls even when an existing object was selected. Choosing a preset must persist across tool switches; with continuous drawing enabled, the next stroke must still have access to pre-draw controls. Existing object Properties remain editable when switching to Select.

### Round 152 — Properties control alignment
- `Displayed label` remains a short, single-line input aligned with short selectors and numeric fields, not a full-width editor.
- Use one consistent right-hand control column for short Properties values (label format, color scheme, resolution, etc.); avoid excessive label-to-input gaps.
- Preserve the full width of Name, mathematical expressions, LaTeX, and other long text inputs.
- Preserve existing glyphs, geometry behavior, and saved-file compatibility.

### Round 153 — compact paired property controls

- Morphisms: place **Swap side** (formerly Swap label side) and **Bend** (formerly Curve / bend) in one balanced row with a short numeric input. Keep their existing semantics, saved data keys, and undo/redo.
- 2D and 3D vector fields: place **Normalize lengths** (formerly Normalize vector lengths) with **Density** (formerly Arrow density) in a single row. Do not alter numerical validation or vector field behavior.
- Keep mathematical expression/text inputs generously sized. At 320 px, 390 px and desktop viewport widths, paired controls must be visible without overlap. No glyph changes.

### Round 154 — Short numeric field width
- Bend (Diagram morphism) and Density (2D/3D vector fields) numeric inputs must match the 56 px width used by Opacity, including at 320 px mobile viewport; preserve paired checkbox layout.

### Round 155 — Formula editor sizing
- Formula expressions (`f(x)`, `F(x,y)`, `x(t)`, `y(t)`, `r(t)`, `F(z)` and 3D components) use a compact single-row label and medium-width (~53% inspector) expression field. Do not shrink names, general text or multiline editors.
- Do not shorten labels unless the saved space is materially useful. Preserve original descriptive labels.

### Round 156 — Plotting setting rows and Density alignment

- Plot detail must occupy its own row, with a non-stretched selector aligned to the right-hand control column.
- Evaluation budget and Implicit grid (px) must share the next two-column row. Do not shorten descriptive labels merely to save space.
- Vector-field Normalize lengths and Density must occupy a single aligned row in 2D and 3D; Density input matches the 56 px Opacity-sized numeric control.
- Keep mathematical expression editors medium-width and in line with their labels; preserve existing glyphs and behavior.

- **Round 157 correction (authoritative):** Polar parametric Properties have only `r(t)` and `t min`/`t max`. Remove `r min`/`r max` UI and radial clipping; preserve legacy JSON fields without affecting rendering.

### Round 158 — point style and contextual label compactness
- Point-role objects (including derived points) expose **Opacity** and **Size**, but do not show the line **Width** control; line and curve objects continue to expose Width. Saved style data is not rewritten.
- Apply concise contextual captions where the section disambiguates them: **Label** (formerly Displayed label), **Resolution** (domain coloring and raster export), **Smoothing** (Geometry), **Polar** (parametric), **Transparent** (background), and **Opacity** (3D surface settings).
- Preserve descriptive **Evaluation budget** and **Implicit grid (px)** because both would be ambiguous if shortened further. Keep wide expression editors and the preexisting geometry/3D behavior.
- Labels and captions must translate reversibly between English and Chinese, with no compact-layout collisions at 1440, 768, 390, or 320 px.

### Round 159 — export option checkbox row
- In **Page & appearance**, keep **Grid/axes in export** and **Transparent** on one horizontal row in both English and Chinese, including narrow viewports. Preserve their independently clickable checkboxes, settings persistence and export behavior.
- Do not shrink adjacent Canvas/Image bounds or Resolution/Theme selectors or change established labels and glyphs to achieve this layout.

### Round 160 — Export checkboxes and alignment consistency
- Image export checkboxes occupy the same two-column grid tracks as the Interface toggle grid; Transparent aligns with the second-column checkbox start.
- At narrow widths and in Chinese, allow checkbox labels to wrap within their own column while keeping both checkbox controls top-aligned.
- Preserve independent checkbox behavior, accessibility, and the existing image export semantics.

## Round 161 — Numeric mathematical expressions and locale completeness
- Numeric editors in Settings, 2D/3D Properties, point coordinates, parameter limits, and construction inputs should accept finite arithmetic with constants `pi` and `e` when mathematically appropriate. Keep underlying project fields numeric for JSON compatibility.
- Preserve property-specific range checks, whole-number requirements for density/resolution/count fields, and rollback on invalid expressions. Camera angles may be fractional although their spinner increments were 1 degree.
- Continue reviewing hard-coded English labels and status messages in both language modes. Do not translate user-authored expressions, mathematical variables, or object names.

- Round 162: In Point, Node and Text coordinate Properties, keep the `x` and `y` axis labels inline with their respective numeric editors, retaining two equal columns and editability at narrow widths.

## Round 163 — Complete bilingual display consistency
- English/Chinese UI switching must update static and dynamically assigned labels, range hints, tool instructions, dialogs and accessibility attributes without stale English or stale translations after repeated switching.
- Mathematical formulas, user-created object names and raw TeX must remain untouched; font names, language names and paper names may retain standard names.
- Plot mode changes, 2D/3D switches and dynamically updated controls must respect the current language.

### Round 164 — Display regression expectations
- Snap/Show checkboxes must fill their actual CSS-grid tracks; never inherit half-width checkbox layout inside a three-column grid.
- Both languages and repeated language switching must avoid visible label clipping and controls escaping the Settings panel at desktop/tablet/mobile viewport widths.
- Retain the shared second-column export/Interface alignment and do not alter mathematical rendering or glyphs during display-only fixes.

### Round 165 — display consistency and verification
- Treat numeric-expression controls as compact numeric fields in CSS; do not apply generic full-width text-editor rules to them. True long expression/text editors retain their established sizing.
- Keep historical Chromium checks synchronized with intentionally renamed/removed controls and stable semantic selectors. Continue auditing both languages and responsive populated states without altering established glyphs.

### Round 166 — plotting / geometry interoperability
Exact geometry recognition must accept mathematical constants (`pi`, `e`, case-insensitive), simple implicit multiplication, and scientific notation consistent with plotted expressions; avoid sample-based false-positive classification. Audit all plotting and geometry subsystems with reproducible evidence and disclose incomplete E2E rather than declaring exhaustive coverage.

### Round 167 — type-aware geometry picking at overlapping anchors
- In geometry construction, visible point markers must remain selectable even when crossing lines or curves are drawn on top. Point-compatible transformations (circle inversion, reflection, rotation, translation, dilation) prioritize the true point anchor for the **source** operand, independently of z-order.
- The supporting circle/line/point required by a later construction step must still be filtered by its geometric type; do not globally make every hit point-first.
- Preserve existing keyboard shortcuts **V = Move** and **H = Pan**, with shortcut suppression in text inputs/dialogs and no glyph redesign.

### Round 168: predictive geometry hover and Free Curve movement

- While hovering over a selectable geometric object, visibly preview the object the current tool would pick, before clicking. Respect point-first selection over overlapping lines and tool-specific construction operand types; don't alter the document or the actual selection on hover.
- In Move mode, drag whole Free Curve objects, including their original data, without altering geometry style; support undo and cancellation.
- Keep Node `Font size` and `Node border` on one compact horizontal row. Preserve bilingual labels and narrow layouts.

- Round 169: Keep the full **Use polar coordinates** label (使用极坐标) on the parametric plot checkbox; do not abbreviate it to “Polar”.

- Round 170: Replace the Tooltips Interface checkbox with a persistent, default-on “Selection preview” checkbox (中文：选择预览). Hover must highlight the object that would be selected using the same subdued effect as actual selection, not a stronger double glow. Disabling preview must leave actual selection and object construction unaffected.

### Round 171 — Export background layout
- Both 2D Page & appearance and 3D visualization place Background in the left column and Transparent in the right column, on the same row.
- The Background color picker aligns horizontally with the Stroke color picker in the first column.
- Remove the redundant Grid/axes in export checkbox. Editor grid/axes remain available; export no longer paints editing guides. Retain the legacy exportGuides field only for compatibility with saved projects.
- 2D and 3D transparent export controls share the same persisted exportTransparent setting.

### Round 172 — Universal geometry picking (2026-11-15)
- Use one shared, deterministic, type-aware hit ordering for 2D Move selection, hover preview and construction tools. Points under intersecting lines/curves must win independent of SVG drawing order when the current tool accepts points.
- Apply tool eligibility before ranking: a tool requiring a curve/circle/line must not be intercepted by an incompatible overlapping point. Point-on-object construction must retain curve selection.
- Prefer anchor spatial-index ordering for overlapping points, preserve Ctrl/Cmd-click overlap cycling and normal artwork stacking; exclude hidden/fully transparent objects. No changes to glyphs.

### Round 173 — Golden ratio in mathematical expressions
- Support the golden-ratio constant `phi` (case-insensitive), plus `φ` / `ϕ`, alongside `pi` and `e` in real and complex 2D/3D plotting, numeric mathematical fields, strict GPU polynomial expressions, and exact recognized plotted geometry.
- Preserve scientific notation, implicit multiplication, conservative GPU restrictions, existing saved projects and security restrictions. Keep the bilingual tutorial updated with user-facing examples.
- Continue testing common graphing edge cases: removable/true discontinuities, tangential implicit zeros, domain coloring resolution budgets, highly oscillatory curves, GPU/CPU precision and degeneracy. Do not claim complete plotting certification from unit tests alone.

### Round 174 — runtime bilingual coverage
- English/Chinese switching must also translate construction validation messages, native browser confirmation/prompt dialogs, export-format availability reasons, autosave and cross-tab conflict statuses, and parameterized notices.
- Preserve user-entered mathematical notation, object names, project data and original error details when no safe translation exists. Do not translate inside persisted project formats.

### Round 175 — Chinese UI choice consistency
- Translate every arrowhead option in free-curve and diagram selectors, plus line/shape options and user-facing navigation/tooltips; preserve option values, stored data, and mathematical text.
- Verify runtime option text when switching language in both directions, not merely dictionary existence.

### Round 176 — Implicit 3D mesh integrity and locale headings
- Correct actual missing triangles in smooth implicit 3D surfaces. Distinguish unintended mesh holes from genuine topological openings and from transparency/shading artifacts; do not fill every projected white region indiscriminately.
- Refine uncertain signed-edge zero crossings adaptively while preserving discontinuity/pole rejection and finite rendering budgets.
- Section headings must switch back correctly from Chinese to English after initialization and on repeated language changes.

## Round 177 — Translation closure requirements
- Every visible editor-owned UI string, dynamic option, empty state and accessibility label must switch reversibly between English and Chinese without altering user names, mathematical expressions or export data.
- Language switching must refresh populated Properties and command-mode accessibility labels, not only static DOM text.
- Keep a browser-based comparison of stable UI labels and an explicit allowlist for brand names, language names, font names and paper format names.

- Round 178: In both 2D and 3D vector-field Properties, place Density on the left and Normalize lengths on the right of the same compact row; preserve editing, translation, and narrow-viewport alignment.

## Round 179 — Tutorial gallery and Vector Field layout (2026-11-15)

- **A posteriori UI correction (Done):** restore Normalize lengths to the left and Density to the right in both 2D and 3D Vector Field Properties, without altering field behavior.
- **Structural/gallery feature (Done for six examples):** provide six bilingual links in the tutorial opening validated, editable native MathIllustrator JSON projects: Golden Ratio/Fibonacci tiling with logarithmic spiral; Spirograph; Phase Portraits; Gyroid; Enneper Surface; Circle Inversion. Each uses genuine supported object/plot types and normal project validation. Linked editor opens in a new tab; existing work requires confirmation before replacement.
- **Quality limit:** local Chromium runs in an opaque-origin fixture, so full deployed-origin navigation, cross-tab autosave conflict behavior and hosted rendering are not certified. GPU stress is outside this round.

## Round 181–182 — tutorial examples and final hardening
- Round 181 supersedes the Round 179 tutorial gallery requirement: **do not show any example gallery or example-project links in the English or Chinese tutorial**. Keep the six native example JSON files for potential later reuse, not as active tutorial content.
- A final hardening audit must keep historical tests aligned with deliberate UI removals without discarding preserved project-schema and mathematical-invariant coverage; record incomplete GPU, hosted, physical touch, and exhaustive error-path certification accurately.

## Round 183 — Documentation and tools-page parity
- Remove the redundant MathIllustrator tutorial link from the root Tools landing page, matching MathReader's landing-page behavior; preserve the editor's own Help guide access.
- Make the bilingual MathIllustrator guide navigable with the same information architecture pattern as MathReader: chapter directory, anchor links, accessible chapter headings, mobile layout, independent theme and language controls.
- Provide a comprehensive standalone PDF manual explaining existing capabilities and mathematical limitations, and a hands-on inspection checklist. The manual must distinguish source-confirmed behavior, historical regressions, and unverified runtime combinations.
- Preserve English/Chinese content, expression function reference tables, unsupported-format caveats and past tutorial instructions.

## Round 184 — Finished export menu
- Show only the six maintained export choices: SVG, PNG, JPEG, WebP, semantic tikz-cd, and editable JSON project. Do not expose legacy TikZ/PGF, PDF, Asymptote, or GIF/video entries, including disabled placeholders.
- Retain feature-dependent availability (semantic tikz-cd only in compatible 2D diagrams, JPEG unavailable with transparent background, raster exports may wait for pending 3D rendering). Keep legacy exporters in source for compatibility unless a separate verified removal is authorized.

## Round 185 — Release cleanup without feature expansion (2026-11-15)

Retire permanently disabled Float buttons for Objects, Properties and Tools and the inactive floating-Properties corner. Panels remain docked; existing collapse and splitter controls remain in place. Simplify the diagram-render route loop to the already-authoritative direct-routing path, removing an unreachable global optimization branch and discarded crossing arrays. Preserve old saved `routing` values on import; render them directly exactly as in Round 56. Do not delete archived modules or historic project formats during release stabilization.

## Round 186 — Maintenance-only reliability (2026-11-15)
- The distributable MathIllustrator website directory must be independently verifiable. A hosting-site `tools.html` is optional external integration, not part of its required source ZIP.
- Plot path cache configuration must reject invalid/negative/non-finite budgets rather than crashing during eviction. Zero budgets must remain supported as an explicit no-cache mode.
- Preserve existing six export formats, editor behavior, glyph artwork, serialization, and user-oriented bilingual tutorial; no new features.

### Round 187 — Semantic tikz-cd arrow compatibility
- Preserve the complete eight-arrowhead/five-shaft morphology menu without redesigning glyphs. For headless Double, emit `equal` rather than `Rightarrow`; Wavy uses `no head, squiggly` (requires the LaTeX `decorations.pathmorphing` library).
- Export/import signed bends using supported tikz-cd `bend left=…` / `bend right=…`, maintaining internal sign and reversibility. Keep arbitrary PGF/TikZ import disabled and JSON as the fully editable project format.
- A visible diagram containing only grid-distinguishable nodes and morphisms, such as a four-node diagram with a hook, dashed shaft, and bent arrow, should export.

## Round 188 — Decorated morphism arrowhead limit (2026-11-15)
Double and Wavy morphisms/free curves expose only None, End, Start, Both. Double end, Hook, Tail, Harpoon remain available for Solid/Dashed/Dotted morphisms. Historical projects with unsupported decorated heads remain loadable; they display/export as None for decorated styles without changing stored data. Double uses equal/Rightarrow/Leftarrow/Leftrightarrow, while Wavy uses squiggly with no head/leftarrow/leftrightarrow/default head.

### Round 189 — Arrow endpoint rendering quality

- Double and Wavy remain limited to None, End, Start, and Both arrowheads (no Double end/Hook/Tail/Harpoon).
- When arrowheads are present, visible Double shafts and Wavy strokes must meet the sharp arrow-tip location cleanly, without detached parallel ends, a visible protruding wave, or a microscopic tip. Preserve editing, project compatibility, and tikz-cd export.

### Round 190 — Free Curve arrow rendering
- Free Curve Double/Wavy line styles support None, End, Start and Both; their parallel/wavy strokes must meet the visible arrow tips, matching the diagram morphism convention.
- Solid/Dashed/Dotted free curves keep the original filled arrow tips; shape-mode ellipse/polygon free curves remain headless.

### Round 191 — Shared arrow appearance
- Free Curves and diagram morphisms use the same visible arrowhead geometry for matching line styles, arrowhead modes, stroke colors, and widths. Solid, Dashed, Dotted, Double and Wavy use the same open V-shaped tips; preserve the underlying curve geometry and node attachment behavior.

### Round 192 — Compact automatic morphism labels
- Keep automatic labels near their original morphism attachment and avoid treating the same morphism’s own stroke as an external collision. Preserve manual label placements, side swapping, other-arrow and node avoidance, and existing project values. Crowded diagrams may still show overlaps rather than distant floating labels.

### Round 193: Automatic diagram label spacing
- When automatic arrow-label placement is enabled, keep a readable glyph-aware gap from the morphism itself, on the selected label side. Prioritize nearby positions before larger collision-avoidance moves.
- Turning off automatic placement returns to the stored user-defined label position. Manual edits, morphism routing, saved JSON and tikz-cd semantics must not change.

### Round 195 — 3D fixed region and streamlined Interface
- In 2D, display Auto Pan / Move and Selection preview on the first row, with 3D plotting mode on the second row left.
- In 3D, display Fast 3D orbit and Fix region on the first row, with 3D plotting mode on the second row left. Do not duplicate Grid or Axes.
- Fix region captures the combined bounds of visible 3D plots; subsequent additions, hiding, or editing other plots must not silently change the shared camera projection region. Newly created plots inherit fixed bounds; manually committing a plot region redefines the fixed region. Camera orbit, pan, zoom and Fast 3D orbit remain independent.
- The choice is stored with JSON projects; old projects load with Fix region off. Disabling the switch returns automatic union bounds.

### Round 196 — Canvas-aware semantic tikz-cd layout
- Preserve meaningful diagram proportions on tikz-cd export by deriving global column/row spacing from node coordinates (not arbitrary default TikZ cell spacing). Do not alter the canvas or JSON format.
- Export morphism label positions along their arrows and existing manual X/Y label shifts as restricted native TikZ label options. Do not introduce collision heuristics or untrusted TeX execution.
- Keep the restricted importer compatible with both legacy option-free tikz-cd and the geometry-bearing export subset. Irregular per-column spacing and exact curved paths remain approximations, not pixel-exact claims.

### Round 197 maintenance requirement — export fidelity
- Keep extreme valid diagram JSON projects exportable; validate exporter round-trips using emitted grid dimensions, not hardcoded legacy defaults.
- Test native tikz-cd semantic incidence and style preservation with dense grids, crossing arrows, and uneven node spacing.
- Report fidelity limitations explicitly: ordinary tikz-cd provides one global row/column separation, so nonuniform canvas intervals and collision-heavy labels may not reproduce visually. Do not silently convert those to unsupported TeX or alter existing project formats.

### Round 198 — Maintenance stress coverage
- Do not add features for stress testing. Keep bounded mathematical sampling, finite coordinates and safe cancellation for singular/high-curvature 2D plots and mixed 3D plots; preserve independent 3D camera controls, the three-visible-surface limit, and Fix region behavior.
- Retain regression fixtures for complicated 2D plotting, 3D mixed-surface rendering and crowded geometry, including JSON reopen and SVG export. A successful render is not by itself a claim of visual or numerical fidelity at every resolution.

### Round 199 — Geometry olympiad stress and honest dependency reporting
- Retain an actual IMO 2011 Problem 6 geometry fixture and test the reflection/tangency invariants, finite dependent points, valid project structure, physical dragging, undo/redo, JSON reopen, and supported illustration exports.
- Distinguish fixed-coordinate auxiliary geometry from true live dependent constructions. Never claim that the entire olympiad configuration remains a theorem-valid construction after dragging a vertex unless every relevant dependency has been modeled and tested.
- Avoid changing reliable production code solely to satisfy an obsolete browser-test selector; report incomplete historical checks separately from tested user-visible behaviors.

### Round 200 — Localization maintenance
- Ensure switching Chinese/English translates not only static labels but live 3D object-list names, render/sampling status, autosave/error notices, property labels and accessibility labels. Switching languages must not trigger a costly scene rebuild.
- Preserve user-entered object names, equations and stored JSON values verbatim. Automatically generated plot names may be localized for display only, if they match the application's exact built-in kind/name pattern.
- Exercise reversible locale switching in actual Chromium and document untested mobile/high-detail conditions rather than reporting false success.

### Round 201 — Bilingual interface completeness
- All built-in geometry construction tool instructions must switch between English and Chinese, including screen-reader descriptions.
- Localize rarely seen recovery, validation, autosave conflict, import/export and confirmation text; retain the original technical details of external exceptions.
- Bilingual UI must never translate user-authored labels, mathematical expressions, saved project identities or JSON payloads.
- Include source-backed translation coverage for built-in construction guidance and Chromium switches at desktop, tablet and mobile widths.

### Round 203 — Persistence durability and recovery maintenance
- Never report autosave as successful solely because the storage API acknowledged `setItem`; verify the project can be read back verbatim. If verification fails, retain dirty state and expose an explicit retry path instead of silently claiming success.
- Keep corrupt startup data intact until the user authorizes replacement. Preserve existing multi-tab conflict handling and undo/redo semantics; avoid introducing any new user-facing feature.
- Include adverse-storage actual-Chromium tests covering quota exceptions, silent storage write drops, explicit retry, and persisted undo/redo state.

## Round 204 — Close earlier certification gaps (2026-11-16)

- The actual 67-object IMO 2011 Problem 6 dynamic JSON, recovered from the previous project attachment, is now the authoritative mathematical regression fixture. Keep its 67 objects and all reference links intact.
- Independently test reflected tangents, three intersections, circumcircle membership, circumcircle tangency, and dependent deletion under moves of A/B/C and tangent-point changes; import/render alone is insufficient.
- Maintain an actual Chromium fixture that rapidly drags the three independent vertices, verifies undo/redo, exact JSON roundtrip, and four graphics formats.
- Separate secure-origin simultaneous-tab acceptance from mocked StorageEvent tests; only a real shared origin can certify Web Locks and localStorage event behavior.
- Keep deployment/real-device certification distinct from local browser emulation and static hosted-page inspection. Never claim release certification from these substitutes.

## Round 205 — 3D performance stabilization (2026-11-16)
- Preserve mathematical sampling, implicit level-set topology, mesh clipping, phase coloring, camera-independent illumination, opacity, painter ordering, and exact high-detail SVG/PNG/JPEG/WebP export semantics while accelerating settled and interactive views.
- Avoid repeating world-normal lighting calculations for a cached face; invalidate together with the world mesh. Avoid projecting identical shared world vertices multiple times within one camera frame; never share projections between distinct camera poses.
- Dense 3D scenes should prefer device-pixel-ratio viewport rasterization starting at 12,000 primitives instead of allocating thousands of SVG elements. This does **not** reduce mesh detail or affect vector exports. Smaller scenes remain editable SVG. Preserve atomic completed-frame replacement and abort stale in-flight work.
- Performance claims must be based on before/after benchmarks and validated against exact full projected output (including ordered primitives and shading), not only counts. Maintain historical 2D, domain coloring, implicit pole rejection, lighting, export, and project-save compatibility.
- Real GPU implementation remains out of scope in this maintenance cut; no fabricated GPU fallback or acceleration claim.

## Round 206 — Cold implicit-surface acceleration (2026-11-16)
- Optimize the first high-detail 3D implicit mesh without reducing the sampling lattice, increasing numerical tolerances, changing the root-refinement policy, or altering triangle topology/winding/order.
- Reuse the scalar expression's per-sample variable record within one synchronous compiled plot function; numerical expression semantics and persisted JSON remain unchanged.
- Encode a lattice edge's pair of integer indices as a collision-free IEEE-754 safe integer (bounded by the existing maximum grid resolution) instead of allocating a string for each root lookup. Keep root validation, continuity/pole rejection, cancellation, and cache lifetime unchanged.
- Require SHA-256 parity of full mesh outputs against the Round 205 implementation on smooth closed, open, and oscillatory implicit surfaces at multiple sampling densities. Do not equate benchmark improvements with faster GPU/browser painting.

### Round 207 — Implicit mesh assembly performance and fidelity
- Preserve existing 3D quality, topology, discontinuity rejection, face winding, exact mesh export and clipping semantics while optimizing high-resolution implicit mesh generation.
- Implicit triangles are built entirely by interpolation between sampling lattice points inside the convex bounding box; bypass redundant generic bounding-box polygon clipping for these triangles only. Keep user-selected region-condition clipping in effect.
- Avoid repeated edge-pair list construction and searches when assembling conforming tetrahedra. Reject an entire tetrahedron when any required crossing fails. Preserve exact face order and evaluations.
- Keep cancellation responsive, existing mesh limits, cache behavior and 2D/3D separation unchanged.

### Round 208 — Implicit 3D root refinement performance
- Optimize the high-detail implicit root-refinement inner loop without changing sampling density, root acceptance, pole rejection, triangle order, or existing visual output.
- Keep root brackets in scalar coordinates during the six-probe refinement loop, allocating a vector only for accepted crossings; preserve evaluation accounting and cancellation.
- Preserve all existing geometry, legacy JSON, 2D/3D isolation, dense raster preview, and vector SVG export. No new UI controls or features.

### Round 209 — 3D evaluation-performance stabilization

- Preserve the exact 3D mesh coordinates, triangle order, evaluation counts,
  clipping, discontinuity rejection, lighting, and SVG export semantics.
- Optimize real-valued mathematical expression evaluation without `eval`,
  executable code generation, dynamic compilation, or new libraries.
- Retain the established complex/domain-coloring interpreter and all historical
  native project JSON compatibility.
- Reuse mutable evaluation records only inside synchronous, private plot-specific
  closures; never share them between plots, persistent objects, or async tasks.
- Guard five 3D modes with immutable Round 208 output hashes. Preserve complete
  cancellation semantics and do not cache incomplete frame or sampling data.
- Performance claims distinguish raw scalar evaluation, full mesh construction,
  browser render, and export; never interpret a sampler speedup as browser FPS.

### Round 211 — comprehensive regression-gate requirement

- Preserve the complete Round 210 3D optimization stack and all prior user-facing geometry, diagram, plotting, language, export and storage behaviors.
- Treat local Node/property/Chromium success as local evidence; distinguish it from hosted deployment, genuine cross-tab concurrency, real hardware, and complete release-gate certification.
- Keep end-to-end tests for 67-object IMO dynamic movement, storage failure recovery, 3D raster-display/vector-export parity, touch interruption, and plot/persistence operations in the future release check inventory.

### Round 212 — Chromium-visible implicit 3D latency

- Optimize actual time from submitting a high-detail implicit surface until its complete viewport image is visible, not just sampler timings. In particular test `cos(x)*cos(phi*y)+cos(y)*cos(phi*z)+cos(z)*cos(phi*x)=1`.
- Preserve mesh resolution, topology, triangle order, color/shading, precise PNG output, and the independent full-vector SVG export. Do not hide partial scenes or change the face/evaluation budgets.
- Keep sampling and raster painting cooperative and cancelable on changes of camera, document, plot, mode and viewport; never publish a superseded frame. Avoid waiting for a whole animation frame between off-screen work slices, while bounding each slice to keep controls responsive.
- Maintain local-versus-hosted verification distinction, since actual deployed bundles may differ.

### Round 214 — high-density camera-paint overhead

- Use the original high-density golden-angle implicit expression as the routine browser orbit benchmark, not only polynomial/sphere samples.
- Reduce unnecessary per-triangle temporary allocations in projection and solid/phase/range shading, without changing the painter's depth order, lighting coefficients, rounding, raster dimensions, or full vector SVG exports.
- Preserve byte-identical raster output at multiple camera angles and existing cooperative cancellation. Do not trade visual fidelity for throughput.
- Report camera-only latency separately from cold sampling and hosted-device timing, and retain changes only when measured in Chromium.

### Round 216 — 3D performance safeguards
- Keep the existing Canvas2D renderer authoritative while experimental WebGL2 is not verifiable on the available machine. No backend switching or claimed GPU acceleration without real browser performance and geometric/pixel-fidelity evidence.
- Continue to treat the golden-ratio trigonometric implicit formula at mesh detail 80 as an end-to-end Chromium benchmark. Report actual settled-orbit time separately from sampling, painting and GPU claims.
- Small paint-path optimizations must retain exact PNG parity, transparency and face ordering, cancellation and export fidelity. Round216 avoids repeated `globalAlpha` property writes within one raster frame.

### Round 217 — permanent folded implicit-surface performance fixture
- Retain an executable Chromium performance fixture for `cos(x)*cos(phi*y)+cos(y)*cos(phi*z)+cos(z)*cos(phi*x)=1` at detail 22, 48, 80 and 96; verify deterministic complete raster PNG output at repeated yaw ± angles, with the inherited Round 216 exact detail-80 hashes.
- Preserve rendering resolution, triangle ordering, lighting, alpha, UI responsiveness, SVG export and cancellation. Do not accept a paint-state micro-optimization without controlled, repeated browser evidence. Negative results must be recorded rather than promoted to production.
- A headless Chromium camera benchmark is not proof of physical GPU or hosted deployment performance. The permanent fixture must not assert machine-specific latency ceilings as pass/fail criteria.

### Round 218 — 3D Canvas2D bottleneck measured without visual compromises
- Preserve Round 216 production CPU renderer; reject candidate optimizations when interleaved actual Chromium measurements do not demonstrate reproducible benefit.
- Keep a permanent isolated Chromium paint-operation diagnostic (`tests/browser_round218_paint_diagnostic.py`) for the folded implicit surface at detail 80, including exact historic PNG hash assertions. Distinguish native `fill()` time from all-path/all-frame cost; an instrumented call is not a standalone user-perceived performance metric.
- Round 218 observed 184,416 individual triangle fills and 368,832 line-to calls per camera image, showing a per-triangle Canvas2D path construction bottleneck. Future optimization should tackle safely reducing per-face path/API overhead, or benchmark an actually available GPU backend with independent fidelity checks. Never batch nonconsecutive faces if painter ordering, transparency or compositing would change. No resolution reduction or silent fallback.
- Hex CSS-color and RGB-channel-cache candidates were rejected for lack of repeatable speedup. Maintain baseline source identity; no production rendering change accepted in this round.

## Round 219 — Dense 3D browser responsiveness diagnostics

- Preserve the Round 218 production Canvas2D renderer and exact PNG outputs while investigating main-thread responsiveness at detail 80.
- Retain `tests/browser_round219_responsiveness.py` as a reproducible real-Chromium diagnostic using the golden-ratio implicit-surface fixture, yaw ± angles, exact PNG hashes, and interval-based stall observations.
- Do not interpret single-machine timing observations as hard product guarantees. Require repeatable interleaved benchmarks and explicitly assess event-loop stalls before accepting longer rendering slices.
- The investigated 18 ms paint-slice candidate was not accepted; no production code changes or performance improvement are claimed.

### Round 220 — Dense 3D responsiveness diagnosis
- Preserve the reference detail-80 folded implicit surface, its 184,416 ordered triangles, and exact raster hashes at both reference camera yaws.
- Maintain a dedicated isolated Chromium diagnostic separating large-array depth sorting from cooperative projection slices, canvas painting slices, and PNG encoding. Performance measurements are observational, not portable pass/fail thresholds.
- Investigate the measured 70–85 ms uninterrupted native depth-sort stall; any cooperative alternative must preserve stable painter order, numerical results, cancellation, export fidelity, and acceptable total runtime.
- Do not report a speedup or add renderer complexity without repeated interleaved browser measurements and exact-image parity. Round 220 introduces diagnostics only; production rendering is unchanged.

### Round 221 — Cooperative depth ordering
- Replace the blocking full-mesh depth sort with cooperative stable sorting that yields between small work units, retaining identical painter ordering and exact PNG hashes. Preserve cancellation and synchronous projection APIs. Headless Chromium tests demonstrate reduced main-thread stalls but do not establish a reliable end-to-end speedup. Keep the baseline browser-rendering quality and avoid unverified GPU claims.

### Round 222 — 3D performance stabilization closure
- Close the current speculative CPU optimization program after interleaved Chromium A/B evidence; retain the Round 221 production rendering code. Do not pursue further micro-optimization rounds absent a measurable user-visible regression or a justified new architecture proposal.
- Preserve exact PNG fidelity, 184,416-face detail-80 benchmark, stable painter order, cooperative scheduling, cancellation and export correctness.
- Do not claim that physical GPU or full historical browser compatibility is verified. GPU replacement, if reconsidered as a separate project, requires real WebGL2 hardware validation, geometrical and visual parity, fallback/context-loss testing, and stable gains.
- The Round 222 merge-yield candidate was measured and rejected; the comparison diagnostic remains available for future reproducibility.

## Round 223 cleanup note (2026-11-20)
- Preserve the accepted Round 221 CPU renderer and exact visual fidelity; no speculative speed modifications.
- Keep the current short Chinese excenter labels; update legacy regression expectations, not the user-facing strings.
- Do not destructively prune historical files while the legacy package inventory and historical checksums disagree with the current authoritative source.
- Continue to distinguish verified checks from timed-out, unexecuted, or unverified browser and deployment coverage.

### Round 224 — Cross-mode render reliability audit
- Verify the past implicit-3D rendering failure classes across **all** plotting modes, including 2D function/parametric/implicit/vector-field/domain coloring and 3D explicit/parametric/implicit/vector-field/domain coloring.
- Protect image determinism, stale-render cancellation, 2D/3D state isolation, no fabricated contours, malformed-expression rollback, export quality, and scene memory lifecycle.
- Preserve the current Round 221 CPU renderer and all established UI/geometry/export behavior. Add regression coverage; do not claim hardware-independent performance gains from a single headless Chromium timing.
- Document obsolete historical test assumptions separately from verified product defects, and disclose unexecuted GPU/hosted/browser-inventory testing.

### Round 225 — Close historical plotting-test coverage gaps (2026-11-20)
- Keep the current UI contract: 2D parametric authoring uses fixed `t`; the parameter selector remains hidden. Historical imports may retain compatibility fields, but tests must not demand retired authoring controls.
- Current 2D/3D region bounds use Enter to commit; the centered half-range control applies symmetric ±R in one atomic edit. Legacy `Redraw region` and `Apply ±` buttons must not be restored just to satisfy historical tests.
- Maintain current bilingual tutorial section structure, rather than preserving old HTML headings for test compatibility.
- Preserve the accepted Round 221 renderer. Do not prune, reconstruct, or overwrite historical archives without a verifiable authoritative inventory.
- For every browser test claimed as PASS, run the executable against the current application; keep physical GPU and hosted verification clearly separate.

## Round 226 — Slider / Algebra UI and programmable geometry groundwork (2026-11-20)

Approved design: single-track slider glyph next to Move/Pan, Objects/Algebra tabs in the left sidebar (Objects default), expression-aware Properties, and one shared 2D object/dependency model. Never build a disconnected second geometry model. The Algebra panel is hidden by default.

Delivered initial foundation: named numeric sliders with min/max/step/value, on-canvas handle placement and dragging, visible/hidden control state, range editing and deletion with dependency rejection; safe arithmetic expression evaluator; formula-defined 2D point coordinates; existing construction commands may refer to formula-defined points, and dependent geometry follows the existing resolver. Formula-backed points expose X/Y expressions in Properties, and values and expressions survive document JSON/undo/redo. Expressions and object names cannot collide with sliders. Invalid edits are rejected atomically. Existing 3D rendering and all preexisting glyphs remain unchanged.

**Not yet delivered / do not misrepresent as supported:** arbitrary loops/conditions/scripting, complete programmatic constructors for every geometric type, formula editing of each possible numeric property (fixed angles/lengths, radii, control-point parameters and transformations), slider bindings into 2D graph formulas and 3D plot formulas, timeline animation, physical-device/browser release acceptance. These are subsequent feature phases and require their own verified implementation. Do not silently substitute numeric snapshots for live expressions.

## Round 227 — 2D programmable geometry expansion (2026-11-20)

Keep Slider and Algebra strictly in 2D. Do not implement the proposed Options or Closed Spline glyph replacements; preserve every existing glyph. Preserve the Objects/Algebra tabs and the current 3D renderer.

Extend ordinary construction commands to cover named-point lines, rays, vectors, circle-through-three, polygons (triangle/quadrilateral), splines (including closed), circular arcs, conics with point-only inputs, and existing primitive types. Add reactive numeric formulas for FixedLength, FixedAngle (radians), Rotate and Dilate using the same scalar slider namespace and legacy model IDs. Formula values must round-trip through JSON/undo/redo and be editable in Properties. Invalid or stale formulas must be rejected; no silent parameter snapshots. The Algebra command parser must also recognize slider names in ordinary named-point definitions.

Do not claim full programmable geometry yet. Variable polygon side counts, arbitrary scripting, full coverage of all object properties and 3D bindings are explicitly out of scope. New data should be optional for v1 JSON compatibility; old objects are unchanged.

### Round 228 — 2D Algebra interaction consistency
- Algebra uses compact typography and input sizes consistent with Objects; Objects remains the default tab.
- Algebra slider rows and expression-object rows expose actions only through the same three-dot menu pattern as Objects: show/hide, lock/unlock, delete.
- Slider settings (name, minimum, maximum, increment, current value, canvas visibility) are edited in docked Properties; never via browser prompt dialogs.
- Slider and object locks apply to their full transitive geometric dependency descendants. An independently locked descendant remains locked when an ancestor is unlocked. The original lock flags are preserved rather than copied to descendants.
- Deleting an unlocked slider removes its formula dependents and their descendants as one reversible transaction. Slider and dependent objects can be restored together using Algebra > Recently Deleted.
- 3D plotting and existing tool glyphs remain unchanged; no Options or Closed Spline glyph changes.

### Round 229 — Unified 2D Properties and slider appearance
- Every singly selected 2D object, including an Algebra-created object or slider, begins Properties with **Name**. A locked object shows its name read-only first.
- Expression-backed points use the existing **x / y coordinate fields** as their only X/Y editors. These fields display and edit the original formulas and preserve reactivity. Do not show duplicate “X expression” / “Y expression” inputs. Invalid formulas must roll back atomically; literal-coordinate behavior for non-expression points remains unchanged.
- A 2D slider uses ordinary compact Properties styling: Name, Minimum, Maximum, Step, Value, Color palette, Opacity, Show border. Visibility is controlled exclusively through the Algebra three-dot Show/Hide action. Slider appearance settings are optional JSON properties with legacy defaults: blue handle, full opacity, visible border. Changing an appearance value must not change mathematical slider values or dependent geometry.
- Keep all previously approved glyphs, the existing 3D renderer and the 2D-only Algebra scope unchanged. Existing dependent locking, Recently Deleted, three-dot actions, and exports remain operational.

### Round 230 — 2D Algebra formula consistency audit
- Nested-argument mathematical functions, such as `A = (min(a, 2), max(a, 3))`, must be accepted in algebra entry and the shared model constructor; commas inside parentheses are not coordinate separators.
- Slider arguments may likewise be expressions with nested functions, e.g. `a = Slider(0, max(5, 10), 0.5, min(4, 7))`.
- Preserve Name-first Properties, existing coordinate/formula field unification, compact UI, dependency updates, undo/redo, lock descendants, trash restore and JSON compatibility.
- Continue to limit Algebra/Slider to 2D. A formula entry is not arbitrary JavaScript; numeric expressions must be finite and supported by the explicit safe function list. No implicit multiplication or arbitrary functions are promised.

### Round 231 — Slider Properties density and visibility consistency
- Slider range fields use two columns with compact labels and numeric editors; Color and Opacity share a row. Name remains first.
- Remove the redundant Show on canvas checkbox from Properties; retain the saved `visible` setting and Show/Hide under the Algebra three-dot menu.
- Algebra Hide/Show uses the exact shared 2D object eye icon paths. No existing object/tool glyph changes.

### Round 232 — Objects/Algebra dock and construction parity
- Algebra is a genuine alternative left-side object list: it shares the same flexible vertical viewport as Objects, with its independent scrolling area above the *same* permanently docked Properties inspector. Collapsing and resizing Properties (mouse splitter or keyboard) must work identically in both tabs and preserve saved dock preferences.
- In Slider Properties, Show border sits directly below Opacity in the right-hand appearance column; Color remains on the left and Name is first.
- Algebra supports explicitly named existing 2D constructors, for example `s = Segment(A,B)` and `T = Triangle(A,B,C)`, with duplicate-name rejection. These are regular persisted geometry objects with normal references, selection, Properties, visibility, locking, undo/redo, and dependence on slider-controlled points; no separate geometry engine.
- The Algebra list exposes all 2D geometric objects, whether created visually or by an expression, so selection and Properties access work from either tab. Restrict the feature to 2D; do not modify 3D, existing glyphs, or rendering algorithms.

## Round 233 — Movable on-canvas 2D sliders

- In Move or Pan mode, drag a slider's on-canvas label or non-knob track area to reposition the whole control without changing its value or any dependent geometry. Dragging its round knob still updates the value.
- The new position persists in the same existing `algebra.sliders[].xy` project field and participates in undo/redo and autosave. Pointer cancellation restores the original project. Locked/hidden sliders cannot be repositioned. The Slider construction tool retains canvas-click creation even when the click overlaps a slider body.
- No new 3D behavior, object glyph modifications, or schema migration.
- Run `tests/browser_round233_slider_position.py` to exercise canvas dragging, value isolation, undo/redo, and knob behavior in Chromium.

### Round 234 — 2D Slider playback (implemented)
- Algebra slider supports play/pause and three play modes: Periodic (wrap), Oscillatory (ping-pong), and Once (stop at upper bound).
- Properties includes Speed (cycles/s; 0.05–10) and Play mode. Only one slider animation runs at a time, keeping undo atomic.
- `Slider(min,max[,step[,value[,speed[,mode]]]])` accepts optional playback parameters; `Slider(0,10,0.1,2,2,oscillatory)` is an example. The fifth argument may also be a mode without speed.
- Playback is 2D-only. Live geometry updates use existing dependencies and are checkpointed into a single undo state when paused. Animation pauses on backgrounding, editing, dragging or switching contexts. Running status is not saved to JSON; playback speed/mode and latest committed value are saved.
- Preserve existing 2D/3D rendering, glyphs, layout patterns, and previously saved Slider definitions.

### Round 235 — 2D Slider layout and grid snapping
- Slider Properties: Play mode in the left column and Speed (cycles/s) in the right column, without a redundant Play/Pause button in Properties (Algebra list remains the playback control).
- Preserve the compact Color/Opacity layout. Show border remains directly under Opacity as a normal-sized checkbox, never a full-width styled numeric input.
- In Move/Pan mode, dragging the slider control snaps its world-space position using the same Snap to Grid setting and interval as regular 2D geometry, including final pointer release. With snapping off, positioning stays free. Knob changes slider values and does not invoke spatial grid snapping.
- Retain slider save/reopen, undo/redo, locking, and 2D-only scope; leave 3D and existing glyphs untouched.

### Round 236 — Algebra rows match Objects
- In the 2D Algebra list, sliders and geometry objects use the same compact row sizing, drag grip, object glyph treatment, selection and three-dot menus as Objects; geometry rows reuse their exact Objects/tool SVGs. Slider rows use the approved single-track icon and retain only Play/Pause as an inline control.
- Move slider value adjustment from the Algebra list to the Slider Properties inspector. The range track appears immediately below the Play mode / Speed row, with full-width compact styling. It must preserve undo/redo, playback updates, locking and dependency behavior.
- Reordering must update the existing document arrays, not create separate Algebra objects. Both slider and geometry reorder actions remain undoable, including Alt+Up/Down keyboard controls. Do not change unrelated glyphs or add 3D Algebra.

### Round 237 — Single Objects panel with toggled Algebra / Find
- Remove the visible Objects/Algebra tabs. Keep one Objects list for 2D sliders and geometry, whether created by mouse or formula, with one shared Properties inspector, undo/redo, drag handles, play/pause actions, menu and Recently Deleted section.
- The compact entry directly above the Objects list defaults to Algebra on opening the 2D workspace. Its `</>` icon is a button: single-click switches to Find (magnifier), and another click switches back. Hover and accessibility labels must describe the *action* (`Switch to Find` / `Switch to Algebra input`). Preserve each input's current draft when switching.
- Maintain the existing expression parser, saved Slider data, geometry dependency model and historical project JSON schema. No 3D Algebra or changes to unrelated glyphs.
- Preserve the existing virtualized large-geometry list; sliders display using the same row treatment, and 3D keeps its Find field.

### Round 238 — Enter-only Algebra, matching Slider inspector glyph, extended reference
- Unified Objects Algebra entry submits on Enter only; remove the visible add button while retaining the hidden compatibility form and current project schema.
- Reuse the hollow-circle slider glyph in Slider Properties, without altering point or other historical glyphs.
- Extend safe 2D numeric expressions with clamp, modulo, angle conversion, hyperbolic functions, cube root, binary log, sign, and truncation, with explicit validation.
- Permit finite, constant arithmetic coordinates in named Node constructors and constant integer arithmetic for RegularPolygon side counts. Do not claim live slider-reactive side counts or Node coordinates.
- Maintain English/Chinese tutorial command reference with exact limitations, syntax, modes and examples.

### Round 239 — Slider checkbox alignment
- Keep the 2D Slider Properties **Show border** checkbox and its caption vertically aligned in the compact right-column appearance layout, without affecting other controls.

- Round 240: Keep the Properties header text-only (plus its collapse control). Slider hollow-circle icon belongs in the unified Objects row, not beside the Properties heading. Preserve expression editing, list glyphs, playback, dependencies and shared panel behavior.

- Round 241 verification maintenance: Unified Objects is the canonical Algebra interface; Chromium regression tests must enter definitions with `#unified-algebra-input` plus Enter, select corresponding rows through `#objects`, and use the actual Properties control roles. Do not restore legacy Algebra tabs or submit buttons merely to satisfy old selectors. The slider value textbox and range control are distinct accessible elements.

### Round 242 — Unified Objects input parity and cleanup
- Keep the 2D Find and Algebra input fields exactly the same visible height, width, font, padding, border and line height when switching by the existing icon; default remains Algebra and Enter submits expressions.
- Preserve independent drafts for each mode, search filtering, unified Objects list, selection, Properties and 3D Find-only behavior.
- Remove obsolete CSS only when it no longer affects any active UI; do not change glyphs, expression semantics, geometry, renderer or JSON schema.

### Round 243 — Unified Find/Algebra toggle and expression consistency
- The unified Objects input defaults to Algebra with `</>` and changes to magnifier in Find mode and back on click; actual SVG icon visibility must agree with the hover action. Browser regression required at compact, desktop and wide widths.
- Named 2D point coordinates must evaluate the same documented safe numeric functions for both constant expressions and slider-dependent formulas; malformed known functions cannot bypass Algebra validation through an older parser. Preserve previously supported legacy constant syntax where possible.
- Maintain distinct Find/Algebra drafts, Enter-only submission, named-object semantics, existing Objects list, and 2D-only scope. Document unsupported general scripting and specialized bindings plainly.

### Round 244 maintenance — unified panel test compatibility

Maintain the single Objects panel with Algebra/Find glyph switching and Enter-only Algebra input. Slider playback, Properties docking and resizing, dependency locking, undo/redo and shared Recently Deleted must be tested through the current unified interface, not retired Algebra-tab DOM elements. Preserve existing 2D-only Algebra scope and production rendering behavior.

### Round 245 — Slider glyph and Algebra guide readability
- The 2D Slider toolbar glyph and Objects-row glyph must use a single shared hollow-circle-on-track definition, visually different from the filled point glyph. Do not change unrelated glyphs.
- The English/Chinese algebra constructor reference must group commands into a readable table with per-command semantics and horizontally contained narrow-screen layouts; previously documented syntax remains supported.
- The 2D guide must describe the current unified Objects input instead of the retired Algebra tab.

### Round 246 — Theme action label and 2D/3D input assistance
- The guide's theme-switch button must display the **target** theme (Light/Dark; 浅色/深色), mirroring the neighboring language-switch button, and update its accessible label after toggling theme or language. Persist the selected site theme while preserving existing settings.
- Unified Objects Algebra input and all 2D/3D Construction expression fields must offer non-destructive, contextual suggestions on focus/typing, click or Tab acceptance, arrow-key selection, Escape dismissal, automatic balanced parentheses, and suggestions for existing named 2D objects.
- Enter must continue to submit the existing input. Suggestion acceptance must never bypass the existing parser or create objects by itself. 3D is **plot-expression assistance only**; do not silently enable programmable 3D object construction.
- Preserve Find/Algebra switching, slider playback, 2D/3D rendering, language, undo/redo and saved JSON compatibility.

### Round 247 — Smart input completion correctness
- Complete the **token at the caret**, including when editing inside an existing long 2D Algebra formula or 2D/3D plotting expression; preserve all surrounding text and existing call parentheses.
- Do not duplicate an existing `(` after a function; select/Tab/mouse completion must only insert text, never submit geometry or mutate the project.
- Keep Enter submission, Shift+Tab navigation, Escape dismissal, normal paired-parenthesis behavior, IME composition safety, unified Objects mode switching, and mode-specific 3D plot suggestions.
- Suggestions are deterministic typing assistance, **not** complete mathematical parsing, a symbolic algebra engine or programmable 3D geometry.

### Round 248 — Structured input-editor completion
- Preserve Enter-only submission and the established parsers for Algebra and every 2D/3D plotting mode.
- Make contextual completion caret-aware, with argument-position help, safe bracket pairing/deletion, diagnostic feedback for mismatched brackets, and Ctrl+Space reopening.
- Keep editing hints non-destructive and display errors without claiming full grammar validation.
- Retain IME handling, existing named-object completion, and keyboard/mouse completion behavior.

### Round 249 — Parser-aware Smart Input and lexical robustness
- Align Algebra, real plotting and complex plotting completion to functions actually implemented by their respective interpreters, rather than advertising unsupported calls.
- Keep plot variables mode-specific, including the complex imaginary unit; do not guess which t/u/v parametric variable is active.
- Account for nested square brackets and quoted labels while determining current call arguments and bracket diagnostics.
- Preserve Enter submission, current focus and IME behavior, and unchanged JSON/model/renderer contracts.

### Round 250 — Final editor stabilization and popup consistency
- Complete one comprehensive consolidation pass instead of leaving a speculative next-feature priority. Include full Node/syntax/math property checks, current Chromium editor interactions, ten plotting modes, export and persistence compatibility, and scoped stress coverage; accurately distinguish archived tests from current-contract checks.
- Smart Input drop-down options must use exactly the typeface/size of their associated Algebra or 2D/3D Construction field, a matching field width without forced minimum on narrow panels, and a normal input-sized row height. Preserve light/dark palettes.
- Use accessible listbox options, not form buttons, so suggestions cannot hijack form submit selectors or behavior. Enter submits and dismisses the popup; mouse, keyboard and touch still select options without submitting. Never obscure the Objects list after a completed Enter submission.
- Autocomplete remains parser-limited, with mode-specific real/complex function vocabularies and no invented general 3D Algebra geometry. Do not rewrite renderers to satisfy obsolete test expectations.

### Round 251 — Objects/Properties and dropdown parity (2026-11-21)
- Suggestion dropdown uses the same ink color as the Algebra input, including the selected option, across light and dark themes; no blue selected-row highlight.
- Left Objects entries show names only, including 3D entries; remove second-line subtitles.
- Properties provides an editable Algebra expression for supported points, functions and construction references below their Label controls. Stable ID references are displayed with their current names, so rename updates are automatic.
- Preserve original object IDs and dependencies on edit; validate through the existing geometric engine and reject unsupported transformations instead of creating unrelated objects. Not all advanced/freehand geometry has an executable Algebra representation; expose this limit explicitly.

### Round 252 — Semantic expressions for editable construction types (2026-11-21)
- Freehand remains non-algebraic. Ordinary 2D geometry, R50 derived geometry, diagram objects and 2D plot definitions must expose semantic definitions in Properties when a meaningful mathematical representation exists.
- References display current object names from stable persisted IDs; renaming dependencies must update all Properties formulas without rewriting or breaking the reference graph.
- Specialized reference-based constructors support typed options and transactional validation. Invalid references, cycles, domain-invalid configurations and unsupported structural changes must not mutate the source project.
- Parent-owned polygon sides display a read-only `Side(parent,index)` semantic definition; edits to polygon vertex order must synchronize side refs and preserve side IDs. Parent ownership and vertex-count invariants remain authoritative.
- Extended Properties syntax does not imply all constructors are accepted by the shorter Algebra Construction input command parser. 3D plotting continues to use its dedicated editors.

### Round 253 — Live Expression synchronization
- Properties displays **Expression** (not Algebra expression).
- After renaming an object while its Name field remains focused, update the displayed Expression immediately, including the object's own name. Referenced names remain ID-backed and update when those objects are renamed.
- Never replace a focused Expression input during an incomplete edit; keep document persistence and the geometry model unchanged.

### Round 255 — Expression display
- Properties → Expression displays the right-hand semantic definition only; never prefix the selected object name. Name stays in its own field.
- Editing accepts name-free definitions; legacy `Name = ...` entries remain accepted. Live referenced names continue to follow rename changes.

- Round 256: Properties field order for representable 2D objects is Name → Expression → Label format → Label (where labels apply). Name-free Expression editing and existing construction semantics are unchanged.

### Round 257 — Slider Expression in Properties

- Sliders must expose editable name-free `Slider(min, max, step, value, speed, mode)` directly under Name, matching geometric object Expression layout.
- Changes to other slider controls, playback and track movement must synchronize Expression without disrupting an actively edited Expression. Invalid edits roll back; locking makes Expression read-only.

### Round 258 — Programmable geometric-tool parity
- Every non-freehand geometric toolbar construction must have a programmatic creation path using the same persisted geometry model; freehand remains the deliberate exception.
- Extended constructors are entered in the unified Objects Algebra field with optional `Name =` assignment, and must be validated atomically.
- Include constrained points, branches, tangent constructions, loci, triangle centers, transformations, diagram labels and diameter-defined circles.
- Existing Properties expressions stay name-free and use live referenced names; polygon-owned edges remain read-only.
- Distinguish general 3D programmable geometry (unavailable) from existing 3D plotting expressions.

### Round 259 — Cross-field state synchronization
- Editing point X/Y updates the visible name-free Expression immediately; committing the Expression updates the other coordinate fields.
- Slider Expression, range, value, step, speed, mode, and range track reflect the same authoritative slider state.
- A focused draft is preserved; unrelated controls synchronize after transactions; invalid edits restore the last accepted value without stale baselines.

### Round 260 — 3D Properties formula UI
3D plots do not display the redundant generic Expression field. Existing named formula editors for surfaces, implicit surfaces, parametric surfaces, vector fields and complex domain coloring remain editable. 2D geometric and slider Expression fields remain unchanged.

### Round 261 — Concurrent slider playback

Concurrent 2D slider playback: multiple sliders can play simultaneously, each with independent mode/speed and pause state. Preserve a shared undo boundary for the combined playback session. Do not affect 3D plotting or slider persistence.

- Round 262: preserve multi-slider playback when locking/unlocking a dependent geometric object; lock controls editability, not evaluated position. Keep numeric Value, range control and Slider Expression synchronized while animating; preserve separate undo boundaries for lock toggles.

### Round 263 — Translation completeness
- Keep all current 2D Properties controls, slider fields, locking notices, semantic Expression labels and tool hints localized in English/Chinese. Preserve mathematical formulas, authored names and identifiers verbatim.
- Validate Chinese → English → Chinese reversibility with real Chromium and maintain source-backed regression keys as features evolve.

### Round 264 — Existing-slider parameters in Construction input
- Support slider symbols in `Point(a, 2*a)` and legacy `(a,2*a)` with persistent `xyExpr`; update geometry on slider playback.
- Support `Rotate`/`Dilate` semantic `amount=a*2` through existing `measureExpr`, including Properties round-trip.
- Reject nonexistent/nonfinite references atomically. Do not claim generic parameterization of every construction option; structural options remain fixed.

### Round 265 — Slider parameters in 2D Function plots
- `sin(b*x)` in Construction input and named `f(x) = sin(b*x)` must recognize an existing slider `b`. Keep identifiers case-sensitive and let `x` retain its graph-coordinate meaning.
- Recompute affected 2D function paths when slider values change, preserve name-based dependencies through rename, locking, deletion, undo/redo and JSON, and reject missing parameters atomically.
- Scope is 2D explicit functions; do not imply all 3D plotting modes have dynamic slider references.

## Round 267 — Expression widths, styles and Algebra tutorial (2026-11-21)
- Make all semantic Expression and plotting-formula editors full-width rows, not 53%-width inline textboxes. Preserve ordinary compact Label, numeric and color rows.
- Place Line style (Solid / Dashed / Dotted) for all applicable 2D geometric lines and curves before Stroke, using an inline label/dropdown row matching Label format. Existing specialized freehand and morphism controls are retained.
- Place Point style (Solid / Empty / Cross) before Stroke for 2D point-role objects, using the same alignment.
- Preserve styles across edit, history, JSON, SVG, and supported TikZ exports; validate unsupported values and maintain legacy solid defaults.
- Partition long tutorial §4 into distinct formula, real-function, complex-function, Algebra constructor, and parameter-reference sections; fully explain `rootIndex` and related constructor arguments in English and Chinese.
- Audit plotting/Algebra interactions with browser tests, preserve all five slider-enabled 2D construction modes and avoid 3D renderer changes.

### Round 268 — Closed shape fill and style parity
- Extend existing polygon Fill / Opacity / Line width layout to circular, elliptical, and other closed curves, including closed splines and free-curve shapes, while open curves remain stroke-only.
- Preserve existing polygon and ellipse defaults; new circle/closed-curve fill must be opt-in to avoid changing old artwork.
- Solid / Dashed / Dotted line style remains above Stroke with consistent label/dropdown alignment; freehand retains richer existing line-style options.
- Persist options in JSON and reproduce them in SVG and supported TikZ exports; update bilingual tutorial and verify in real Chromium.

## Round 269 — post-slider stabilization
- When multiple 2D sliders are playing, editing one slider's appearance or playback settings must not stop any other slider.
- Direct manipulation or rename of one slider may pause that slider, but must preserve unrelated slider playback.
- Preserve independent undo histories across slider edits and simultaneous animation; do not overwrite concurrent collaborator changes.
- Maintain targeted real-Chromium cross-feature regressions alongside Node coverage, and report historical timeouts and unavailable native/hosted verification honestly.

## Round 270 — Fill defaults and tutorial navigation
- The bilingual user guide navigation displays only the current language, not joined English/Chinese titles.
- The compact **Enable fill** control appears under **New object style**, immediately after **Point size**. Its object-type selector remembers separate defaults for each fillable closed shape.
- Changing a default only affects subsequent constructions; existing styles and old JSON must remain unchanged.
- Object Properties retain per-object Fill color; selecting it can enable the fill.

- Round 274: Enable fill is a compact checkbox immediately to the right of Point size, applying to the currently selected fillable object; no Object type dropdown.

- Round 275: Show roughly seven significant digits in point coordinates and Properties semantic numeric expressions while preserving exact model numbers; full precision reappears on focus. No unintended rounding of JSON, dependencies, or unchanged field blur.

- Round 276: All settings/Properties checkbox squares must have consistent 13px dimensions, including selected-object Enable fill, Transparent, Interface toggles, 3D toggles and slider Show border. Enable fill remains on the right of Point size, vertically centered; numeric style editors and adjacent select fields use 30px control height without changing full-row Expression inputs, palette squares, responsive two-column layouts or tool glyphs.

### Round 278 — Numeric display consistency
- Display coordinate, geometric length/area/angle measurement and slider value labels with seven significant digits, trimming unnecessary trailing zeroes. Retain full stored precision and avoid rounding numeric controls, dependency formulas, serialized JSON, or export coordinates.

### Round 279 — Properties synchronization consistency
When Properties focus protects an in-progress edit, all other visible fields representing the committed model should still update. This includes derived measurement values during slider playback and duplicated semantic/function-specific formula fields. Keep the focused draft unchanged; never round stored geometric values or create undo entries merely by refreshing the UI.

### Round 280 — Numerical low-detail implicit-surface seam repair
- Fix reproducible missing triangles in the supplied `sin(x)+sin(y)+sin(z)=0` 3D scene at Mesh detail 16 without changing the saved formula, bounds or appearance. Preserve all earlier 3D regressions and high-detail renderer fidelity.
- For bounded, finite, unclipped coarse-grid level sets, retain the existing mesh if it is already manifold in the interior; apply consistent near-zero lattice sign resolution only if a separately constructed candidate reduces interior cracks. Record extra evaluations, honor cooperative cancellation, and do not fill intentional domain/region openings.
- Keep numerical sampling limitations explicit; no universal watertightness or WebGL/Z-buffer claim.

### Round 281 — Complex plotting stress and implicit topology preservation (2026-11-21)
- Extend the existing near-zero marching-tetrahedra seam repair to bounded mid-detail grids (up to 32 cells per axis) without new rendering engines or UI controls.
- Require a strict reduction of unmatched interior edges and reject alternative meshes with substantial face-count changes (candidate must remain within 98%–120% of original); retain original mesh on ties. This is a heuristic topology guard, not a proof of continuity.
- Preserve original rendering behavior for rational poles, tangent discontinuities, explicit region clipping and genuine mathematical singularities; do not indiscriminately fill every visible opening.
- Exercise periodic Schwarz-D/Neovius minimal surfaces, oscillatory high-frequency fields, thin shells, saddle/cone/sphere/torus, high-order and rational surfaces, plus 2D slider-dependent plotting regressions.

### Round 282 — Implicit plotting numerical stability
- Retain existing 3D implicit plot math and expression syntax while preventing missing triangles from prematurely rejected valid crossings in steep smooth level sets. Preserve bounded face/evaluation safeguards, nonfinite/pole rejection, existing drawing modes, and backwards-compatible JSON. Verification includes high-frequency periodic fields and the existing low-detail mesh repairs; no new UI controls requested.

### Round 283 — Moderate/high-detail implicit seam closure
- Extend the existing near-zero lattice tie-break retry beyond coarse meshes so that smooth periodic implicit surfaces such as `cos(x)+cos(y)+cos(z)=0` do not leave interior missing triangles at moderate or high non-limited mesh details.
- Keep the retry bounded and conditional: only for finite, unclipped implicit scenes with roundoff-level zero lattice samples, and only when the alternative mesh strictly reduces interior seams without a large face-count jump.
- Preserve existing pole/discontinuity behavior, explicit region openings, bounded evaluation/face limits, JSON compatibility, and current UI.

### Round 284 — Broad implicit mesh stress and scale-aware facet preservation
- Audit diverse smooth periodic, high-frequency, algebraic, thin-shell, singular, transcendental and discontinuous 3D implicit fields across multiple mesh resolutions. Classify edges on the drawing bounds, singularities/poles and face-limited incomplete renders separately from unintended interior mesh gaps.
- Preserve genuinely small nondegenerate implicit triangles when a level set approaches a sample vertex; a world-space absolute area cutoff must not silently delete them. Apply the adaptive threshold only to implicit surfaces with nonzero edges, preserving ordinary triangles and non-implicit plotting paths.
- Keep finite evaluations, pole rejection, region constraints, cooperative cancellation and face budgets unchanged. Test in real Chromium, retain backwards-compatible formulas/JSON, update the bilingual guide and quality report.

### Round 289 — unnamed 2D Algebra constructors (verified existing capability)

- Confirmed the existing 2D Algebra input accepts `segment(a,b)` and other supported case-insensitive constructors without an assignment prefix; the model supplies the configured automatic name.
- Existing explicit `s = Segment(a,b)` syntax remains unchanged. No parser or production-model modification was required.
- Added browser and Node compatibility regressions covering naming conventions, live dependencies, rollback, JSON, and undo/redo. This records an already implemented capability, **not a new outstanding requirement**.

### Round 290 — 2D Algebra unnamed-creation audit
- Audit the complete 2D Algebra input creation registry (not only `Segment` or constructor case handling). Named and unnamed forms must converge on the same object model, references and undo/history.
- Add automatic, referenceable slider identifiers for `Slider(...)` and automatic point names for `(x,y)`; retain `Name = Slider(...)` and `Name = (x,y)` unchanged.
- Ensure diagram morphisms accept `Name = Morphism(...)` as well as unnamed `Morphism(...)` without creating a second diagram system.
- A rejected slider must not leave partial document state; retain stable object identities and JSON compatibility.
- Named function definitions `f(x) = expr` and the separate plot-entry workflow retain their existing syntax and semantics; this change does not redesign plotting.

### Round 292 — transformation support for non-point geometry (verified)
- Preserve the existing five 2D transformation constructors for point operands and extend reliable shape fidelity across segments/vectors/lines/rays, circles, polygonal outlines, conics, Bézier curves, splines (open/closed), and freehand strokes.
- Image of an ordinary free stroke must no longer silently disappear. An image of a spline must track the visible smooth curve rather than its control polygon. Retain two-point legacy spline incidence at tiny scales.
- Keep analytic line/circle roles for affine transformations, existing names and references, dynamic dependencies, JSON compatibility, and inversion discontinuity guards. Do not imply generic 2D plot, text or diagram transformation support.

### Round 293 — 2D object editing shortcuts
- Add Ctrl/Cmd+C, V, X, D and A for 2D object copy, paste, cut, duplicate and select all, plus existing Delete/Backspace and Undo/Redo. Preserve textbox and modal keyboard semantics.
- Copy dependent constructions with their defining geometry; paste must assign fresh IDs/names, preserve internal references, remain independently editable, and be atomic on errors. Cut includes descendants to avoid silently losing dependent constructions.
- Keep clipboard ephemeral in the editor tab, without changing JSON schema or taking over OS clipboard.

### Round 294 — Object clipboard usability and compatibility
- Keep current 2D in-tab clipboard, selection, cut, duplicate, undo/redo, and geometry dependencies.
- Support Ctrl/Cmd+Shift+V paste in place; successive regular pastes get increasing offsets without in-place pastes advancing the counter.
- Provide selected/dependency counts in copy, cut and paste feedback.
- Preserve conventional editable-field and toolbar focus shortcut handling. Escape clears 2D selection.
- Validate complete clipboard reference closure and reject malformed/external/forward references atomically.
- Correct constant-coordinate Algebra point offsets without modifying symbolic coordinate expressions.

### Round 295 — object editing consistency (verified)
- `Ctrl/Cmd+D` duplicates the active 2D selection without overwriting the independent in-tab Copy/Cut clipboard or advancing its paste-offset counter.
- Document Undo/Redo must reconcile Recently Deleted entries for 2D, slider and 3D deletion/restoration so stale Restore actions do not remain after Undo.
- Preserve existing Select All semantics (all 2D objects including hidden) and ephemeral in-tab clipboard (not persisted on reload); no OS clipboard or JSON-schema changes.

### Tutorial information architecture — bilingual task paths (2026-11-22)
- Keep the canonical end-user guide at `mathillustrator/tutorial.html` and retain its existing section IDs and full technical reference material.
- Organize the sidebar into understandable task groups, with a direct chapter link for every published section (including construction expressions, semantic expressions, completion, sliders and fills).
- Provide four prominent, bilingual entry paths for geometry, Algebra, plotting and saving/export; preserve the existing no-example-gallery decision.
- Keep navigation accessible, with visible keyboard focus and responsive layouts; do not change editor code, mathematical semantics or persistence.

### Current 3D mesh-detail limit
The supported Mesh detail range is **8–96**. Older project JSON with integer detail 97–128 remains importable; on validation its detail is normalized to 96. Out-of-range and malformed settings remain invalid. This supersedes the historical 8–128 development entry above; it does not change the existing surface budgets or rendering modes.

### Numerical stability — angle measurement, complex division, and strict-region clipping
- Measure angles from finite nonzero rays independently of their lengths, including existing constructions whose parent coordinates become microscopic. Retain small nonzero angles when the available floating-point coordinates resolve them; an actual zero-length ray remains undefined. The initial construction-admission limit is unchanged.
- Complex division must preserve representable finite quotients in the tested extreme-magnitude cases without treating division by zero as defined. Preserve ordinary arithmetic, syntax and project schema.
- Strict-region clipping must interpolate finite opposite-sign condition values without overflow in their difference. Preserve strict inequality semantics and the existing mesh limits.

### Conservative source cleanup and verification maintenance
- Remove provably unused private implementation details and duplicate translation entries without changing public module exports, construction semantics, project schema, rendering/export behavior or numerical budgets.
- Retired automatic morphism routing remains readable in saved projects but must render exactly as Direct; verify the behavior instead of requiring disabled source branches to remain.
- Isolated Chromium fixtures must load the current source dependency graph, preserve distinct module URL identities, reject missing dependencies, and inspect raw exports without historical text substitutions. Preserve the existing verification profiles and frozen inventory; distinguish isolated browser results from actual HTTP/hosted verification.

- Implicit scalar coloring now includes per-object Color scheme and Resolution controls placed below the drawing-region controls and immediately above the appearance grid, using the latest incremental overlay as the required future baseline.

- 2D and 3D complex domain coloring share Phase + contour lines (dyadic modulus levels), Phase + checkerboard (logarithmic modulus and argument sectors), and Phase sectors (12 equal sectors), while retaining all prior palettes, defaults, and JSON compatibility. Finite complex components must produce finite RGB channels even when their modulus overflows.

### Plot naming and validation consistency
- Shared 2D/3D naming conventions and name validation; unique names within each scene, consistent mathematical component notation, Drawing region, palette ordering, lock state and accessibility labels in both languages.
- All eight approved scalar palettes, with zero-anchored diverging colors and exact sign coloring. Legacy Heat map remains readable without changing its appearance.
- Both raster plot modes use the same 32–1536 resolution range and 1536² pixel ceiling independently of the curve budget. Overridden/inapplicable controls must not be editable; saved palette choices survive toggles and history. Opacity spans 0–1 in 2D and 3D. Distinct width/density/coordinate limits remain intentional. A solid 2D complex raster would discard all complex information, so no Single color option is added there.
- Maintain table-driven browser checks of plot modes, range state, localization, locking, validation, history and import; validate applicable fields and schema compatibility.

- 2D and 3D plot Properties share region, parameter-range, vector-option, palette, color/opacity/width, name and lock control builders. Both omit the visible Drawing region heading, retain its accessible group name, and separate region and appearance controls with shared whitespace; complete parameter ranges commit atomically with Enter. Retain semantic construction expressions (distinct from component editing) and dimension-specific numerical limits.

- Rendering controls follow region bounds in implicit and complex plots: Color scheme, then Resolution where applicable, then color selection and appearance; retain the heading-free presentation and existing applicability rules.
