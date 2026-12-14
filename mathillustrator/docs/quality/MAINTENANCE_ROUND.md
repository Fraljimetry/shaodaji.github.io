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
