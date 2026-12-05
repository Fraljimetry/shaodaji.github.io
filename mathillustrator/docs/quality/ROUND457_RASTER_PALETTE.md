# Round 457 — Raster palette allocation

Candidate: hoist private scalar interpolation palette arrays. Two independent runs of benchmark_round454_raster.mjs, alternating 15 measurements after five warmups. Median milliseconds.

Run 1:
```text
sampleImplicitColors range 10.07 9.51
sampleImplicitColors diverging 9.10 9.17
sampleImplicitColors viridis 12.25 12.12
sampleImplicitColors inferno 11.24 10.22
sampleImplicitColors grayscale 4.56 4.83
sampleImplicitColors rainbow 12.82 11.10
sampleImplicitColors sign 4.28 4.43
sampleImplicitColors bands 9.82 9.23
sampleImplicitColors heat 10.92 9.71
sampleDomainColors phase-modulus 12.99 13.02
sampleDomainColors phase 10.02 10.11
sampleDomainColors contours 12.45 12.73
sampleDomainColors phase-contours 14.65 15.00
sampleDomainColors phase-checker 14.02 14.42
sampleDomainColors phase-sectors 9.70 9.76
exact raster comparisons 135
```

Run 2:
```text
sampleImplicitColors range 10.66 11.41
sampleImplicitColors diverging 11.18 10.52
sampleImplicitColors viridis 11.12 10.15
sampleImplicitColors inferno 11.19 10.09
sampleImplicitColors grayscale 4.61 4.37
sampleImplicitColors rainbow 11.32 10.36
sampleImplicitColors sign 4.12 4.10
sampleImplicitColors bands 9.47 8.71
sampleImplicitColors heat 10.76 9.82
sampleDomainColors phase-modulus 12.65 12.56
sampleDomainColors phase 10.05 9.99
sampleDomainColors contours 13.00 12.76
sampleDomainColors phase-contours 14.08 13.98
sampleDomainColors phase-checker 13.35 13.50
sampleDomainColors phase-sectors 9.98 9.87
exact raster comparisons 135
```

Decision: reject broad candidate because common range palette reverses from improvement to regression; several other palettes show repeatable gains but not enough to retain the broad change. Runtime restored byte-for-byte, syntax passed. Full regression not rerun; Round 454 certification pending. No overlay.
