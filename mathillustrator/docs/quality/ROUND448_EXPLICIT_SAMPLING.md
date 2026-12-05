# Round 448 — Explicit plot sampling

Skip discontinuity-signature WeakMap lookups until at least one signature has been recorded. Preserve dynamic signature detection, evaluation order, sampling budgets and arithmetic. Hoist fixed viewport thresholds out of the adaptive trace. Update app and plot module cache-busting URLs.

Node benchmark (12 balanced samplings per sample, six warmups and 18 alternating measured iterations per version, upper median milliseconds): smooth 1.595 → 1.310; oscillatory 26.850 → 23.350; pole 2.545 → 2.000; signed pole 6.942 → 6.691; step 1.848 → 1.372; restricted domain 1.330 → 1.097. All 18 full return-value comparisons (six workloads times three quality levels) matched exactly. Benchmark is isolated sampling, not browser FPS.

Targeted Node regression 27/27; full Node regression 985/985, zero failures or skips, exit 0, 29.902 s. JavaScript syntax verified. Browser rendering, export and physical mobile performance not independently rerun in this round. No overlay issued; installed baseline remains R433.
