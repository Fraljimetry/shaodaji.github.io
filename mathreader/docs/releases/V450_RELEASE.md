# MathReader v450 — Structure bookmark alignment

## Root cause and fix

PDF producers often assign multiple bookmarks the same upper-margin XYZ position (e.g. 36 pt from top). v449 treated positive `positionKnown` destinations except ~0 as precise, landing near page tops instead of titles. Missing printed numeric prefixes also prevented matches.

- Recover unique exact native-text heading matches and measured Y for upper-margin bookmarks (normalized ratio <= 0.12) or identical page/ratio destinations shared by multiple entries, even farther down the page.
- Match titles with/without hierarchical number prefixes; reject arbitrary body text, TOC page-number suffixes, missing coordinates and ambiguous repeats.
- Preserve manual reselections, genuine individual non-top destinations, cancellation and document identity checks.

## Evidence

Original 19-page Calderon–Zygmund course-note PDF: all 28 bookmarks share a 36pt top-margin coordinate. Independently extracted original line/span geometry and production matching localized 27 titles on their indicated pages. Real Chromium production scroll alignment landed four page-3 bookmarks at distinct measured titles. One bookmark points to a contents page with different title text; neither guessed nor certified.

Node 96/96 and targeted Structure/navigation Chromium/Python 6/6 exited 0. Sequential V5 was interrupted; concurrent all-Python timed out (neither PASS). Historical export evidence, scanned PDF OCR and genuine Texify remain unverified.
