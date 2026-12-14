# Browser regression inventory

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

Current executable registration and engine selection: `tests/verification/release_gate.py`; protected source/test inventory: `tests/verification/baseline_inventory.json`. These are the live sources, not duplicated here. CP213 recorded 93 portable workflows; consult the current gate for exact counts. CP75 recorded 138 executed Chromium workflows; registration alone is not execution. Firefox and WebKit remain unexecuted; physical devices, actual BFCache and real-origin storage remain outstanding.

The historical CP58 per-file classification (including unregistered entry points and review candidates) and subsequent notes are preserved in the historical archive `docs/history/quality-history-through-cp214.tar.xz` (original paths inside archive). Do not discard historical assertions without reconciliation.
