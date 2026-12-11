# Campaign continuity

Use [PROGRESS.md](PROGRESS.md) as the sole status ledger. The production checkpoint is CP214; the local handoff adds test tooling only. The compact overlay preserves that exact runtime and all tests. No new acceptance is claimed.

Historical checkpoint narratives through CP214 are preserved in [Historical originals](../history/quality-history-through-cp214.tar.xz) (exact pre-compaction bytes; original paths inside archive). Do not append repeated checkpoint summaries to multiple files.
