"""Check the approved closed spline glyph in the actual toolbar."""
from glyph_browser_helpers import check_glyphs, check_vertex_markers


def check(page, width, errors):
    if width == 390:
        page.locator("#right-collapse").click()
    check_vertex_markers(page, 'closedSpline', 'M12 4 C16 4 21 14 20 18 C19 22 5 22 4 18 C3 14 8 4 12 4 Z', [[12, 4], [20, 18], [4, 18]])
    assert not errors, errors
    print(f'Closed spline glyph verified at {width}px', flush=True)


check_glyphs(check)
