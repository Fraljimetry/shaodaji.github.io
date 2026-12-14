# Verification evidence — current handoff

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

| Source | Executed evidence |
|---|---|
| CP186 (historical) | Node 1,439/1,439, 309 modules; 310,000 seeded invariant cases established across campaigns. |
| CP211 | Full Node 1,457/1,457, 310 modules, 31 shards, no skips/failures; 4 Chromium rendering workflows, 36 gate self-tests. |
| CP212 | Maintenance regression 80/80, Chromium 7/7; architecture and tutorial local closure. |
| CP213 | Localization 37/37, Chromium 5/5; local localization closure. Dense raster hashes remain unmatched. |
| CP214 | Node 26/26, Chromium 3/3, 16 paint pixels; 100,000 point and 2,000 segment exact baseline comparisons, 4,000-point independent oracle; median occlusion microbenchmark 87.18→80.72 ms orthographic and 89.68→83.03 ms perspective, not frame time. |
| Local handoff | JS 62/62, Python 497/497, gate self-tests 36/36; real multitab blocked exit 2; timed endurance interrupted. |

All numbers above are historical results scoped to the tested source, not a final current-source certification. CP211–214 machine-readable evidence, the V4 handoff manifest and Round 508–515 maintenance reports are retained verbatim in the historical archive. Earlier raw checkpoint records and original verification narrative: the historical archive `docs/history/quality-history-through-cp214.tar.xz` (original paths inside archive).

Run the actual current release gate and independent local endurance tests using [FINAL_LOCAL_ACCEPTANCE.md](FINAL_LOCAL_ACCEPTANCE.md). Record command, source identity, engine, counts, exit code and log path once here; never equate registered checks, timeouts or skipped checks with passes.
