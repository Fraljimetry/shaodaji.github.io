# Rounds 509–510 — Historical contracts and Firefox

R509: all ten first failures from R492 reproduced on the current tree. All 48 runtime/asset files and the ten scripts plus browser_smoke.py are byte-identical to the uploaded R501 baseline. The last two reproductions used a 6.5 s locator timeout instead of the default; both target absent controls. Earlier broad batch timed out before those two completed.

| Historical script(s) | First-failure disposition |
| --- | --- |
| color_swatches_current, round33_visual_dependency | Canvas-dependent black/white defaults; dark startup uses white. |
| cut02 | Regular pentagon now includes five owned segment objects (8 total). |
| cut05_list | Old inline first-button action no longer represents the current menu; use explicit visibility action and Find mode. |
| edges | Desktop polygon closes at the first vertex; double-click is not completion. |
| numeric_compact_current | Global polygon-sides control retired; per-object side count and construction prompt remain. |
| palette_sections_current | Settings now include 3D section. |
| round32_dynamic_label | Raw TikZ/PGF export removed. |
| round44_diagram_layout | Automatic diagram label avoidance removed. |
| tool_palette_current | Seven geometry categories replace four. |

New `tests/browser_round509_current_contracts.py` exercises real current controls, both canvas palettes, red swatch, section/category identities, owned polygon sides, resize and exact undo/redo, hidden filter and Find, SVG export, retired controls and desktop polygon completion. Chromium exited 0 on the untouched R501 source and current tree. First candidate encountered a detached menu after automatic list scrolling; explicitly scrolling the row into view and allowing scroll events to settle resolved it. List scroll intentionally closes menus; ordinary-use immediate-scroll behavior remains worth checking if reproducible. Another candidate incorrectly assumed the touch-only Finish button was visible on desktop; corrected to first-vertex completion. No runtime change, historical test edits, or assertion weakening to pass old scripts. Remaining historical assertions not exhaustively migrated or certified.

R510: no system Firefox or installed Playwright Firefox. `python -m playwright install firefox` exited 1 (DNS EAI_AGAIN, Firefox 144.0.2/build 1497); `python tests/browser_round509_current_contracts.py --engine firefox` exited 1 (missing executable). Firefox runtime verification BLOCKED, not passed. The new test accepts an explicit engine and does not fall back. WebKit not attempted in this batch. Full release gate not rerun; R508 evidence remains scoped to its executed inventory.
