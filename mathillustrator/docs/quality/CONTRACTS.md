# V2 implementation contracts

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

Original campaign plan and Round 949 handover are historical context; current approved contracts take precedence. Shared Plotting: two equal minmax(0,1fr) columns; Plot detail selector aligns with right lower field; equal control heights; mobile 44px target; spatial checkboxes use same column tracks, permit text wrapping, preserve order Mesh / Fast 3D orbit / Fix region. Verify actual rendered bounds in both languages and dimensions, independent panel resizing, focus, pointer interactions and page errors. Preserve individual labels, dimension-independent UI semantics, distinct mathematical parameters and approved glyphs. No artificial 2D/3D parity.

- Settings layout must use stable nonlocalized semantic identifiers, never translated accessible labels as structural CSS selectors. Snap has three equal tracks; Show has three equal tracks in 2D (Grid/Axes/Label in one row) and two in 3D (Grid/Axes, then Label/Cube). Label toggles geometry/arrow display labels without changing authored content or standalone text/diagram nodes; 2D and 3D persist independently. Auto navigation returns to Move after successful spatial toolbar construction when enabled (3D defaults off to preserve continuous creation; 2D retains its independent preference); Selection preview uses visible geometry hit tests without mutating the project. Accessible group labels remain localized. Preserve the historical compact Snap interval numeric width and readable label-placement selector.
- Compact Settings select and numeric editor pairs retain equal widths and aligned control bottoms; at mobile viewport/coarse pointer conditions their field heights are 44px. Small palette swatches and checkbox visuals retain their established specialized design.
- Properties remains permanently docked, including when loading old floating preferences; panel-only operations do not modify project data or scene history.

- Deterministic mathematical fixtures use fixed documented uint32 seeds, independent family RNG streams and repeatable case counts. Never discard a seed merely because it exposes a failure.

- Geometry toolbar captions must remain within their button grid track, including long unbroken words at minimum panel width. Top-level headings must be larger than subheadings, and equivalent heading/caption font signatures must match across dimensions; preserve approved names and glyphs.

- Basic and Diagrams tool captions and module headings share geometry toolbar typography; shell controls remain inside their application/canvas regions, mode labels do not overlap the action group, and mobile action targets retain 44px minimum dimensions.

- Autocomplete options inherit the live expression input font signature through the popup, maintain field-width alignment and preserve truncation for long suggestions; mobile rows have a minimum 44px touch height. Keyboard completion must not submit the expression.
- Escape must dismiss the innermost active interaction layer before the outer mobile drawer. Open object menus, dialogs, autocomplete and nonempty Find filters keep their existing Escape semantics. Composition Escape remains with the IME. An ordinary Escape after inner controls close dismisses the drawer.

## Spatial whole-shape transform appearance

Toolbar and programmable creation preserve the source shape's explicitly stored color, line width, opacity (including zero), fill color, fill flag and line pattern. Global defaults fill absent values only. Identity, labels, visibility and lock flags are not copied. Editing an existing transformation definition retains its own appearance. This extends the existing spatial candidate behavior; planar transformation appearance policy is unchanged.

Bulk appearance follows semantic point/curve roles, including transformed sources; locked objects excluded, spatial vector width bounded by its plot capability. Locked text controls may be read-only rather than disabled; no editable controls are permitted in locked inspectors.

- Planar bulk point/line choices share individual applicability; absent stored styles mean solid. Specialized freehand/morphism selectors and raster-only plots are excluded from generic line patterns. Inherited locks and stale selection controls must not permit unintended edits.
- Clipboard formula caches must be evaluated against the destination; malformed identities fail atomically. Explicitly selected sliders are independently cloned and copied formulas remapped; unselected references retain compatible destination bindings. Incompatible plot tokenization rejects atomically. Spatial Cut remains unsupported; planar Cut rejects sliders with spatial dependents.
- Recently Deleted callbacks identify snapshots rather than mutable row indices. External slider dependencies detach on slider deletion or project replacement; self-contained deleted slider snapshots may restore with their own formulas. Restore failure does not consume the trash entry. Mixed restoration is staged and rejects spatial input-name/ID collisions with sliders before committing.

