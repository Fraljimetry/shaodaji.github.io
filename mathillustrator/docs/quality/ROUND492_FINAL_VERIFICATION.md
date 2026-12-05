# Round 492 — Cumulative cleanup verification

Authoritative baseline: `mathillustrator(8).zip` (Round 485). The archive's 869 files matched the original Git baseline byte for byte. SHA-256: `45c4740c48b533b8b2f9561cf080fb50d383b6d6ef54df1acf2cbcd11e618a6d`.

Scope: Rounds 486–492. Seven runtime modules contain conservative redundant-check/calculation simplifications. All other changes are test utilities, three corrected historical browser contracts, a slider-test observation race correction, compacted JSON and documentation. No original files deleted. Compact JSON is less convenient for human inspection. No performance improvement claimed.

## Executed checks

- `python tests/verification/release_gate.py --profile local --output /tmp/mi493verify/gate.json`: exit 0, 61/61 PASS, 0 FAIL, 0 INCOMPLETE. Scoped local coverage, not hosted-release certification.
- JavaScript syntax 42/42; Python syntax 361/361; gate self-tests 29/29; Node regression 985/985 (no failures, cancellations, skips or todos); mathematical property trials 310,000/310,000; selected Chromium browser checks 51/51; performance/cache checks and catalog evidence PASS.
- Direct original-versus-final comparisons: 346,305 panel/layout plus 16,677 geometry/model/numerical cases, all equal. 60 changed JSON reports/fixtures match original tokens and parsed data.
- Supplemental Chromium checks: 25 browser scripts plus one differential export script, all successful on final execution. The initial Round 482 diagnostic could not find Playwright's bundled Chromium; explicit `MATHILLUSTRATOR_CHROMIUM=/usr/bin/chromium` retry exited 0. No application fallback or source change.
- Differential Chromium exports: geometry-demo, diagram-demo and gallery-enneper (mobile) had identical saved state, SVG bytes, PNG pixels and JSON output.
- Supplemental scripts include the six deduplicated glyph tests, three corrected historical tests, touch entry points, shared-helper callers and recent construction/mobile tests. All executed successfully.

## Pre-existing failures outside the local gate

Ten additional legacy scripts failed at the same assertion or locator on both exact Round 485 and Round 492. Candidate changes to these scripts were reverted in Round 492; their failures are not marked as passing.

| Script | Matching failure |
|---|---|
| browser_color_swatches_current.py | Default black stroke assertion |
| browser_cut02.py | Object count assertion |
| browser_cut05_list.py | Hidden row assertion |
| browser_edges.py | Polygon object count (3 versus 7) |
| browser_numeric_compact_current.py | Locator.evaluate timeout |
| browser_palette_sections_current.py | Settings section order assertion |
| browser_round32_dynamic_label.py | TikZ / PGF button locator timeout |
| browser_round33_visual_dependency.py | Default black stroke assertion |
| browser_round44_diagram_layout.py | Auto-diagram-labels locator timeout |
| browser_tool_palette_current.py | Construction subgroup names assertion |

These failures are demonstrated to predate the cleanup, not independently established as harmless or repaired. The 337 historical browser scripts and nine pending fixtures are not exhaustively certified by the selected gate and supplemental checks.

## Limits

Real HTTP smoke attempted but Chromium returned `net::ERR_BLOCKED_BY_ADMINISTRATOR` for localhost navigation. Hosted deployment, Firefox, WebKit/Safari, physical devices, actual native keyboard/sharing, battery consumption and long-duration device memory remain unverified. No overall exhaustive or hosted-release certification claimed.

The overlay is project-root-relative and contains only modified and new files; Python bytecode caches are excluded. Final package integrity, diff checking and exact replay are checked independently at delivery.
