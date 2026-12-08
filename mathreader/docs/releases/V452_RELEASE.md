# MathReader v452 — rendered-heading Structure navigation

## Finding and change

Older regressions proved nonzero bookmark ratios, not actual title positions after text-layer painting. v451 fixed scroll range but relied on pre-render targets; delayed PDF.js layout can shift the viewport.

- After painting, inspect rendered native/OCR spans for approximate automatic Structure destinations. Uniquely match the visible title on the selected page, align its measured DOM position to the viewport and save actual scroll.
- Check serial/document identity across each awaited frame; stale clicks cannot override newer requests. Preserve manual reselections and precise noncoarse author destinations.
- If rendered heading verification fails, retain extraction-based destination; never invent coordinates. Update bilingual tutorial and versioned JS loading.

## Verified / not certified

Real Chromium DOM click-to-scroll regression: four headings with identical near-top destinations land at distinct offsets; manual selection preserved. All JS regression scripts and targeted Chromium geometry/scroll tests completed successfully.

The test uses actual DOM spans and production navigation/matching, not CDN-hosted PDF.js. The supplied original PDF establishes distinct heading source positions; deployed PDF.js and incorrect-page bookmarks remain unverified. These results do not certify production acceptance.
