# V4 finite release-closure handoff (CP214 + local verification tooling)

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

The 60-package scope is unchanged: 44 complete, 14 partial, 2 pending.
This is a verification handoff, not comprehensive acceptance. Base: the supplied
`mathillustrator(20261211-010538).zip` (CP186). Production changes are those
sealed through CP214; the two elapsed-duration test updates from CP215/216
and the loopback multitab test update are included. No production change in
this handoff. Syntax and gate self-tests passed; actual loopback execution
was blocked by administrator policy (exit 2). Timed endurance remains unverified.

## Run locally on Windows

From D:\Workspace, with Python, Node.js and Git available. Install Playwright
and all three engines. Install TeX prerequisites required by the existing gate
if missing. Do not run Python with optimization enabled. Use the following
PowerShell commands after overlay validation and installation. Each run has its
own log and exact exit status; a failure does not suppress independent runs.

```powershell
Set-Location D:\Workspace
$stamp = Get-Date -Format yyyyMMdd_HHmmss
$log = Join-Path $PWD "download\MI_V4_$stamp"
New-Item -ItemType Directory -Path $log -Force | Out-Null
$env:PYTHONOPTIMIZE = '0'
$env:MATHILLUSTRATOR_BROWSER = 'chromium'
# Use Playwright-installed Chromium by default; remove stale Linux overrides.
Remove-Item Env:MATHILLUSTRATOR_CHROMIUM -ErrorAction SilentlyContinue
python -m pip install playwright 2>&1 | Tee-Object "$log\pip.log"
if ($LASTEXITCODE -ne 0) { throw 'Playwright install failed' }
python -m playwright install chromium firefox webkit 2>&1 | Tee-Object "$log\browsers.log"
if ($LASTEXITCODE -ne 0) { throw 'Browser installation failed' }
$results = [ordered]@{}
function Invoke-MICheck([string]$Name, [string[]]$Arguments) {
    & python @Arguments *> "$log\$Name.log"
    $code = $LASTEXITCODE
    $results[$Name] = $code
    Write-Host "$Name : EXIT $code | $log\$Name.log"
    if ($code -ne 0) { Get-Content "$log\$Name.log" -Tail 60 }
}
Invoke-MICheck 'gate-local' @('mathillustrator/tests/verification/release_gate.py','--profile','local','--node-timeout','3600','--output',"$log\gate-local.json")
Invoke-MICheck 'multitab' @('mathillustrator/tests/browser_cut09_multitab.py')
$env:MI_3D_BROWSER_MIN_SECONDS = '1800'
Invoke-MICheck 'spatial-endurance' @('mathillustrator/tests/browser_round106_3d_lifecycle.py')
Remove-Item Env:MI_3D_BROWSER_MIN_SECONDS
$env:MI_ATLAS_MIN_SECONDS = '1800'
Invoke-MICheck 'atlas-endurance' @('mathillustrator/tests/browser_round288_atlas_extended_soak.py')
Remove-Item Env:MI_ATLAS_MIN_SECONDS
$results | ConvertTo-Json | Set-Content "$log\exit-codes.json"
$results
Write-Host "Evidence: $log"
if (@($results.Values | Where-Object { $_ -ne 0 }).Count) { throw 'One or more automated checks failed or did not execute' }
```

The local gate automatically runs the registered portable checks with explicit
Chromium, Firefox and WebKit engine identities. It is not necessary to invoke
the entire gate three times. A zero gate exit does not close the manual items.
The two 30-minute tests are separate from the default short gate tests.
Do not treat a timeout, transport interruption, missing executable or skipped
assertion as success. Send exit-codes.json, gate-local.json and the logs for
failed or incomplete tests. The gate can take substantial elapsed time.

## Remaining disposition (no criteria waived)

- 06B: bounded split-depth surfaces/arrows verified; dense fallback and raster
  seams unresolved. Decide supported dense transparency behavior explicitly;
  no arbitrary exact dense-scene claim.
- 06C: opaque triangle point/segment oracle and bounded paint pixels verified;
  general geometry occlusion and full scene pipeline remain unresolved.
- 10D: measured microbenchmark only; full-frame budget and historical R212/R213
  PNG discrepancy remain unresolved. Do not replace golden hashes blindly.
- 01D, 08B, 08C, 12B: local gate engine identities and actual results required.
- 08D, 08E: local gate viewport and mobile workflows plus physical device
  checks. On actual Android Firefox and iOS Safari where supported, verify
  pinch, cancellation, scroll, keyboard, orientation, drawing, slider and
  selection; record OS/browser versions, screen sizes and observed failures.
- 09B: actual loopback two-tab storage, locks, conflict and overwrite test.
- 09D: actual navigation/back/forward restoration still required. With a
  locally served copy, create objects and an active slider, navigate to tutorial
  then Back and Forward; verify saved project identity, no duplicate history,
  no stale gallery overwrite and stopped playback. Record actual pageshow
  persisted status using browser devtools or browser instrumentation; a reload
  is not BFCache evidence. Repeat with a pending gallery request and verify
  navigation invalidates it. This is a manual protocol, not an executed test.
- 09E, 10E: successful elapsed-duration tests with post-GC memory samples,
  model integrity and no page errors; other-engine coverage remains separate.
- 12C: final cumulative gate and stress results.
- 12D: reconcile each actual failure and accepted limitation with ISSUES.md.
- 12E: exact overlay reconstruction against supplied CP186 is independently
  verified at packaging; original Round 949 remains unavailable. Hosted
  release verification requires known matching deployed source and explicit
  deployment authorization. Do not deploy as part of this procedure.

Only demonstrated failures should trigger further corrections. No new audit
scope or speculative refinement campaign is authorized by this handoff.