### Mathematical checkpoint 19 contracts
Plot slider dependencies must match the evaluator's longest-token grammar, including implicit products, and use the complete slider namespace while respecting independent plot variables. Spatial resolution-cache keys preserve signed zero, nonfinite numbers and undefined states in JSON-shaped inputs. Normalize finite nonzero subnormal construction lengths by direct division, not multiplication by an overflowing reciprocal. These changes do not extend representable area/volume ranges or authorize stale planar caches.

### Checkpoints 20–22
Preserve scale-relative chord lengths and radical offsets within representable coordinate ranges; check curved-solid perpendicularity on normalized axes; clip polygon crossings strictly across the near plane and retain existing exact boundary vertices once.

### Checkpoints 23–25
Effective plot opacity zero suppresses projection/sampling and SVG primitives but never changes the plot definition, editable state or camera bounds. Opaque face clipping consumes finite projected coordinates and valid perspective eye depths only. Preserve the existing translucent construction guide policy and approximate painter ordering. Native label rectangles use left/right ink bearings and text advance separately; manual placement remains unchanged; automatic labels retain deterministic priority and TeX uses its measured SVG width.

### Checkpoints 26–28
Asynchronous raster export freshness includes camera projection, fixed-region configuration and guide/mode settings as well as revision, generation, viewport and abort token. Constrained sphere dragging selects an intrinsic unit direction in sphere-local coordinates, never by subtracting rounded global hit positions; invalid or unrepresentable linear parameters are rejected before returning to the editor. Snapping uses relative roundoff for plane membership, a normalized edge projection and scale-normalized round sections; off-plane microscopic geometry must not be flattened. No model coordinates or approved glyphs are altered solely for snapping.

### Checkpoints 29–31
Rigid spatial group translation computes one dependency graph and one lock closure per preflight; shared literal anchors move exactly once, and any invalid/locked target rejects the entire plan. Canvas slider pointermove and pointerup share a relative-to-press value calculation, preserving exact starting value at zero displacement. A pending construction tap or active pinch is cancelled before history navigation in either dimension; cancelled fingers cannot restart a pinch until all contacts lift. No-op gestures must not discard redo.

Cancelled pinch contact sets cannot rearm until all tracked contacts lift, including third-contact cancellation and interruption from outside the drawing. Mobile visible-height constraints refresh on layout and visual viewport resizing; pinch zoom must not masquerade as a keyboard.

Checkpoint 43: structural point-role memoization is scoped to a resolver snapshot; newly created resolvers must reflect edited geometry. Point-image and non-point-image semantics remain distinct. Bounded depth sorting retains stable equal-depth ordering and cooperative yield boundary.

Checkpoint 46: locus cache is scoped to committed generation and revision, with transient geometry never stored or retrieved as committed samples. Plot artifact content, anchor and budget state remain together. Diagram layout cached results are immutable and bounded; whitespace and route dimensions are unchanged.

CP147: cache hits must preserve result identity for irrelevant scalar edits, while scalar namespace changes and undefined/recovered dynamic inputs match fresh resolution. Canceled projection tasks cannot publish a partial frame; final warm projection must match synchronous output and preserve evaluation/cache budgets.

Planar live slider recovery: formula-backed coordinates and measurements may be null only when the declared formula is numerically undefined at the current slider value. No stale cache is permitted. Malformed formulas, missing references and cycles remain invalid. Dependent drawing is suppressed until recovery. Strict recalculation remains the default model API; live editor and clipboard restoration opt into recovery.

CP212: Mixed spatial geometry/plots/explicit sliders support copy and duplicate, with independent copied slider names and remapped formulas. Shared controls and clipboard capture retain dimension-specific validation and rendering adapters.

Creation defaults: only free/constructed points and measurement annotations receive automatic display labels. Other eligible objects remain manually labelable; existing saved labels and diagram text remain unchanged. Geometry stays at 43 planar and 53 spatial tools.
