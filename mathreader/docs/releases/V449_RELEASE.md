# MathReader v449 — bounded Structure geometry hardening

## Defect and change

Native PDF.js rows with unusually many fragments caused Structure typography `Math.min(...items)`/`Math.max(...items)` to throw `RangeError` and interrupt detection. Replace spreads with a linear-time bounded accumulator, explicitly handling nonfinite x/width and preserving normal positions/nonnegative widths. Browser source cache key v449.

## Evidence and scope

- Red/green: `tests/structure_row_bounds_v449_regression.js` failed on v448 (bounded helper absent); now covers 160,000 fragments and malformed/negative widths.
- Focused Node: row bounds, v448 index integrity, v442 dense geometry, maintenance/assembly, equation progress, two-column navigation. Relevant syntax checks passed.
- Chromium navigation-race and Settings scripts completed on changed source, including mocked PDF/model cases.
- v448 ZIP lacked independently reviewed original-PDF corpus/navigation manifest. A historical PDF was located in the Library but its bytes could not be materialized. No original-PDF accuracy/click-navigation certification.
- No live Texify inference/model or human-approved formula-crop transcripts: real OCR accuracy INCOMPLETE.
- Two historical export checks lack external evidence and remain INCOMPLETE; pinned PDF.js assets for original-PDF P0/P1 were unavailable locally.

## Release interpretation

Targeted crash prevention, not full real-document acceptance of Results, Equations, Structure, Bibliography, TOC, OCR or cross-references. Synthetic/mock browser tests are not genuine production-PDF or Texify accuracy evidence. Full V5 counts require a completed report; interrupted `.partial` reports remain incomplete.

## Full verification follow-up

Initial complete V5 run enumerated 154 checks and found stale exact-version assertions in `export_preferences_v397_regression.js` and `formula_ocr_lazy_regression.js` after the cache-key bump. Updated both, reran independently without failures, then repeated full V5 on corrected files. Two historical export evidence cases remain INCOMPLETE, not PASS.
