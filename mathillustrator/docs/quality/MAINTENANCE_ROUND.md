# Round 1218 — Maintenance round

Round 1218 is the canonical project round for all maintenance work through RIC05, including this documentation reconciliation. The recovered development closeout explicitly records Round 1217 on 2026-12-12. The R1210 regression filename is not the final development round. Round 1218 groups the subsequent unnumbered maintenance work, including the final pre-handoff campaigns. See the [historical chronology](../history/CHRONOLOGY.md) for provenance and unresolved gaps.

| Internal maintenance work | Disposition |
|---|---|
| PB07, LA07, GLC07, Palette Alignment, FGC14 and AR08 | Post-R1217 campaign records; internal identifiers, not separately numbered project rounds. |
| Slider/autorotation activation order and dense rendering starvation | Repair reported in supplied baseline; prior focused Chromium evidence only. |
| Default labels | Points and measurement annotations labeled by default; others remain manually labelable. |
| Startup integrity repair | Consistent dependency URLs; missing-export failure simulations. |
| RIC01–RIC05 | Release gate, deterministic asset versioning, release manifest, hosted checks, adversarial verification and cleanup. |
| Documentation reconciliation | Current round metadata and living documentation updated without renumbering historical evidence. |

All rows belong to the same project round. RIC identifiers and other internal batch identifiers are not project rounds. The content-derived `release-manifest.json` release token is a cache identity, not an ordinal round number; never manually synchronize it to 1218. Native JSON schema version 1 is separate as well.

Historical identifiers (including R515/R501 metadata, CP214, legacy Cuts and test filenames) retain their original provenance. The current round supersedes their use as current release names, not their historical evidence. New maintenance batches do not increment the project round individually. Advance the project round only when a distinct round is explicitly opened.

Development work is closed. Hosted deployment recovery, native HTTP browser startup, full regression, extended memory stability and Firefox/WebKit/physical mobile certification remain unverified. See [verification](VERIFICATION.md) and [issues](ISSUES.md). No deployment is implied by this round number.

### Mobile layout maintenance (ML01–ML06)

The reconstructed incremental delivery improves portrait header packing, canvas controls and footer, drawer headings, property touch controls and dialog bounds. It preserves the existing round and regenerates deterministic runtime URLs and the release manifest. Fresh evidence: Chromium compact header/control matrix 22/22, existing responsive matrix 32/32, simulated visual viewport and mobile export tests passed. These are emulated checks, not physical-device certification. Earlier working copies and their detailed test evidence were unavailable during reconstruction; no claim of identical reconstruction or full regression is made.

### Comprehensive mobile maintenance (ML07–ML16)

The second mobile campaign remains in Round 1218 and is incremental to the delivered ML01–ML06 overlay. ML07–ML08 address visual-viewport-aware expression suggestions and mathematical keyboard configuration; ML09 adds a pointer-capture reproduction test without a speculative runtime repair; ML10–ML11 address slider targets and keyboard-constrained drawer scrolling; ML12–ML13 address collapsible documentation navigation and responsive reference controls; ML14 adjusts viewport lifecycle handling; ML15 bounds the mobile recovery banner. ML16 checks the accumulated source tree and records the verification limitations.

Fresh ML16 evidence: source syntax (67 JavaScript modules and 566 Python files), 79 targeted Node tests, four schema/startup contract tests, stale-module rejection and fresh graph linking (62 modules), three simulated keyboard hint cases, slider target layout and six keyboard-constrained drawer cases completed with zero exit status. The mobile documentation index and reference layout suites reached four cases and five pages respectively before the bounded run timed out. These suites are incomplete. The release asset validator reports zero stale files and a matching 96-file manifest. No baseline files are missing relative to the original archive plus delivered overlay.

Native iPhone keyboard and touch behavior, Firefox/WebKit, native HTTP startup, hosted recovery, full regression and extended memory stability remain uncertified. Spatial Fixed Angle is excluded. The ML09 pointer-capture issue is unconfirmed and remains a reproduction candidate. The campaign's planned implementation batches are closed, not a claim of complete mobile certification. No deployment or commit was performed.
