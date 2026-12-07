# MathIllustrator — mathematical figure editor

MathIllustrator is a local-first, static-browser editor at `/mathillustrator/`, independent of MathReader. Its purpose is reliable general-purpose mathematical illustration, not a general CAS or specialized mathematical modelling environment.

## Current capabilities and limits

- Semantic 2D geometry, dependent constructions, restricted construction expressions, object hierarchy, clipboard, selection and history.
- Mathematical diagrams with direct/manual-bend morphisms, manually placed labels and restricted semantic `tikz-cd` interchange. Automatic morphism routing and label avoidance are retired.
- Five 2D plotting modes (explicit, parametric, implicit, vector field and complex domain coloring), live 2D slider parameters and playback; bounded 3D surfaces, vector fields and complex domain coloring, camera controls and rotation. 3D algebra expansion is deferred.
- Local MathJax SVG labels, bilingual interface, independent UI/canvas themes, adjustable panels and mobile editing. Physical devices and exhaustive accessibility remain unverified.
- Editable native JSON v1, SVG, PNG, JPEG and WebP; unsupported or incomplete image exports are refused. Raw TikZ/PGF and PDF/Asymptote/video placeholders are retired.

See the [user guide](tutorial.html), [feature catalog](docs/planning/features.json), [current architecture](docs/architecture/CURRENT_ARCHITECTURE.md), [known issues](docs/quality/KNOWN_ISSUES.md) and [maintenance roadmap](docs/planning/ROADMAP.md). The current runtime is Round 501; maintenance development is Round 515, with delivered version still Round 501. All 61 local-profile checks passed in bounded batches; the single-command gate was not rerun.

## Delivery and verification

Extract only the requested incremental ZIP at the website repository root, preserving `mathillustrator/...` paths. Do not apply older overlays or change MathReader. The supplied complete archive does not include the root website pages.

Use `python mathillustrator/tests/verification/release_gate.py --help` for the current verification profiles. The protected test inventory is `tests/verification/baseline_inventory.json`. See [Round 508 evidence](docs/quality/ROUND508_LOCAL_VERIFICATION.md) for the latest complete local-profile runtime verification, [Round 515 closeout](docs/quality/ROUND515_MAINTENANCE_CLOSEOUT.md) for the maintenance audit and remaining obligations, and [documentation index](docs/INDEX.md) for other references.

The Round 16 `docs/quality/package-files.json` is retained as historical evidence, not a live checksum inventory. Use `python mathillustrator/tests/manage_history.py archive-verify` for immutable archive integrity. Legacy live verification, prune/restore and archived-suite staging are unavailable for the current release; use the current release gate instead. No historical files were deleted or overwritten.

## Historical milestones

The following release-specific notes are retained for provenance. They describe their own versions, not current functionality or limits.

### Round 38: bounded 2D plotting (five modes)

In the plotting input selector, choose Function (`sin(x)`), Parametric (x=`cos(t)`, y=`sin(t)`, t-only parameter and t min/t max), Implicit (`x^2+y^2=1`), Vector field (X=`-y`, Y=`x`, adjustable arrow density and normalization), or Domain coloring (`z^2+1`, complex i and color schemes). These are locally evaluated, bounded numerical paths, vector arrows, and embedded-PNG colorings. New fields capture the visible canvas rectangle; edit their bounds atomically using Enter in Properties. All expression modes support pi/e, safe implicit multiplication and strict parsing. Complex singular/isolated zero contour topology is not certified. For accurate editing, retain JSON; SVG/raster export fails closed on plot-limit warnings. Legacy command data may remain importable, but programmatic constructions are not a documented user workflow. Technical constraints and verification appear in `docs/planning/USER_REQUIREMENTS.md` and `docs/quality/TEST_REPORT_CURRENT.md`.


### Round 39: plotting-only 3D foundation and 2D corrections

Use **Interface → 3D plotting mode** to switch between independently retained 2D objects and a separate 3D plot scene. In 3D, no geometry or diagram construction is available; the command selector offers function surfaces, parametric surfaces, implicit surfaces, and vector fields. The scene has explicit finite bounds, camera orbit/zoom, perspective/orthographic projection, reference cube, basic illumination, transparency and detail settings. 3D output is a bounded local **CPU-generated SVG projection**, not WebGL or a general 3D modeller. Very large scenes are deliberately refused when they exceed the face budget; validation and export must not claim incomplete results as valid.

