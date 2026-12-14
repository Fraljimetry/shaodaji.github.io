# Verification organization

- `*.test.mjs`: permanent Node behavior and mathematical regressions (including historical bug reproductions).
- `browser_*.py`: browser workflows; common isolated browser fixture and explicit engine selection are in `browser_smoke.py`.
- `fixtures/`: shared test inputs.
- `verification/`: current release gate, inventory, mathematical properties, coverage and benchmarks.
- `package_integrity_cut*.py`, `manage_history.py`: historical package provenance; not current-release certification. Historical cut records remain at their original paths for these scripts.
- `*.pending.*`: historical unresolved/reproduction cases; not automatic green regressions.

Use `python tests/verification/release_gate.py --help` from the application directory, or the workspace-relative equivalent. See `docs/quality/FINAL_LOCAL_ACCEPTANCE.md` for actual browser and endurance requirements. Keep existing regression paths stable; add new behavior tests to the appropriate existing suite where possible.

Asset versioning and the trusted release manifest are managed by `verification/asset_version.py`; use `--write` after runtime edits and the default read-only check before packaging. All release profiles require native HTTP startup and stale-module linking checks. See the [release verification guide](../docs/quality/VERIFICATION_ENGINE_USER_GUIDE.md).
