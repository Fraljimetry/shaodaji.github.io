# MathIllustrator documentation index

Current product scope: reliable general-purpose mathematical illustration. Rounds 503–507 reconcile documentation; Round 508 completes bounded local-profile verification; R509–515 address the remaining verification queue where the environment permits. Runtime and delivered baseline remain Round 501.

## Living references

1. [manifest.json](manifest.json): development/delivery versions, source entry points and contracts.
2. [features.json](planning/features.json): current implementation scope and limits.
3. [KNOWN_ISSUES.md](quality/KNOWN_ISSUES.md) and [ROADMAP.md](planning/ROADMAP.md): active maintenance and verification work. Historical sections are not current commitments.
4. [CURRENT_ARCHITECTURE.md](architecture/CURRENT_ARCHITECTURE.md) and [project-v1.schema.json](schemas/project-v1.schema.json): module ownership and saved-project contract.
5. [Tutorial](../tutorial.html): user-facing instructions. [USER_REQUIREMENTS.md](planning/USER_REQUIREMENTS.md): current disposition and original requirements.
6. [Round 508 verification](quality/ROUND508_LOCAL_VERIFICATION.md): latest runtime evidence; all local-profile checks passed in bounded batches. [Round 515 closeout](quality/ROUND515_MAINTENANCE_CLOSEOUT.md): maintenance status and outstanding obligations. [Round 501 verification](quality/ROUND501_FINAL_VERIFICATION.md): original delivery evidence. [REGRESSION_POLICY.md](quality/REGRESSION_POLICY.md), [regression-cases.json](quality/regression-cases.json), [performance.json](quality/performance.json) and [TEST_REPORT_CURRENT.md](quality/TEST_REPORT_CURRENT.md) retain prior evidence; their historical results do not establish current acceptance.
7. [Historical archive](history/INDEX.md) and [extended tutorial](reference/tutorial-extended.html): historical reference, not current truth.

## Verification and file lifecycle

Use `tests/verification/release_gate.py` (Quick, Local, Release) and its protected `baseline_inventory.json` for current verification. Preserve existing assertions, distinguish blocked or incomplete checks, and verify actual hosting/browser/device behavior separately. The Round 16 `quality/package-files.json` is historical evidence, not proof of current-tree integrity. `python mathillustrator/tests/manage_history.py archive-verify` verifies the immutable archive only. Legacy live verification, prune/restore and archived-suite staging are blocked for the current release. No archive or historical source was changed.

Keep living files concise, preserve historical evidence, and deliver only changed/new website-root-relative paths against the latest delivered version. No feature expansion or speculative refactoring is an active commitment.

## Recent historical milestones

Cut 07 introduced full control/feature inventory and improved document-boundary and import constraints; Cut 11 added label wrapping, world/viewport fitting, high-precision coordinate display, anchor indexing and plot-resolution safety; Cut 25 added opt-in `scene-crossings` routing across at most 48 drawable arrows. Their exact reports and tests are in [history/INDEX.md](history/INDEX.md); archive members remain available for historical inspection; legacy automated restoration is disabled for the current tree.

- Concise bilingual user guide: `../tutorial.html`; old extended guide (historical): `reference/tutorial-extended.html`
- Local math label renderer and license: `../src/math_labels.mjs`, `../vendor/MATHJAX-LICENSE.txt`; UI localization: `../src/i18n.mjs`

- **[Living user requirements and acceptance gates](planning/USER_REQUIREMENTS.md):** one growing record of every request, implementation status, design gates and small-round policy.
