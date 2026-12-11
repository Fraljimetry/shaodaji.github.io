# V2 issue register

| ID | Finding | Status |
|---|---|---|
| V2-001 | Plot detail used dimension-specific selectors and unequal tracks | Fixed in recovered checkpoint; expanded Chromium regression passed |
| V2-002 | Spatial Plotting checkboxes moved out of #settings-3d; their compact styling remained scoped to obsolete parent, and nowrap risks narrow-column overflow | Fixed in V2: equal tracks, flexible text, aligned checkbox rows; verified in 24 spatial Chromium combinations |
| V2-003 | Forced checkbox click failed during expanded alignment regression | Normal actionability-checked pointer click used; rerun passed; no product defect established from forced click alone |
| V2-004 | Firefox and WebKit executable paths absent | Blocked; no engine fallback |
| V2-005 | Full Node suite previously timed out | Resolved for checkpoint 52 production source by 286 disjoint successful Node shards; 1293/1293 tests, no skips or failures |
| V2-006 | Many historical browser workflows unclassified/unregistered | Structural inventory complete; behavioral reconciliation outstanding |
| V2-007 | Plotting alignment check excluded from compatibility matrix | Fixed; also registered shared Settings and docked Properties, 58 portable workflows total; gate self-tests passed |
| V2-008 | Translated aria-label values invalidated Snap/Show CSS grid selectors, moving the third Chinese checkbox to a second row | Fixed by stable data-settings-group; accessible names remain translated; both dimensions/languages verified |
| V2-009 | Compact Settings fields outside Plotting retained 30px mobile heights; numeric selector specificity also overrode initial mobile fix | Fixed for compact selector and numeric groups; 44px measured in Chromium at 390/320px |
| V2-010 | Historical Properties browser test expected removed floating controls (#properties-undock) | Reconciled to explicit permanently docked product contract; pointer, keyboard, Escape, legacy preferences, responsive, localization, scene export tests retained or adapted; Chromium passed |
| V2-011 | Historical spatial Properties matrix used obsolete appearance selectors and was omitted from the release gate | Reconciled with current shared stroke and multi-slot appearance components, preserving original layout assertions; 370 Chromium checks passed; registered for local/release and explicit Firefox/WebKit runs |
| V2-012 | Planar inspector regression lacked six supported types and release-gate registration | Closed at Chromium layout scope: validated supplemental fixture; all 45 types and 726 states passed, registered for portable gate |
| V2-013 | Expanded spatial matrix exceeded execution window due to repeated cross-process row selection | Batched existing inspector selection and DOM measurement; 586 checks passed, original layout assertions retained; virtual-list navigation remains independently tested |
| V2-014 | Seven English planar geometry captions overflowed their grid buttons at minimum desktop panel width | Fixed by shared caption max-width and overflow-wrap; 1,020 visible geometry tool checks passed in Chromium; other engines outstanding |
| V2-015 | Non-geometry tool modules and shell lacked a unified rendered typography/containment regression | Added portable matrix; Chromium 1,752 assertions passed; no new production defect established; other engines pending |
| V2-016 | Mobile expression fields grew to 16px while autocomplete rows retained desktop 11/12px typography | Fixed: shared measured-input font inheritance and 44px mobile suggestion rows, 40 rendered configurations and historical dropdown regression passed |
| V2-017 | Mobile drawer capture handler consumed Escape before the open object menu or nested input control could handle it | Fixed: active menu/dialog/completion/search/IME takes priority; outer drawer closes only after inner controls. Sixteen shared UI configurations passed, including mobile layered Escape paths |
| V2-018 | Historical extended touch layout run interrupted after 14 successful configurations; concurrent Plotting alignment rerun also interrupted | Incomplete execution, not evidence of product failure; rerun separately during 02E |
| V2-019 | Spatial whole-shape toolbar candidates copied source appearance but UI defaults overwrote color, opacity and width; Algebra omitted appearance copy | Fixed shared explicit-style copy and default merge; six transformation kinds verified in Node, pointer and Algebra dilation with history in Chromium |
| V2-020 | i18n imported under two distinct browser URLs (round933 and round943) | Canonicalized property-control dependency to round943; module graph tests pass |
| V2-021 | Bulk width exposed for planar points; closed curves and spatial vector width omitted; plots-only spatial bulk edit could crash | Fixed in semantic selection and bulk editing; Chromium workflow exited zero |
| V2-022 | Historical plot matrix expected disabled text fields and standalone spatial lock buttons | Reconciled with read-only fields and shared action menu; reported assertion completion but clean process exit unverified |

| V2-023 | Inherited locks bypassed by planar bulk edits; stale single-object controls could edit after mixed selection changes | Fixed; selection-lock-safety Chromium regression exited zero |
| V2-024 | Multiple sliders lacked typed mixed selection and atomic dependency-safe management | Fixed supported selection, lock, deletion and restore; mixed-slider clipboard deferred |
| V2-025 | Clipboard could retain source numeric caches, crash in plots-only spatial projects, or accept malformed identities | Fixed; targeted Node and actual keyboard workflows passed |
| V2-026 | Planar bulk point shape and line style missing despite individual support | Fixed shared role/applicability and default semantics; Node and Chromium passed |
| V2-027 | Retained Recently Deleted button could restore wrong index; removed planar formulas could bind unrelated replacement slider | Fixed entry identity and slider detachment; real Chromium undo/redo and cross-project tests passed |

| V2-028 | Implicit multiplication escaped planar slider dependency matching, including inherited locks and deletion | Fixed using shared longest-token plot lexer with complete slider namespace; Node and Chromium lock/deletion/undo passed |
| V2-029 | Spatial cache signatures conflated signed zero and nonfinite/undefined values | Fixed distinct JSON-shaped key encoding; direct versus cached resolution tests passed |
| V2-030 | Reciprocal normalization overflowed for subnormal spatial construction lengths | Fixed direct division in frame/polygon/circle/circumsphere kernels; regression at 1e-310 passed; underflow of area remains inherent to double precision |

| V2-031 | Sphere/circle chord products underflow and collapse nonzero intersections | Fixed square-root factors and radical-axis arithmetic; five-scale regression passed |
| V2-032 | Curved-solid orthogonality products underflow | Check unit directions; valid and invalid rims tested at five scales |
| V2-033 | Near-plane polygon duplicates exact boundary vertices | Emit boundary vertices once; both windings and Chromium SVG verified |

| V2-034 | Fully transparent plots consume sampling/face/stroke budgets and emit invisible export primitives | Fixed: skip rendering only; retain camera bounds and plot definitions. Node and actual Chromium SVG hide/restore passed |
| V2-035 | Invalid projected depth values can poison opaque face intersection arithmetic | Fixed: reject malformed/nonfinite depth and perspective eye-plane inputs; point and segment regressions passed |
| V2-036 | Shared label collision rectangles omit native left bearings and confuse text advance with ink width | Fixed: carry bearings and advance separately; four-corner containment, manual placement and Chromium label workflows passed |

| V2-037 | Image export freshness signature omitted projection, fixed bounds, mode and guide settings | Fixed; direct signature regression and actual delayed raster cancellation verified |
| V2-038 | Sphere pointer hit positions lost microscopic radii and branches; unbounded linear parameters could overflow | Fixed local normalized ray math and valid finite parameter/resolution check; five scales and real constrained drag verified |
| V2-039 | Absolute plane epsilon and squared distances flattened tiny spatial snapping geometry | Fixed relative membership, normalized edge projection and round-section arithmetic; five scales and actual three-plane snapping verified |

| V2-040 | Spatial rigid group preflight rebuilt the dependency graph and inherited-lock set per selected shape | Fixed shared preflight graph; 900-segment reference-read bound and real rigid group dragging passed |
| V2-041 | Canvas slider ignored a final pointerup without pointermove and could jump when grabbed off-center | Fixed common relative displacement calculation, exact stationary value, undo/redo and dependent recomputation; Chromium passed |
| V2-042 | Pending planar touch/pinch could consume document undo; cancelled contacts could restart pinch | Fixed cancellation-first history and suppression until contacts lift; cross-dimensional browser tests passed |

| V2-043 | Third-contact cancellation or off-canvas panel touch could rearm a pinch before surviving contacts lifted | Fixed suppression until lift; Chromium synthetic regression passed |
| V2-044 | Layout viewport resize without visualViewport resize retained obsolete keyboard-height CSS | Fixed window resize synchronization; simulated regression passed |
| V2-045 | Spatial browser-protocol touch cancellation had no permanent release-gate workflow | Registered Chromium-only CDP history test with explicit cancellation and recovery; gate self-tests passed |

| V2-046 | Failed download initiation leaks a temporary object URL and anchor | Fixed cleanup in finally; injected anchor-click failure verified in Chromium |
| V2-047 | Empty corrupt saved project treated as missing | Fixed null-versus-empty distinction; edit preserves original bytes and conflict pause |
| V2-048 | Older pending import can win after a newer file selection; rejected replacement reports success | Latest-request guard, immediate file input reset, success only on committed replacement; competing and malformed request regressions passed |

| V2-049 | Pagehide allows pending import and slider playback to survive lifecycle boundary | Fixed request invalidation, export cancellation, playback commit and save timer cleanup; synthetic lifecycle regression passed. Gallery supersession separately needs dedicated race coverage. |
| V2-050 | Repeated project churn test could observe previous project and imprecise heap measurements | Fixed identity wait and CDP post-GC heap measurement; registered local/release. |
| V2-051 | Projection benchmark lacked warm correctness checks and machine details | Added warm signature and zero-evaluation checks and CPU/memory metadata. |

| V2-052 | Large-scene regression lacked combined deep planar transform and maximum spatial geometry coverage | Added permanent 6,000/1,000-object kernel stress; browser stress remains open. |
| V2-053 | Planar resolver repeatedly walked transform ancestry, giving quadratic point-role cost | Memoized structural roles within resolver snapshot; coordinate and non-point regression passed; benchmark median 1684.75 to 7.82 ms. |
| V2-054 | Single bounded depth-sort run allocated unnecessary copied section and merge buffer | Native stable bounded sort with same yield boundary; exact projected geometry goldens retained; no material speedup established. |

| V2-055 | Locus samples could be stale during slider playback or after generation-only rollback | Fixed committed revision/generation ownership, transient bypass and strict sample bound; Chromium state probe passed. |
| V2-056 | Application duplicated shared plot artifact cache behavior; shared API discarded anchor metadata | Consolidated production lookup; preserved metadata and eviction behavior. |
| V2-057 | Diagram layout duplicated LRU and exposed mutable cached layout | Shared weighted cache and immutable results; deterministic eviction regression passed. |

| V2-058 | Dynamic planar clipboard notifications remain English in Chinese UI | Added exact count/name-preserving translation patterns and regressions. |
| V2-059 | Tutorial describes only one selected spatial slider and incorrectly claims planar dependent slider deletion is prohibited | Corrected bilingual instructions; dependency closure and existing spatial examples verified. |
| V2-060 | Tutorial conflates case-insensitive standard plotting symbols and case-sensitive custom slider names | Clarified both languages and verified actual numerical parser behavior. |

| V2-061 | Central sphere section radius rounded unnecessarily and propagated into transformed circles | Fixed exact central-section radius, prior targeted and cumulative Node evidence recovered |
| V2-062 | Recovery and cache browser scripts lacked affirmative gate marker | Fixed markers, prior Chromium gate execution passed |
| V2-063 | Historical visual-dependency browser workflow fails default stroke assertion | Resolved at Chromium scope: both background defaults and current SVG hook class verified; original authored color, dependency, history, hook and JSON assertions passed; now registered for all engines |
| V2-064 | True multitab test exited zero when navigation blocked | Fixed blocked branch exit 2; actual cross-tab workflow remains blocked by browser policy |

| V2-065 | Gallery startup supersession lacked direct regression | Added controlled fetch/query race probe: four Chromium scenarios passed; actual navigation/BFCache remains open |

## CP60 remaining acceptance
The authoritative 60-package ledger is PROGRESS.md: every PARTIAL/PENDING entry remains actionable. In particular, do not equate scoped fixes in this issue register with closure of their parent packages. Full browser matrix, actual multi-tab and gallery navigation/BFCache, native devices, extended endurance, hosted acceptance, and independent original-baseline replay remain outstanding.

V3-CP75: historical spatial coordinate regression reconciled to shared expression editor with independent resolver checks; dense camera fixture corrected to retain visible labels while preserving workload. Both passed. Remaining other-engine and physical-device limitations unchanged.

CP100–102: finite extreme camera bounds and near-plane interpolation overflow corrected; face picking rejects invalid coordinates and perspective eye-plane vertices. Five new analytic regressions include translucent crossing ordering and non-occlusion; 44 targeted Node tests, 4 Chromium workflows, JS 60/60, Python 488/488, gate self-tests 36/36 passed. Historical browser_round42_multisurface failed on obsolete Properties selector; exact translucent crossing compositing remains unsupported by painter ordering. 19 complete, 39 partial, 2 pending; no closures.

CP105: historical spatial export fixture incorrectly expected only point labels, excluding the distance measurement that is now rendered. Fixed exact expected label identities and measurement semantics; all 8 combinations passed. Retired general TikZ/PGF compilation fixture now compiles supported semantic tikz-cd, explicitly exits 2 if unavailable; actual EN/ZH compilation passed.

CP108: near-parallel circle snapping fixed and regression verified; historical Round27 Settings assertion unresolved.

CP126: historical Round213 raster checksum differs from current renderer at detail 48/yaw -38; visual correctness not established by hash difference; retain as failed pending reconciliation.

CP147: existing rendering-performance/paint and historical raster discrepancy remain unresolved; no new production defect observed in targeted scheduling and cache tests.

CP156: historical R27 obsolete intersection selector and blocked layout assertion superseded for interaction coverage by new current planar browser regression; historical combined test itself not certified. The current planar circle intersection and drag assertions passed.

| V3-CP165 | Retained color picker skipped restoring its original color after palette changes; slider palette used selected geometry lookup instead of slider lookup; shared choice/check rollback baselines did not track idle model synchronization | Fixed accepted-value synchronization and explicit slider scope. Node synchronized-control regression and actual Chromium node/slider picker restoration, rendered colors and pressed state verified. |
