# MathReader v451 — Structure viewport scroll-range correction

## Defect and fix

v450 recovered correct heading ratios, but single pages shorter than the viewport (especially after zoom-out) clamp `scrollTop` to zero. The final continuous page can likewise lack trailing content. Earlier stubbed navigation checked ratios, not browser scroll range, so Structure could still land at page top.

Reserve temporary trailing scroll extent for non-top page-local navigation:
- Single page: bottom margin on the primary page surface; PDF/canvas/text-layer coordinates unchanged.
- Continuous: bottom padding only on the final page (earlier pages have following content).
- Clear reserve on page-top navigation or when unnecessary. Preserve heading matching, scroll alignment, history and async cancellation; JS cache key v451.

## Verification and scope

v451 Playwright uses production `goToLocation` and measured Chromium scroll offsets for a page shorter than its viewport, verifying context-leading heading alignment, final continuous page and reserve clearing. The existing Calderón–Zygmund original-PDF test uses independently extracted heading geometry, not live PDF.js.

Deployed-browser/live PDF.js and native inference remain separate and uncertified by these geometry/harness tests.
