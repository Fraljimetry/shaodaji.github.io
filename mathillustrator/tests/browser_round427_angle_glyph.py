"""Verify the actual angle glyphs in desktop and narrow viewports."""
from glyph_browser_helpers import check_glyphs


def check(page, width, errors):
    icons = []
    for name in ('angle', 'fixedAngle'):
        icon = page.locator(f'[data-tool-choice="{name}"] svg')
        assert icon.count() == 1, name
        icons.append(icon.evaluate("""svg => ({paths:[...svg.querySelectorAll('path')].map(p=>p.getAttribute('d')), dots:[...svg.querySelectorAll('circle')].map(c=>c.outerHTML)})"""))
    a, b = icons
    assert len(a['paths']) == 2 and len(b['paths']) == 3, icons
    assert a['paths'] == b['paths'][:2] and a['dots'] == b['dots'], icons
    assert 'A10 10 0 0 1 18.5 19' in b['paths'][2], icons
    assert not errors, errors
    print(f'Angle glyphs verified at {width}px', flush=True)


check_glyphs(check)
