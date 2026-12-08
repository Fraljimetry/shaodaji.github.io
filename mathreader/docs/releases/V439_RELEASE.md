# MathReader v439 — equation identity, OCR/native cache isolation, PDF line robustness

Baseline: supplied v436 + v437/v438 overlays. Changed-only website-root ZIP; no Git commits.

## Reproduced defects and fixes

1. **Wrong equation page:** newer v386 geometry on another page excluded valid older v385 same-page evidence in repeated-number families. Restrict to intended page first, then prefer v386 geometry. Guard ambiguous cross-page recovery; manual edits still win.
2. **Manual OCR masked by native cache:** `pageTextLines()` returned cached lines before active/restored manual-page OCR. Give restored OCR priority, including previously cached native pages.
3. **Native-only probes contaminated by OCR:** cached manual OCR and active full-document OCR could replace native-only queries. Bypass both with a disposable cache, preserving OCR index lines afterward.
4. **Full-document OCR masked by native cache:** prioritize OCR evidence when switching to OCR-backed pages.
5. **Dense rows:** replace unbounded `Math.min/Math.max(...array)` spreads in line assembly with one-pass x bounds/height to avoid argument-limit errors on glyph-heavy rows.

`tests/equation_navigation_cache_v439_regression.js` runs production functions via VM: repeated labels, modern/legacy OCR coordinates, manual edits, cached native/manual text, full-document OCR activation and native-only retrieval. Synthetic deterministic tests, not original-PDF/Texify certification. Bilingual Tutorial explains navigation and repeated OCR label uncertainty; version/cache keys v439.

## Evidence

Full V5 post-change: **142 checks = 140 PASS, 0 FAIL, 2 INCOMPLETE** (83 JS, 39 Python/Chromium, plus syntax/inventory/self-tests). `full_text_exports_v400.py` and `seven_export_evidence_v401.py` lack original historical export assets; never mark missing-corpus checks PASS. Original-PDF navigation and genuine Texify require independent reviewed assets/model evidence.
