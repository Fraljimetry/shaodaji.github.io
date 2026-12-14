# Historical chronology and round reconciliation

Current project round: **1218 (maintenance)**. Next distinct round: **1219**. This chronology combines surviving archive reports, active regression filenames, and recovered handoff/conversation records. It is not a claim that every historical round was accepted or delivered. Original archival bytes remain untouched. Dates below refer to recorded handoffs or report dates, not independently verified deployment dates.

## Recovered milestones

| Original identifier | Recorded milestone / disposition | Evidence basis |
|---|---|---|
| Cuts 02–25 (2026-11-12) | Early releases v0.3.0–v0.26.0; individual scopes in the cut index. Do not equate cut numbers with subsequent round numbers. | `release-history.zip`, `INDEX.md` |
| Round 16 | Properties inspector layout; legacy package inventory, distinct numbering context from Cut 25. | `manifest.json` legacy metadata; `quality/package-files.json` |
| R19–182 | Geometry, plotting, diagrams, UI, internationalization and local hardening. Individual test/report evidence survives, not a complete release ledger. R51Q glyph work is a recorded sub-round. | `round-evidence.json`, `round-reports.zip`, Nov 14 handoff |
| R183–332 | Regression evidence survives; no continuous delivery chain established. | Round evidence index |
| R333–347 (Nov 27) | 3D color controls and rotation; R335 atlas, R337 audit endpoint (runtime R335), R338 color range, R339 rotation, R340 speed controls, R341 hover-dependent speed extension. | Nov 27 recovered handoffs |
| R347→390 / 392 (Dec 1) | Recovered cumulative R390 overlay; application version R392 separately reported. Not full certification. R393 verification not accepted; R394 targeted parity checks passed without production changes. | Dec 1 recovered handoffs |
| R395→399→407 (Dec 2) | Surface contrast and mobile interaction work; R407 cumulative delivery from R395. | Dec 2 recovered handoffs |
| R416, R427→430 (Dec 3) | Color/mesh appearance; angle glyph; mobile layout and controls. R430 delivery recorded; later planned rounds not inferred from the plan. | Dec 3 recovered handoffs |
| R432→433 (Dec 4) | Label audit and delivered overlay. | `ROUND433_LABEL_AUDIT.md`, Dec 4 handoff |
| R434–461 (Dec 5) | Performance campaign; delivered R461. Rejected experiments R441 and R442 are preserved as experiments. | Archived reports; user-confirmed R461 handoff |
| R462–465 | Complex constructions and overlap audit. | Archived reports; user-confirmed phase range |
| R466–485 | Mobile compatibility and interaction campaign. | Archived reports; user-confirmed phase range |
| R486–501 | Cleanup and cumulative verification; complete R501 archive became later runtime baseline. | Archived reports; user-confirmed phase range |
| R502–507 | Phase A documentation/history maintenance; R503–507 no runtime changes per R508 report. | R508 report; user-confirmed phase range |
| R508–515 (Dec 6–7) | Phase B local verification, historical contracts, Firefox/WebKit/HTTP and recovery. R515 report records delivery baseline R501 at that time; later R501→515 overlay established delivered R515. Full certification remained open. | CP214 historical archive; Dec 7 user handoff |
| R516–519 (Dec 8) | Delivered cumulative R515→519 overlay. | Dec 8 recovered handoff |
| R520–527 (Dec 9) | R520 3D-cap removal recorded; R519→527 overlay delivered. | Dec 9 handoff `Pasted text(20261209-051445).txt` |
| R527→641 (Dec 9) | Spatial glyph integration and development checkpoint; 53-file overlay, not full acceptance. | `Pasted text(20261209-064948).txt`; Dec 9 handoff |
| R641→658 (Dec 9) | Delivered 41-entry overlay, authoritative checkpoint. | `Pasted text(20261209-073303).txt` |
| R658→690→699 (Dec 9) | Consolidation checkpoint R690 (57-file overlay), then R699 post-programmable checkpoint. | Dec 9 recovered handoffs |
| R700–822 | Partial evidence in tests; intermediate delivery chain not established. | Round evidence index |
| R822→826, R829→851 (Dec 10) | Glyphs/sphere intersection/toolbar; shared 2D/3D Properties campaign, 31-file R851 overlay. Full regression outstanding. | Dec 10 handoffs |
| R852–949 | Test evidence survives; original R949 archive unavailable. R949 recorded as the baseline for V2 audit checkpoints. | `quality/ISSUES.md`, V2 recovered handoffs |
| V2 CP31, CP60; V3; V4 CP211–214 | Independent audit checkpoint namespace. CP214 handoff ledger: 44 complete, 14 partial, 2 pending. Do not convert CP numbers into project rounds. | CP214 archive and current acceptance ledger; Dec 10–11 handoffs |
| R1017, R1018, R1020 (Dec 11) | Delivered ST06/M06/GC06 checkpoints; R1020 is recorded as delivered at that handoff. | `Pasted text(20261211-052919).txt` |
| R1023, R1039 (Dec 11) | R1023 runtime candidate, historical cache tokens R1022/R1017; later R1039 delivered verification/cleanup overlay from R1036. | Dec 11 recovered handoffs |
| R1079 (Dec 12) | Delivered development round; runtime cache token R1078 is not the delivery round. | `Pasted text(20261212-000553).txt` |
| R1144–1147 (Dec 12) | Delivered development checkpoints, with R1148 scheduled next. | `Pasted text(20261212-054530).txt` |
| R1148–1166 (Dec 12) | GC01–GC06 campaign; R1147→1166 overlay reported. Full regression and mobile/cross-browser verification incomplete. This GC namespace is contextual, not globally unique. | Dec 12 recovered handoff |
| R1167–1214 | Regression evidence includes R1197, R1208–1210 projection oracles. Exact intermediate delivery chain not recovered; R1210 is the highest numbered regression filename, not the last project round. | Round evidence index |
| R1215–1217 (Dec 12) | Final mathematical correctness, performance/stability and consolidation batches. R1217 explicitly closed the campaign; no source changes in final batch, full regression incomplete. | Dec 12 recovered closeout and user maintenance handoff |
| **R1218 (Dec 13 onward)** | **Single maintenance round:** subsequent PB07, LA07, GLC07, Palette Alignment, FGC14, AR08; slider/autorotation and dense rendering repairs; label policy; startup integrity; RIC01–05; chronology reconciliation. No separate ordinal for each batch. | Dec 13 recovered campaign handoffs and current maintenance record |

