# MathIllustrator — Verification engine user guide (Round 1218)

The verification engine is a developer script, **not** a website toolbar feature. Run commands from the `mathillustrator` directory on Windows, macOS or Linux with Node, Python and Playwright installed. Quick checks need Chromium; local and release checks also require Firefox and WebKit.

## Asset versioning and release integrity

After changing shipped runtime content, run `python tests/verification/asset_version.py --write` once before packaging. Run `python tests/verification/asset_version.py` to validate without modifying files. Never assign cache tokens manually. The generator derives a deterministic token and refreshes `release-manifest.json`; include all changed runtime files and that manifest in the release. The manifest describes the complete deployed runtime, not just the overlay. The hosted gate compares deployed bytes against the trusted local manifest, checks MIME types and verifies actual browser initialization. Keep the local manifest from the intended release; do not replace it with an unverified server copy.

## One command, three profiles

```sh
# During ordinary development: fast Node + 1,200 trials per family + critical Chromium
python tests/verification/release_gate.py --profile quick

# Before deploying: extended 10,000 trials per family, all required local browser and performance gates
python tests/verification/release_gate.py --profile local

# Hosted release certification: same local checks plus an actual HTTPS deployment smoke test
python tests/verification/release_gate.py --profile release --hosted-url=https://shaodaji.cc/mathillustrator/
```

The gate always writes JSON to `tests/verification/release_gate_result.json` (override with `--output=path.json`). This **generated** file is excluded from source releases. For each check, inspect `status`, `command`, `returnCode`, elapsed time and captured stdout/stderr tails. The overall status is:

- `PASS` (exit 0): every required check **actually executed** and passed. `releaseCertified=true` only for the release profile with a successful hosted check.
- `FAIL` (exit 1): a required check failed or timed out. Remaining checks run to report all failures.
- `INCOMPLETE` (exit 2): no executed failure, but a prerequisite, executable or required certification evidence is missing. A release with no `--hosted-url` is incomplete by design.

**Do not** use catalog percentages as a substitute for these results. `28/28` means that the original inventory has 28 entries with declared checks; it **does not** represent every geometry tool, rendering mode, export format, platform, accessibility rule or mathematical singularity. The coverage reporter distinguishes `declaredCovered` from `executedVerified`, and for a local/release gate it requires actual PASS evidence in this run for Chromium interaction and both performance benchmark scripts. `node tests/verification/report_coverage.mjs --catalog-only` inspects declarations but deliberately reports zero executed verification. The old bare reporter command is **not** a release check.

## Reproducing numerical failures

```sh
node tests/verification/run_kernel_properties.mjs --seed=1511506142 --cases=10000
```

The seed, family, case number, scale and failing details are logged. The extended gate runs 10,000 cases **per family** (31 families, 310,000 property cases); quick mode runs 1,200 per family. These seeded samples are not mathematical proofs. A new adversarial family tests near-tangency, near-endpoint exclusion and root multiplicity at six different scales. Rare rounding, ill-conditioned configurations, browser rendering, and independent high-precision oracle risks remain open research areas unless separately tested.

## Performance budgets

Local/release default limits: **1,500 ms** Node 3D cold and warm p95 projection, **2,000 ms** maximum of three Chromium document-import/render samples. These configurable hardware-specific limits catch serious regressions, not establish smooth 60 fps interaction:

```sh
MI_PERF_P95_MS=1500 MI_BROWSER_IMPORT_P95_MS=2000 python tests/verification/release_gate.py --profile local
```

On Windows, set environment variables using your preferred shell before invoking Python. Benchmark results include measured timings and budgets. Lower device-tier targets once real reference hardware baselines exist; use stable baselines for noisy CI rather than arbitrarily loosening thresholds. Browser benchmark's three samples yield a **maximum sampled latency**, not a statistically meaningful population p95. The 3D benchmark measures projection, not continuous GPU frame pacing.

## Dependencies, scope, and release policy

- Requires modern Node.js, Python 3 with `playwright` installed, and working browser binaries. The existing browser test harness may use `MATHILLUSTRATOR_CHROMIUM` for a system Chromium path.
- Local/release profiles require 74 Chromium workflows and 17 workflows each on Firefox and WebKit (108 browser checks at R819). Missing binaries leave the gate incomplete; no Chromium fallback substitutes for another engine.
- Windows browser setup and a direct engine-launch probe, from the Workspace root (these commands do not install or modify the application):

```powershell
Set-Location D:\Workspace
python -m pip install playwright
if ($LASTEXITCODE -ne 0) { throw "Playwright installation failed" }
python -m playwright install chromium firefox webkit
if ($LASTEXITCODE -ne 0) { throw "Browser installation failed" }
python -c "from playwright.sync_api import sync_playwright; p=sync_playwright().start(); [(print(n, b.version), b.close()) for n in ('chromium','firefox','webkit') for b in [getattr(p,n).launch()]]; p.stop()"
if ($LASTEXITCODE -ne 0) { throw "Browser launch failed" }
python .\mathillustrator\tests\verification\release_gate.py --profile local --output .\download\MathIllustrator_Compatibility_Gate.json
if ($LASTEXITCODE -ne 0) { throw "Compatibility gate failed or incomplete" }
```

On Linux, install the required system dependencies using Playwright's documented `install --with-deps` workflow where permitted. If downloads fail, retain the real error and provision the matching Playwright browser builds on an authorized connected host. Do not substitute arbitrary binaries for the Playwright Firefox or WebKit builds. The launch probe above checks bundled engines; the gate also supports the explicit Chromium path override. Narrow viewport and synthetic touch/keyboard checks do not certify physical Android Firefox or iOS Safari.
- All profiles require native HTTP startup in addition to isolated browser HTML harnesses, deterministic asset verification and stale-module linking regressions. Local HTTP does not certify the public web server or CDN. Hosted mode verifies resource hashes, MIME types, HTTPS navigation, application DOM initialization, and page errors. Manual production spot-checks of 2D/3D creation, SVG/PNG/JSON, import and saved-project reload still add value.
- The gate produces only its JSON result; no application changes or Git commits.
- A newly failing invariant should be entered in `BUG_REGISTER_AND_DEBUG_ROUTE.md` with a reproduction and a permanent regression. Do not increase catalog counts as a proxy for quality.
