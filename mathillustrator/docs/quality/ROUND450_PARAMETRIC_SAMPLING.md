# Round 450 — Parametric and polar sampling

Candidate reused the projected-coordinate predicate, cached the last chain point, and avoided redundant signature lookups when the first signature was nullish. All 72 complete sampler return-value comparisons matched (eight workloads, three quality levels, three evaluation budgets).

Isolated Node benchmark: 15 samplings per iteration, six warmups and 18 alternating measured iterations per version; upper median milliseconds (R449 → candidate): circle 1.314 → 1.433; polar rose 1.416 → 1.650; spiral 3.083 → 3.457; pole 8.995 → 10.237; step 1.053 → 1.437; restricted domain 3.576 → 4.249; oscillatory 27.750 → 30.236; parsed circle 2.967 → 3.274.

Candidate rejected: all eight workloads slower. Restored plot_modes.mjs byte-for-byte against R449; Node syntax check passed. Full regression and browser tests not rerun because runtime unchanged. This round tests the common parametric sampler, including a polar rose callback, not the full browser polar rendering pipeline. No overlay delivered; installed baseline remains R433.
