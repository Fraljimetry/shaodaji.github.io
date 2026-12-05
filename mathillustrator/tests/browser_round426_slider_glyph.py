"""Verify the actual slider toolbar glyph in desktop and narrow viewports."""
from glyph_browser_helpers import check_glyphs


def check(page, width, errors):
    icon = page.locator('[data-tool-choice="slider"] svg')
    assert icon.count() == 1
    actual = icon.evaluate('''svg => ({path:svg.querySelector('path').getAttribute('d'), circles:[...svg.querySelectorAll('circle')].map(c=>[c.getAttribute('cx'),c.getAttribute('cy'),c.getAttribute('r'),getComputedStyle(c).fill])})''')
    assert actual == {'path':'M3 12H7M13 12H21','circles':[['10','12','3','none']]}, actual
    assert not errors, errors
    print(f'Slider glyph verified at {width}px', flush=True)


check_glyphs(check)
