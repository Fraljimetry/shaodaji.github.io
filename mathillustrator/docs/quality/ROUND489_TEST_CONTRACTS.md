# Round 489 — Historical browser test contracts

Test-only corrections; runtime, defaults and release-gate inventory unchanged.

- Round 35: assert black canvas and white default stroke/fill; expect four glyph vertices for rectangle/parallelogram while retaining three-click construction assertions. Full test passed.
- Round 148: assert double-line arrowheads remain enabled, all four options exist and both can be selected. Passed at 1440, 390 and 320 px.
- Round 205: assert mesh starts disabled, explicitly enable it before the existing raster comparison. Passed with 12 camera edits, 16,200 SVG faces and no page errors.

All three scripts exited zero in Chromium. Python syntax 360/360 passed. Scoped whitespace check passed. Round 488's full local gate (59/61) is historical evidence; its two failed scripts now pass individually, but the entire gate was not rerun in this round. No overlay delivered; cumulative baseline remains Round 485.
