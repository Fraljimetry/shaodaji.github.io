"""Check approved glyphs at desktop and phone widths."""
from glyph_browser_helpers import check_glyphs


def check(page, width, errors):
    foot = page.locator('[data-tool-choice="perpendicularFoot"] svg')
    assert foot.locator('path').get_attribute('d') == 'M3 19H21M12 3V19M12 15H16V19'
    assert foot.locator('circle').get_attribute('cx') == '12'
    if not page.locator('#plot-mode').is_visible():
        page.locator('#left-collapse').click()
    page.locator('#plot-mode').select_option('implicit')
    assert page.locator('#plot-mode-preview path').get_attribute('d') == 'M12 12C-2 -5 -2 29 12 12C26 -5 26 29 12 12Z'
    page.locator('#plot-mode').select_option('vectorField')
    assert page.locator('#plot-mode-preview g').count() == 8
    assert not errors, errors
    print(f'Approved glyphs verified at {width}px', flush=True)


check_glyphs(check, touch=True)