Domain coloring now supports 32–1024 horizontal pixels (default 768), with per-object budget validation; large values may take noticeable time. Plotting budgets include 20k/40k/80k/250k/500k/1M. Exported editable JSON uses a local date-time suffix. Existing 2D documents and older shared `u=v` parametric expressions are preserved, and other tool icons remain unchanged except the explicitly requested Ray, Line and Line–circle intersections glyphs.

### Round 40: complex 3D domain coloring and 2D background layering

The 3D plotting selector includes **Domain coloring**. Input a complex function of `z`; selected-object Properties controls height (`|F(z)|` or `arg F(z)`), the color scheme, and finite x/y/z bounds through the existing redraw workflow. The CPU mesh uses 3D detail, face caps, and conservative branch-cut gaps. 2D domain-color rasters now render behind grid/axes and foreground objects, including exported SVG/raster guides. Preserve JSON for editable projects. See the bilingual tutorial and the quality report for boundaries and test provenance.

### Round 41: robust CPU 3D preview and mesh limits

Closed implicit surfaces use consistently connected marching-tetrahedron triangles; finite region intersections are triangle-clipped instead of dropping entire cells. Camera-normalized shading and mixed vector/face depth ordering improve SVG appearance without claiming a depth buffer. 3D preview is cancellable in short slices and paints in bounded DOM batches; changing the view or switching to 2D discards obsolete partial work. Each 3D scene is subject to 60,000 total function evaluations, 12,000 projected faces and 2,400 vector strokes. Incomplete scenes are marked and cannot be exported as SVG/raster, although JSON remains available. Leftward mouse orbit now rotates the graphic left. There is **no WebGL or GPU implementation**; complex transparency and sub-grid implicit components still have known limits. See the bilingual tutorial and Round 41 test report.


### Round 42: reliable mixed plots and 3D-specific preferences

A 3D scene can contain many saved objects, but at most **three are visible** at once; showing a fourth hides an earlier visible plot without deleting it. A shared camera region now spans the visible surfaces instead of interpreting all meshes through the first plot's bounds. The renderer distributes work fairly, adaptively reduces detail when an implicit mesh is unusually complex, and supports up to **96 mesh detail** for 3D domain-color bands. The scene budgets are **230,000 evaluations / 66,000 faces / 4,800 vectors**, with a **128 MiB estimated mesh-cache** ceiling. Incomplete or legacy unnormalized views cannot be misrepresented as full image exports. Densely overlapped transparent surfaces remain approximations because the CPU SVG renderer has no Z-buffer.

In 3D, 2D-only settings are hidden; dedicated camera, appearance, theme and raster-export controls remain. The 3D Properties object opacity field aligns with neighboring fields; duplicated canvas instructions were moved out of the interface. Default detail and the existing JSON format are preserved, and undo, JSON files and 2D drawings remain compatible. Browser-provided persistent storage quotas are unchanged; **Save JSON** is still the durable fallback for large projects. No icons or root-site files were altered.


### Round 46: compact color controls

3D surfaces and 2D/3D vector fields can use a red → purple → blue scale. World z determines surface color; vector magnitude determines arrow color even when normalized lengths are displayed. Single-color pickers and centered 10-color swatches remain available when the range is disabled. The 3D Properties pane uses a symmetric two-column color/opacity layout, and parametric bounds use a 2×2 grid. Fast 3D orbit controls responsive low-detail preview; Fix region separately persists the combined drawing bounds in project JSON. Historic JSON defaults remain visually unchanged; 3D domain phase colors remain the default. SVG/raster and JSON use the same generated appearance, subject to CPU/SVG mesh detail and painter ordering limits.

Round 195: 3D Interface offers Fix region next to Fast 3D orbit, preserving the combined 3D drawing bounds while adding plots. Existing projects default to automatic bounds. In 2D the first-row controls remain Auto Pan / Move and Selection preview; the 3D mode switch stays below.
