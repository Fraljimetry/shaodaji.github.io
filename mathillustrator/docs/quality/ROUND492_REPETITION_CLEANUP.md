# Round 492 — Repetition cleanup

Baseline: Round 491 working tree; cumulative overlay target: Round 485.

Consolidated the identical Cut15/current touch regression (AST equality excluding module docstrings) and shared project-save parsing for the five other passing scripts. Both touch entry points remain. No application source changes. Net reduction: 7,313 bytes before reports, including existing CRLF line endings.

Verification: seven Chromium script invocations exited zero (Cut15, current touch, Cut04 pointer, Cut05, current naming, Round35, Round17 UI refinements). Python syntax 361/361; JavaScript syntax 42/42; CRLF-aware git diff --check exit 0. Full Node and release gate not rerun.

Reverted candidate changes in eight failing scripts (color swatches: default stroke; Cut02: object count; Cut05 list: hidden row; edges: polygon count; numeric compact: polygon-sides locator timeout; palette sections: section order; Round33: default stroke; tool palette: subgroup names) and two scripts without completed results (Round32 dynamic label and Round44 diagram layout). Baseline failures have not been independently established in this round. These scripts remain byte-identical to the pre-round state. No claim of exhaustive repetition elimination or full acceptance.

Remaining exact duplicate functions include small helpers with different fixture dependencies or unverified callers; leave them intact until their regressions can be established. Do not remove historical evidence or merge independent assertions solely to reduce repetition.
