# Round 482 — Mobile rendering performance
Chromium desktop mobile emulation, 390x844 DPR 3; 20 warm-up redraws and two batches of 30 per scene. Exit 0. Python and app syntax checks exit 0. No runtime changes. No physical device, battery, long-duration or 3D performance measurement.
```json
{"points": 100, "batch": 0, "redraw_ms": {"median": 2.55, "p95": 3.4, "max": 4}, "frame_interval_ms": {"median": 16.7, "p95": 16.7, "max": 16.8}, "heap_bytes": 7832372, "nodes": 197}
{"points": 100, "batch": 1, "redraw_ms": {"median": 2.5, "p95": 3, "max": 3.6}, "frame_interval_ms": {"median": 16.7, "p95": 16.8, "max": 50}, "heap_bytes": 7852308, "nodes": 197}
{"points": 100, "post_gc_heap_bytes": [7820244, 7832372, 7852308], "delta": 32064}
{"points": 1000, "batch": 0, "redraw_ms": {"median": 24.45, "p95": 38.7, "max": 43.9}, "frame_interval_ms": {"median": 50.1, "p95": 100, "max": 116.7}, "heap_bytes": 7141892, "nodes": 1951}
{"points": 1000, "batch": 1, "redraw_ms": {"median": 24.05, "p95": 45.8, "max": 48.8}, "frame_interval_ms": {"median": 50, "p95": 83.3, "max": 100.1}, "heap_bytes": 7142184, "nodes": 1951}
{"points": 1000, "post_gc_heap_bytes": [7198992, 7141892, 7142184], "delta": -56808}
```
