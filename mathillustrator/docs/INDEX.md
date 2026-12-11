# Documentation index

- [User tutorial](../tutorial.html) — current bilingual guide for ordinary users.
- [Requirements](planning/USER_REQUIREMENTS.md), [contracts](quality/CONTRACTS.md), [capabilities](quality/CAPABILITY_MATRIX.md) and [feature catalog](planning/features.json) — product scope and behavior.
- [Architecture](architecture/CURRENT_ARCHITECTURE.md) and [JSON schema](schemas/project-v1.schema.json) — implementation and persistence.
- [Acceptance ledger](quality/PROGRESS.md), [open issues](quality/ISSUES.md), [verification](quality/VERIFICATION.md) and [local acceptance](quality/FINAL_LOCAL_ACCEPTANCE.md) — single current record for each purpose.
- [Original historical documentation](history/quality-history-through-cp214.tar.xz) — exact archived pre-compaction documents and evidence. The earlier [release history](history/INDEX.md) remains unchanged. [Archived round reports](history/round-reports.zip) contain superseded round-by-round reports; reports still referenced by active documents remain in place.

Production candidate CP214 + local test tooling is not a certified release. Older version metadata, round reports and cut inventories describe historical versions, not the current candidate. Current checksum record: [CHECKPOINT.json](quality/CHECKPOINT.json). Current executable gate: `tests/verification/release_gate.py`. Preserve the user tutorial and tests; never duplicate status or append full test transcripts to living documents.
