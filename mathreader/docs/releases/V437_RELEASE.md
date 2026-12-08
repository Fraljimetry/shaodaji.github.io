# MathReader v437 — OCR envelope consistency sweep

Baseline: uploaded full v436 with V5. Changed-only website-root overlay; no Git commits.

## Synthetic model-output failures and fixes

- Multi-regex envelope collection matched `$...$` inside `$$...$$`, duplicating aligned subformulas. Reserve nonoverlapping source intervals, longest display delimiters first; unwrapped LaTeX unchanged.
- Collector and downstream row formatter deleted consecutive identical math blocks/rows, which may be valid. Remove duplicate filtering at both stages; still suppress blank rows.

`tests/formula_ocr_envelope_v437_regression.js` covers all three fixes and negative controls. Deterministic source-string replay, not Texify inference, character-level correctness or original-PDF detection/navigation acceptance. Bilingual Tutorial emphasizes manual line review; delivery includes results/limitations. Uploaded package lacks original 41-PDF corpus and independently reviewed Texify evidence.

## V5 final local verification

Patched v437 full run: **140 checks; 138 PASS, 0 FAIL, 2 INCOMPLETE** (`full_text_exports_v400.py`, `seven_export_evidence_v401.py`: missing historical export assets, explicitly skipped). All JS, available Python/Chromium, V5 self-tests and bounded stress checks completed without failures. Not original-PDF/Texify accuracy certification. Initial diagnosis had stale v436 assertions and 55-second self-test timeout; corrected assertions and 180-second browser/self-test allowance passed final full run.
