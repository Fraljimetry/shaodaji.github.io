# Round 472 — Mobile constrained drag and snapping

Chromium CDP touchscreen emulation (390 × 844, DPR 2): segment-constrained drag stays on segment, clamps to endpoint; free-point drag respects 0.5 grid and cancelled drag restores original coordinates. New combined regression: `tests/browser_round472_473_mobile_selection.py`. Initial fixture rejected invalid point-only style on segment; fixed fixture, not runtime. No Round 472 runtime change. Combined selection/snapping Node tests: 23/23. Physical devices, other constraints and full regression not verified in this batch.
