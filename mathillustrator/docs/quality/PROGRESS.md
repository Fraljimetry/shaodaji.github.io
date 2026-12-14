# Acceptance ledger — CP214 + local handoff

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

**44 complete / 14 partial / 2 pending (73.3%).** No package status changed during documentation compaction. COMPLETE means the previously accepted local scope, not global certification.

| Package | Status | Evidence or remaining requirement |
|---|---|---|
| 01A Source recovery | COMPLETE | Original recovered baseline: 1,083 files, integrity and SHA-256 verified. |
| 01B Recoverable checkpoint | COMPLETE | Recoverable checkpoint; exact reconstruction verified. |
| 01C Regression inventory | COMPLETE | Structural inventory completed; historical behavioral reconciliation remains in 12B/12D. |
| 01D Browser infrastructure | PARTIAL | Actual Firefox/WebKit installation and execution; browser DNS/policy blockers. |
| 01E Deterministic fixtures | COMPLETE | Deterministic fixed seeds and independent family streams; 2,232 initial executions. |
| 02A Settings alignment | COMPLETE | Shared grid and aligned controls; bilingual local Chromium verification. |
| 02B Properties alignment | COMPLETE | 726 planar and 586 spatial inspector configurations; supported type matrices. |
| 02C Typography | COMPLETE | 1,020 geometry captions, 1,752 shell/toolbar assertions; measured autocomplete typography. |
| 02D Toolbar layout | COMPLETE | Equivalent toolbar typography, containment and mobile action targets verified locally. |
| 02E Responsive overflow | COMPLETE | Chromium responsive inspector/settings/modal containment; other engines separate. |
| 03A Geometry capabilities | COMPLETE | CP174: 45 planar types, 49 spatial families and 294 transform combinations. |
| 03B Plot capabilities | COMPLETE | CP84: ten plot modes, shared presets and 34 bilingual mode/range cases. |
| 03C Appearance | COMPLETE | CP168/171: all 49 spatial and 45 planar families; applicable rendered appearance. |
| 03D Shared components | COMPLETE | CP165 shared controls and transactions; dimension-specific adapters preserved. |
| 03E Justified dimensional differences | COMPLETE | CP162 operation classification; spatial Cut intentionally unsupported. |
| 04A Mixed selection | COMPLETE | Typed mixed selection, stale inspector guards and dimension reset. |
| 04B Multiple sliders | COMPLETE | Supported multi-slider selection, locking, deletion and restoration; no spatial canvas sliders. |
| 04C Clipboard | COMPLETE | CP85–87 independent slider cloning, formula remapping and atomic rollback. |
| 04D Bulk operations | COMPLETE | Live applicability, inherited locks and shared semantic bulk styles. |
| 04E Atomic dependency restoration | COMPLETE | Staged mixed restoration, collision guards and atomic history. |
| 05A Dependency graph | COMPLETE | Graph validation, forward/reverse consistency and bounded deep traversal. |
| 05B Undefined recovery | COMPLETE | Planar/spatial undefined states, dependent suppression and recovery; strict validation retained. |
| 05C Precision | COMPLETE | Supported numerical kernel: scale-sensitive inversion, intersections and finite-domain guards. |
| 05D Invariants | COMPLETE | CP177: 310,000 seeded properties; 1,400 spatial relation configurations at seven scales. |
| 05E Degeneracy | COMPLETE | CP180: six solid families at five scales; degeneracy and recovery verified. |
| 06A Projection/clipping | COMPLETE | CP102: finite extreme bounds, near-plane clipping and actual SVG/solid picking. |
| 06B Transparency | PARTIAL | Bounded depth splitting passes; dense fallback and raster seams unresolved. |
| 06C Occlusion | PARTIAL | Opaque triangle point/segment oracle passes; general occlusion and full scene pixels outstanding. |
| 06D Mathematical labels | COMPLETE | CP103–105: native/TeX labels, measured ink bounds, hidden/empty recovery and placement. |
| 06E Export fidelity | COMPLETE | CP103–105: SVG, raster, JSON and semantic tikz-cd, local export matrices and actual TeX. |
| 07A Constrained dragging | COMPLETE | Scale-safe intrinsic sphere-ray dragging and ordinary Chromium gestures. |
| 07B Snapping | COMPLETE | Scale-relative snapping and three-plane grid/preview-commit verification. |
| 07C Group movement | COMPLETE | CP108–111 group drag, inherited locks, shared anchor deduplication and history. |
| 07D Pointer lifecycle | COMPLETE | CP111 local mouse/CDP cancellation, blur rollback and interruption lifecycle. |
| 07E Undo/redo | COMPLETE | CP111 local history: 1,000 mixed edits/undo/redo and 80-entry eviction. |
| 08A Chromium | COMPLETE | CP75: 138/138 registered Chromium workflows; later cumulative matrix remains 12B. |
| 08B Firefox | PENDING | Actual Firefox run required; no Chromium substitution. |
| 08C WebKit | PENDING | Actual WebKit run required; no Chromium substitution. |
| 08D Mobile gestures | PARTIAL | Chromium CDP touch and synthetic tests pass; physical-device evidence outstanding. |
| 08E Viewport/device compatibility | PARTIAL | Full viewport matrix, real keyboard and other engines outstanding. |
| 09A Scene lifecycle | COMPLETE | CP114: 20 camera orbits, 40 switches, 12×120 imports and export resource accounting. |
| 09B Storage | PARTIAL | Conflict simulation passes; actual same-origin two-tab run blocked (exit 2). |
| 09C Malformed input | COMPLETE | CP115–117 malformed import atomicity, collision/quota rejection and 100 competing writers. |
| 09D Interruptions | PARTIAL | Gallery race and pagehide simulation pass; actual navigation/BFCache outstanding. |
| 09E Long-running operation | PARTIAL | Short churn passed; successful 30-minute sessions required. |
| 10A Benchmarks | COMPLETE | Reproducible cold/warm local workloads and installed-frame latency; full paint separate. |
| 10B Large scenes | COMPLETE | CP144: 10,000 planar boundary, 1,000 spatial objects and concurrent sliders. |
| 10C Recomputation | COMPLETE | CP147: 24 cached/cold wide-graph cases; deep/wide dependency tests retained. |
| 10D Rendering optimization | PARTIAL | CP214 oracle and microbenchmark passed; full-frame budget and R212/R213 raster discrepancy open. |
| 10E Memory | PARTIAL | Bounded caches and short post-GC samples pass; extended memory evidence required. |
| 11A Duplication | COMPLETE | CP212: shared controls, snapshots, arithmetic, caching and clipboard; dimension adapters retained. |
| 11B Obsolete code | COMPLETE | Conservative module audit, legacy compatibility and shipped examples. |
| 11C Localization | COMPLETE | CP213: 37 localization tests and 5 Chromium workflows; cross-engine acceptance separate. |
| 11D Bilingual tutorial | COMPLETE | CP212: all 19 tutorial chapters reviewed; bilingual examples/navigation verified locally. |
| 11E Mathematical reference | COMPLETE | CP132 numeric reference, bilingual tables, case and built-in variable semantics. |
| 12A Full Node regression | COMPLETE | CP211: full Node 1,457/1,457, 310 modules; later changes require final rerun. |
| 12B Browser matrix | PARTIAL | Actual complete browser matrix required. |
| 12C Stress suite | PARTIAL | Final cumulative gate and stress evidence required. |
| 12D Issue reconciliation | PARTIAL | Reconcile actual failures and explicitly approved limitations; no new scope. |
| 12E Final overlay | PARTIAL | Exact CP186 reconstruction verified; original R949 unavailable; hosted matching release not certified. |

For executable closure requirements see [FINAL_LOCAL_ACCEPTANCE.md](FINAL_LOCAL_ACCEPTANCE.md). For evidence see [VERIFICATION.md](VERIFICATION.md).
the historical archive `docs/history/quality-history-through-cp214.tar.xz` (original paths inside archive).
