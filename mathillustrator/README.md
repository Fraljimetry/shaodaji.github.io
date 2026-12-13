# MathIllustrator

Local-first static-browser mathematical illustration editor: semantic 2D/3D geometry, plots, diagrams, restricted programmable construction, bilingual UI, mathematical labels, native JSON projects and supported SVG/raster/TikZ-cd interchange. Not a general CAS. MathReader is independent.

- [Help](help.html) — bilingual user guide, expression, geometry and properties references, and troubleshooting.
- [Documentation index](docs/INDEX.md) — contracts, architecture, capabilities and historical archive.
- [Historical acceptance ledger](docs/quality/PROGRESS.md) — prior verification evidence, not current certification.
- [Local acceptance](docs/quality/FINAL_LOCAL_ACCEPTANCE.md) — actual browser matrix, endurance and remaining checks.

Use the current release gate (`python mathillustrator/tests/verification/release_gate.py --help` from the workspace root). Do not substitute browsers or weaken assertions. For a complete source distribution, extract into a fresh directory; do not merge it over an older tree. For incremental overlays, check preimage hashes before replacing or retiring files. Preserve native JSON v1 and approved product behavior. No automatic deployment.

Repository layout: `src/` runtime modules; `assets/`, `vendor/`, `examples/` runtime resources; `docs/` living contracts and historical records; `tests/` regression suites and verification tooling. See [test organization](tests/README.md). Historical README text remains in the original source archive.
