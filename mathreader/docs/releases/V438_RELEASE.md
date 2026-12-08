# MathReader v438 — reading navigation concurrency and return integrity

Baseline: authoritative uploaded v436 + v437 overlay. Changed-only website-root ZIP; no Git commits.

## Reproduced defects and fixes

1. **Back/reading-trail race:** shared async `suppressReadingHistory` could drop newer independent locations. Pass `recordHistory: false` only to the return request; ordinary navigation records independently.
2. **Stale landing cues:** overtaken Back/trail clicks could cue after newer navigation or PDF switches. Require matching source document, source key and navigation serial.
3. **Cross-paper return:** confirmed-bibliography return popped its path when `goToLocation` silently aborted after superseding navigation/document switch. Consume only on matching request serial and source paper; preserve interrupted returns.

History layout, v437 OCR improvements, local persistence and index schemas preserved; bilingual Tutorial updated. `tests/reading_trail_race_v438_regression.js` adds deterministic production-function races; cross-paper regression extends return options. Synthetic state/control tests, not real PDF navigation evidence.

## V5 full verification

Patched v438: **141 checks: 139 PASS, 0 FAIL, 2 INCOMPLETE** (82 JS, 39 Python, plus syntax/inventory and V5 reliability). `full_text_exports_v400.py` and `seven_export_evidence_v401.py` lack external historical export assets. Repeated performance/reliability gate passed. Browser coverage: local fixtures and controlled scenarios only. No original-PDF Structure/equation or genuine Texify certification without reviewed original-paper/model evidence.
