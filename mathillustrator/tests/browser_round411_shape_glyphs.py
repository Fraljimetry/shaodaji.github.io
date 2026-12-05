"""Verify approved glyphs in the rendered geometry palette."""
from glyph_browser_helpers import check_glyphs, check_vertex_markers


def check(page, width, errors):
    for name, path, expected in [('rectangle', 'M4 6H20V18H4Z', [[4,6],[20,6],[20,18],[4,18]]), ('parallelogram', 'M3 18L16 18L21 6L8 6Z', [[3,18],[16,18],[21,6],[8,6]])]:
        check_vertex_markers(page, name, path, expected)
        print(f'{name}: 4 correct uniform vertex markers', flush=True)
    assert not errors, errors


check_glyphs(check, widths=(1440,))
