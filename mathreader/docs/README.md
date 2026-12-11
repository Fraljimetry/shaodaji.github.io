# MathReader documentation

The `mathreader/` root contains the application and [regression policy](../REGRESSION.md). v414 relocated documentation by topic only. By v436: local-column equation tags, v419 manual Structure alongside embedded bookmarks, v418 numbering and v417 nonblocking OCR fixes.

## Where to look

| Area | Folder | Key documents |
|---|---|---|
| Permanent subtle-defect review and recent regression evidence | [REGRESSION.md](../REGRESSION.md) | Mandatory adversarial checks for **every** fix/regression; v436–v415 findings and preserved regression history |
| OCR recognition | [ocr/recognition](ocr/recognition/) | [Recognition audit v384](ocr/recognition/OCR_AUDIT_v384.md.gz), [historical audit v394](ocr/recognition/OCR_HISTORICAL_v394.md.gz), [appendix Results v395](ocr/recognition/OCR_APPENDIX_RESULTS_v395.md.gz) |
| OCR controls and navigation | [ocr/navigation](ocr/navigation/) | [Navigation v386](ocr/navigation/OCR_NAVIGATION_v386.md.gz), [context menu v390](ocr/navigation/OCR_CONTEXT_MENU_v390.md.gz) |
| OCR cache and evidence | [ocr/persistence](ocr/persistence/) | [Identity/cache v391](ocr/persistence/OCR_CACHE_v391.md.gz), [reload evidence v404](ocr/persistence/OCR_EVIDENCE_REOPEN_v404.md.gz) |
| Exports | [exports](exports/) | [Raw exports v393](exports/OCR_RAW_EXPORT_v393.md.gz), [coverage v400](exports/EXPORT_COVERAGE_v400.md.gz) |
| Comprehensive audits | [audits](audits/) | [Full v405 audit](audits/MATHREADER_FULL_AUDIT_v405.md.gz) |
| User workflows / feature notes | [features](features/) | [Appendix equation manual operation](features/MANUAL_APPENDIX_EQUATIONS_v405.md.gz) |
| Release manifests | [releases](releases/) | [v436](releases/V436_RELEASE.md.gz), [v435](releases/V435_RELEASE.md.gz), [v434](releases/V434_RELEASE.md.gz), [v433](releases/V433_RELEASE.md.gz), [v432](releases/V432_RELEASE.md.gz), [v431](releases/V431_RELEASE.md.gz), [v430](releases/V430_RELEASE.md.gz), [v429](releases/V429_RELEASE.md.gz), [v428](releases/V428_RELEASE.md), [v427](releases/V427_RELEASE.md.gz), [v426](releases/V426_RELEASE.md.gz), [v425](releases/V425_RELEASE.md.gz), [v424](releases/V424_RELEASE.md.gz), [v423](releases/V423_RELEASE.md.gz), [v422](releases/V422_RELEASE.md.gz), [v421](releases/V421_RELEASE.md.gz), [v420](releases/V420_RELEASE.md.gz), [v419](releases/V419_PATCH_MANIFEST.md.gz), [v418](releases/V418_RELEASE.md.gz), [v417](releases/V417_RELEASE.md.gz), [v416](releases/V416_RELEASE.md.gz), [v415](releases/V415_PATCH_MANIFEST.md.gz), [v414](releases/V414_PATCH_MANIFEST.md.gz), [v405](releases/V405_PATCH_MANIFEST.md.gz), [v384](releases/v384_RELEASE.md.gz) |
| Regression automation | [`../regression_tools/`](../regression_tools/) | [`README.md`](../regression_tools/README.md), [`P0_ACCEPTANCE.md`](../regression_tools/P0_ACCEPTANCE.md) |
| Regression results and machine evidence | [`../regression/`](../regression/) | JSON reports, and [`RESULTS_AUDIT_v408.md`](../regression/RESULTS_AUDIT_v408.md) beside its JSON |
| JavaScript subsystem layout | [`../js/README.md`](../js/README.md) | Module boundaries and maintenance notes |

## Regression history

The former 395 KB `REGRESSION.md` is archived in **original source order**; filenames indicate primary scope, not all versions (later addenda).

- [v374–v404 primary notes](regression/history/v374-v404.md.gz) — post-release audits, OCR/export and patch history (including v392–v404).
- [v352–v371 notes](regression/history/v352-v371.md.gz) — audits, P0/P1 acceptance policy, formula regression and infrastructure (also v374-related material elsewhere).
- [v343–v351 notes](regression/history/v343-v351.md.gz) — code organization, formula OCR lifecycle, precision and navigation.
- [v339–v342 notes](regression/history/v339-v342.md.gz) — earlier detector and import/export regressions.
- [Earlier records and later addenda](regression/history/legacy-and-followups.md.gz) — v338 records plus subsequently appended v347 and v361–v400 developments.
- [v401–v402 addenda](regression/history/v401-v402-addenda.md.gz) — export and equation-margin OCR persistence observations.

Historical partitions use gzip; extract a copy outside the project to read them. The archive and unchanged v414–v405 entries reconstruct the original byte-for-byte. [`layout.json`](layout.json) records hashes/ranges; [`../tests/docs_layout_regression.py`](../tests/docs_layout_regression.py) verifies them.

## File conventions and safe migration

- Before any code fix or regression release, apply the **mandatory subtle-defect review** at the top of [`../REGRESSION.md`](../REGRESSION.md); record adversarial cases and honest verification boundaries.
- Record behavioral/verification findings in `../REGRESSION.md`; periodically archive older records by topic/history. Never replace evidence with success summaries.
- Use topic folders for operational notes, versioned manifests in `releases/` and JSON measurements beside the corpus in `../regression/`; avoid files for every minor test run.
- Historical manifest paths (e.g. `mathreader/OCR_*.md`) reflect the **original patch layout**; use this map for current links. Runtime/CDN paths were unchanged.
- **Update distribution (v419+):** back up the folder or use version control, then extract changed-only ZIP paths under `mathreader/` at its parent directory. Preserve untouched files. The v418 complete-folder ZIP is historical.
- **v414 documentation-only patch:** after applying `mathreader_v414_docs_reorganization_patch.zip` to an existing tree, run `python .\mathreader\docs\apply_moves.py` from the parent to remove verified root duplicates. ZIP overlays cannot delete files.

- [v433: General prose wrapping and narrow-sidebar typography](releases/V433_RELEASE.md.gz)
- [v432: Content Detection and advanced settings](releases/V432_RELEASE.md.gz)
- [v431: two-column and fuzzy search reliability](releases/V431_RELEASE.md.gz)
- [v430: November 11 Formula OCR feedback and tutorial refresh](releases/V430_RELEASE.md.gz)
- [v429: Extreme Formula OCR quality and bounded local retry](releases/V429_RELEASE.md.gz)
- [v421: Two-column Structure, Results and Bibliography](releases/V421_RELEASE.md.gz)

Historical relocated documents also use gzip; their original hashes remain in layout.json.