## Numbering conflicts and policy

- R1211 was a premature assignment from the highest surviving numbered regression. It is superseded as a maintenance label by R1218; it does not establish any historical R1211 work. Historical R1211–1214 remain unresolved.
- R515 in the uploaded documentation is a historical development record, not the current runtime. The original R515 report's R501 delivery baseline describes an earlier state than the later delivered R515 overlay.
- R390/R392, R1023/R1022 and R1079/R1078 illustrate why application/cache labels and delivered rounds must be recorded separately. Do not overwrite historical identifiers with the current release token.
- The latest complete source archive and cumulative RIC overlay are the current source basis. Historical handoff claims do not establish byte-exact reconstruction of unavailable intermediate overlays. Delivered source, current development, and actual hosted deployment are separate statuses.
- Cuts, checkpoint families, campaign/batch identifiers and schema versions are separate namespaces. Do not renumber them as project rounds. Keep the original reports and test names intact.
- The [round evidence index](round-evidence.json) enumerates directly identifiable report and regression filenames and records the hashes of the three surviving historical archives. It is a discovery index, not proof of release or acceptance. Missing round numbers are not automatically unused or completed.

## Remaining gaps

The full overlay chain, detailed chronology for every intermediate round, exact dates and acceptance states for many historical steps, and byte-level reconstruction of R949 are unavailable. The recovered conversation/handoff evidence is distinct from the surviving archive evidence. A future recovered archive or handoff may refine the chronology; it must not silently change original archival records or invent missing milestones. The current maintenance grouping is a numbering reconciliation, not hosted certification.
