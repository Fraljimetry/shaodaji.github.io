# MathReader v442 — Structure geometry reliability

## Confirmed red/green defects

- Native two-column classification used `Math.max(...leftYs)` and similar spreads. A synthetic 320,000-fragment page threw `RangeError: Maximum call stack size exceeded`. Use bounded-memory linear extrema scans.
- Typography-detected `ratio: null` or `ratio: ''` falsely became measured page-top `0`. Reject missing ratios; preserve numeric zero.
- Native heading location likewise ignores rows without numeric coordinates instead of coercing missing `ratio` to zero.

## Evidence and scope

Three targeted failures red on v441/green on v442; v426 real text-layer replay retained. Dense fixture is synthetic, not PDF certification. Manual positions and authored native non-top destinations remain authoritative. V5 unchanged; original-PDF navigation/model OCR require reviewed inputs.
