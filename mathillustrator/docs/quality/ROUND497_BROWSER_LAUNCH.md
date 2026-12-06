# Round 497 — Browser launch deduplication

Shared the existing Chromium launch options across four mobile/selection scripts and the glyph helper via browser_smoke.launch_chromium. Saved 268 bytes before this report. No runtime or assertion changes. Five Chromium scripts exited 0 (Rounds 421, 466, 468, 470, 472/473); JS syntax 42/42, Python 361/361, scoped whitespace check clean. Other glyph scripts and full release gate not rerun. No overlay.
