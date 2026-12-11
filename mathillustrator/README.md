# MathIllustrator

Local-first static-browser mathematical illustration editor: semantic 2D/3D geometry, plots, diagrams, restricted programmable construction, bilingual UI, mathematical labels, native JSON projects and supported SVG/raster/TikZ-cd interchange. Not a general CAS. MathReader is independent.

- [User tutorial](tutorial.html) — usage and examples.
- [Documentation index](docs/INDEX.md) — contracts, architecture, capabilities and historical archive.
- [Acceptance ledger](docs/quality/PROGRESS.md) — current candidate CP214 + local verification handoff, 44/60 packages complete; final release not certified.
- [Local acceptance](docs/quality/FINAL_LOCAL_ACCEPTANCE.md) — actual browser matrix, endurance and remaining checks.

Use the current release gate (`python mathillustrator/tests/verification/release_gate.py --help` from the workspace root). Do not substitute browsers or weaken assertions. For a complete source distribution, extract into a fresh directory; do not merge it over an older tree. For incremental overlays, check preimage hashes before replacing or retiring files. Preserve native JSON v1 and approved product behavior. No automatic deployment.

Repository layout: `src/` runtime modules; `assets/`, `vendor/`, `examples/` runtime resources; `docs/` living contracts and historical records; `tests/` regression suites and verification tooling. See [test organization](tests/README.md). Historical README text is archived verbatim in `docs/history/quality-history-through-cp214.tar.xz`.
