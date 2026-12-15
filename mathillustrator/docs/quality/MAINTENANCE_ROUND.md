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

### ML18 — Mobile Properties formula caret navigation

The reported long implicit-surface formula clips its closing delimiters in the single-line Properties editor. Focused mobile formula fields now expose start, left, right and end caret controls, preserving the existing input, draft and commit contract. Touch taps are handled without relying solely on synthesized clicks. Desktop layout and mathematical schemas are unchanged. Fresh evidence: 26 targeted Node tests and one isolated Chromium CDP touch scenario (390px viewport, implicit surface, caret navigation, append and commit) passed; deterministic runtime URLs and manifest validated. The initial touch fixture encountered a transient autosave toast from the isolated document; waiting for it to clear allowed hit-tested taps. Native iPhone keyboard, selection menu, hosted deployment and full regression remain unverified. No commit or deployment.

### ML19–ML28 — Mobile editing follow-up

The follow-up extends caret navigation to construction, plot and Algebra inputs, adds symbol insertion and an expandable multiline editor, and improves suggestion placement and keyboard viewport recovery. The spatial construction regression now checks preservation of anchors when changing construction planes, rather than requiring cancellation. These are internal maintenance batches within Round 1218.

Bounded Node regression covered all 383 test files in disjoint groups: 1,910 tests, 1,908 passed and two failed. The two failures (`implicit_color_range.test.mjs` and `maintenance_dc04.test.mjs`) were also reproduced against the original archive. Group 6 timed out as a 40-file group but completed in four 10-file groups with zero failures. Full regression is therefore executed, not passing. Native iPhone, Firefox/WebKit, hosted recovery, native HTTP startup and extended stability remain unverified. No deployment or commit was performed.

### ML29 — Compact mobile expression controls

The default focused expression toolbar now occupies two rows rather than three. Start/left/right/end remain immediately accessible; Edit formula directly opens the multiline draft editor, and the symbol shortcuts are optional through the ± toggle. The wrapped preview is optional through the ≡ control. All visible toolbar buttons have a 44px minimum width and height. Shared touch activation preserves focus. No expression grammar, native JSON or desktop input contract changes.

Fresh Chromium evidence: six compact toolbar layout cases (320×640, 390×844, 844×390, English and Chinese) passed with a 100px Algebra toolbar height, no horizontal overflow and direct editor access. The existing construction/plot/Algebra symbol tests (3 cases), Properties touch and multiline commit tests (2 suites), and keyboard suggestion tests (6 cases) passed. Two caret/symbol unit tests, modified runtime module syntax and deterministic asset validation passed. Native keyboard/physical iPhone acceptance and full post-ML29 regression remain pending. ML30–ML31 remain open. No overlay, commit or deployment.

### ML30 — Keyboard-safe multiline formula editor

The modal follows the actual visual viewport rectangle (including offset), without changing the workspace's visible-bottom contract. Its viewport listeners are attached only while editing and removed on close. The modal now provides its own start/left/right/end caret controls and optional mathematical shortcuts, using the existing selection-aware operations. Cancel restores the original selection as well as the draft; Apply retains the existing input/commit contract. The short-wide layout places default tools and actions side by side; controls have minimum 44×44px targets. Pinch zoom is not compensated at non-unit scales.

Fresh verification: six Chromium modal layout/touch cases (320×640, 390×844, 844×390; English and Chinese; simulated visible heights 245, 330, 180px with nonzero offsets), six compact toolbar cases, six keyboard suggestion cases, the existing Properties multiline editing/commit scenario, six Node caret/viewport tests, JavaScript syntax, and deterministic asset/96-file manifest validation passed. The modal test checks actual hit targets, no horizontal overflow, symbol insertion and cancel selection recovery. Native iPhone keyboard, real IME/panning, WebKit/Firefox, and full post-ML30 regression remain pending. ML31 is the final integrated visual/usability audit. No overlay, commit or deployment.

### ML31 — Integrated mobile usability audit

All three final Chromium suites exited zero: six compact-toolbar layouts, six multiline-dialog layout/touch cases and six keyboard-constrained suggestion cases. Tested portrait widths of 320 and 390px and landscape width of 844px, including a simulated 180px visible landscape height for the dialog. The modal and toolbar suites cover English and Chinese; the suggestion suite covers viewport offsets and Algebra/command fields. Modal tests check minimum target dimensions, hit testing, symbol insertion and cancellation with caret selection restoration. This evidence does not certify native keyboard behavior or visual appearance on physical devices. Expanded shortcut layout at extreme viewport sizes remains a potential usability risk; no speculative runtime change was made. Full post-ML30 regression, native iPhone acceptance and Firefox/WebKit remain outstanding. ML29–ML31 implementation and focused emulated verification are closed with these limitations. No commit or deployment.
