# Round 466 — Overlapping selection

Baseline: uploaded Round 461 archive; development Round 465 audit. Delivered version remains 461.

Reproduction: create coincident A and B, select B normally, Ctrl-click to cycle to A, then drag. Before correction B moved to (1.6666666666666667, 1.25) while A remained at (0,0). After correction A moves, B remains stationary, hover previews A and Undo restores both.

Move-mode plain pointer hits prefer the primary selected movable object only while it remains a visible eligible hit; modifier picking and construction tools preserve original ranking. Double-click drag now uses effective lock and expression checks, consistent with ordinary drag. Entry cache key updated. Auto-pan picking unchanged.

Verification: app syntax passed; 7 selection/picking unit tests passed; Chromium overlap reproduction and undo passed, including hover assertion; existing universal picking passed at 1440 and 1024 pixels. Full Node regression attempted but timed out without final summary. Firefox, Safari, physical touch, locked/expressed overlap and freehand-specific overlap scenarios not separately browser-tested. No performance claim. No overlay delivered.
