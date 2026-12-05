# Round 449 — Implicit curve sampling

Reject strictly same-sign finite cells before allocating corner coordinates and arrays. Nonfinite cells retain the original break counter; all zero-containing and mixed-sign cells retain the original processing, edge refinement, evaluation budget and ordering. Cache-busting URLs updated transitively to avoid mixed module versions.

Isolated Node benchmark, five samplings per iteration, six warmups and 18 alternating measured iterations per version, upper median ms: circle 1.372 → 0.463; oscillatory 24.843 → 24.076; pole 1.252 → 0.417; zero edge 1.286 → 0.421; restricted 1.168 → 0.508; empty 1.086 → 0.315; saddle 2.897 → 1.063. All 63 complete return-value comparisons (seven workloads, three qualities, three budgets) matched exactly. This measures sampling, not browser FPS.

Targeted tests 17/17; full regression 985/985, zero failures/skips, exit 0, 32.071 s. Browser and mobile performance not rerun. No overlay delivered; installed baseline remains R433.

Changed source syntax and scoped whitespace check passed with CRLF treated as original line endings.
