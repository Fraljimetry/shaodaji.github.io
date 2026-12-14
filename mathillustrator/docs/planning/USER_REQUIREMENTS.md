# MathIllustrator — requirements and scope

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

Historical text, IDs, order and statuses are dated evidence, not a backlog. Current user decisions supersede earlier plans.

- **Active scope:** maintain existing 2D geometry, semantic constructions, diagrams, 2D/3D plotting, 2D sliders, bilingual UI, mobile interaction and supported export/import workflows. Preserve native JSON v1, visual defaults (mesh off, lighting enabled), local-first operation and mathematical correctness.
- **Completed or partial:** [features.json](features.json) defines current capabilities and limits; historical Pending/Design statuses do not imply gaps.
- **Superseded/retired:** preset/toolkit visibility selectors, automatic morphism routing/label avoidance, raw TikZ/PGF, placeholder PDF/Asymptote/video exports and obsolete filename/UI requirements. Do not revive them in maintenance. Tutorial example links remain postponed.
- **Deferred to possible specialized software:** generalized 3D parameterization, broad mathematical subsystems, global layout and timeline authoring. No commitment; general CAS/PDE solving remains out of scope.
- **Active verification and defect work:** [KNOWN_ISSUES.md](../quality/KNOWN_ISSUES.md), [ROADMAP.md](ROADMAP.md). Preserve original requirements/tests; update status in current records, not historical acceptance. See [current acceptance ledger](../quality/PROGRESS.md).


## Current product contracts

[CONTRACTS.md](../quality/CONTRACTS.md) is the detailed implementation contract; preserve all approved glyphs and dimension-specific behavior. Basic precedes Geometry; spatial Basic includes Camera, Move and Slider (no canvas sliders); geometry subsections reorder/collapse. Properties start Name, Label format, Label; new labels default LaTeX; legacy formats retained. Keep compact 2D/3D shared UI, 2D Grid/Axes/Label in one row and 3D Grid/Axes/Label/Cube in two columns, row-major, independent dimension label visibility, dimension-specific Auto Pan / Move (2D) and Auto Camera / Move (3D), shared Selection preview preference, shared plotting presets and dimension-specific numeric limits. Mesh off, fixed lighting, planar-only layer controls, shared three-dot menus, inclusive object counts, bilingual search, independent copied slider bindings, intentional lack of spatial Cut, undefined geometry suppression and recovery. Preserve numerical precision, locked-object inspectability and JSON compatibility.

Full original requirement IDs, user wording and historical decisions: the historical archive `docs/history/quality-history-through-cp214.tar.xz` (original paths inside archive).

Round 1218 creation defaults: only points and measurement annotations receive automatic display labels. Other eligible objects remain manually labelable. Saved labels and diagram text are preserved.
