# Round 447 — Algebra token caching

Retain a bounded LRU of 1024 token arrays keyed by original expression text. No evaluated value, parameter object, or evaluation failure is cached. Parsing, function checks and arithmetic are unchanged. Updated transitive module URLs to round447 to preserve canonical browser module identities.

Node comparative benchmark: 3000 evaluations per sample, 5 warmups per version, 20 alternating measurements per version; upper median in ms, R446 to R447: repeated complex expression 12.071 to 3.541; 500 recurring parameter formulas 6.705 to 2.141; 3000 distinct formulas 8.349 to 9.353. Aggregate outputs and 36 individual value/error comparisons matched exactly. The distinct-formula workload slows; cache capacity is deliberately bounded, not optimized for that workload. Actual browser interaction and heap consumption have not been measured.

Targeted algebra and module checks 70/70, new cache tests 2/2, final full Node suite 985/985, zero skipped or failed, exit 0 (32.299 s). No overlay issued; installed baseline remains R433.
