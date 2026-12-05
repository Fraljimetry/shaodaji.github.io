# Round 459 — Export resource cleanup

Recovered benchmark evidence from the recorded before/after logs. Temporary canvas dimensions are set to zero in the export finally block.

| Scale | Format | Before ms | After ms | Equal SHA-256 | Retained pixels after |
|---|---|---:|---:|---|---:|
| 1 | PNG | 84.28 | 85.19 | Yes | 0 |
| 1 | JPEG | 83.22 | 85.26 | Yes | 0 |
| 1 | WebP | 115.26 | 103.25 | Yes | 0 |
| 4 | PNG | 270.57 | 151.15 | Yes | 0 |
| 4 | JPEG | 174.92 | 165.76 | Yes | 0 |
| 4 | WebP | 564.33 | 631.23 | Yes | 0 |

Three repeated exports per configuration. All six recorded file hashes match. Timings are mixed; retained canvas pixel counts are not direct browser memory measurements. Full regression remains pending.
