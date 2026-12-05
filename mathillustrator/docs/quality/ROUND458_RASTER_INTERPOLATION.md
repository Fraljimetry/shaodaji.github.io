# Round 458 — Raster interpolation

Replace the private RGB stop interpolation map callback with three direct channel calculations, preserving operation order and rounding. Browser dependency cache keys advanced together from round454 to round458.

Two independent runs: 256 resolution, five warmups, 15 alternating timings; median milliseconds (baseline, candidate).

```text
sampleImplicitColors range 9.94 6.43
sampleImplicitColors diverging 11.06 11.37
sampleImplicitColors viridis 11.98 8.10
sampleImplicitColors inferno 11.11 7.06
sampleImplicitColors grayscale 4.26 4.37
sampleImplicitColors rainbow 11.78 7.45
sampleImplicitColors sign 4.39 3.92
sampleImplicitColors bands 10.06 6.13
sampleImplicitColors heat 10.85 6.68
sampleDomainColors phase-modulus 12.77 12.78
sampleDomainColors phase 10.36 10.61
sampleDomainColors contours 12.96 12.83
sampleDomainColors phase-contours 14.75 14.59
sampleDomainColors phase-checker 13.70 13.64
sampleDomainColors phase-sectors 9.90 9.93
exact raster comparisons 135

sampleImplicitColors range 10.36 6.51
sampleImplicitColors diverging 9.50 9.27
sampleImplicitColors viridis 11.97 7.12
sampleImplicitColors inferno 11.00 6.96
sampleImplicitColors grayscale 4.07 4.03
sampleImplicitColors rainbow 10.98 7.05
sampleImplicitColors sign 4.07 4.24
sampleImplicitColors bands 9.73 5.79
sampleImplicitColors heat 10.92 6.57
sampleDomainColors phase-modulus 12.70 12.53
sampleDomainColors phase 9.83 10.03
sampleDomainColors contours 12.58 12.77
sampleDomainColors phase-contours 14.37 14.63
sampleDomainColors phase-checker 13.37 13.37
sampleDomainColors phase-sectors 9.89 9.99
exact raster comparisons 135
```

270 exact raster comparisons across 15 modes, 3 resolutions and 3 field variants. Final targeted tests 16/16, all source module syntax checks passed. Retain candidate: all six affected interpolation palettes improved in both runs. Unchanged modes have mixed timing noise. Full regression and browser verification pending. Installed baseline Round 433; no overlay.

Scoped whitespace checks passed for 17 changed runtime files using Git cr-at-eol to preserve existing CRLF files.
