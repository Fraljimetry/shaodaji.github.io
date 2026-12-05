"""Check the approved polyline glyph in the actual toolbar."""
from glyph_browser_helpers import check_glyphs, check_vertex_markers


def check(page, width, errors):
    if width == 390:
        page.locator("#right-collapse").click()
    check_vertex_markers(page, 'polyline', 'M3 18L9 6L15 18L21 6', [[3, 18], [9, 6], [15, 18], [21, 6]])
    assert not errors, errors
    print(f'Polyline glyph verified at {width}px', flush=True)


check_glyphs(check)
