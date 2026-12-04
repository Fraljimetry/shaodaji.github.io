"""Verify visible 2D guides in real SVG and raster downloads, without editor overlays."""
import io
import os
from xml.etree import ElementTree as ET
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM', '/usr/bin/chromium'), args=['--no-sandbox'])
        try:
            page = browser.new_page(viewport={'width': 1200, 'height': 800}, accept_downloads=True)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_content(inline_html(legacy_search_expanded=False), wait_until='load')
            page.locator('#export-scale').select_option('1')

            def download(label):
                page.locator('#export-open').click()
                with page.expect_download(timeout=30000) as pending:
                    page.locator('#export-options button', has_text=label).click()
                return pending.value.path().read_bytes()

            for bounds in ('viewport', 'page'):
                if bounds == 'page':
                    page.locator('#page').select_option('a4')
                page.locator('#export-region').select_option(bounds)
                for transparent in (False, True):
                    page.locator('#export-transparent').set_checked(transparent)
                    reference = {}
                    for grid, axes in ((False, False), (True, False), (False, True), (True, True)):
                        page.locator('#grid').set_checked(grid)
                        page.locator('#axes').set_checked(axes)
                        root = ET.fromstring(download('SVG'))
                        groups = {n.get('stroke'): n for n in root if n.tag.endswith('}g')}
                        for enabled, color in ((grid, '#9daec1'), (axes, '#738396')):
                            assert (color in groups) == enabled, (bounds, transparent, color)
                            if enabled:
                                assert len(groups[color]) > 0
                        assert not any('data-axis' in n.attrib or 'data-label-handle' in n.attrib for n in root.iter())
                        assert any(n.tag.endswith('}rect') for n in root) == (not transparent)
                        for fmt in ('PNG', 'WebP') if transparent else ('PNG', 'JPEG', 'WebP'):
                            img = Image.open(io.BytesIO(download(fmt))).convert('RGBA')
                            if not grid and not axes:
                                reference[fmt] = img
                                assert img.getchannel('A').getextrema() == ((0, 0) if transparent else (255, 255))
                            else:
                                assert img.size == reference[fmt].size
                                assert any(channel.getbbox() for channel in ImageChops.difference(img, reference[fmt]).split()), (bounds, transparent, grid, axes, fmt)
                                if transparent:
                                    lo, hi = img.getchannel('A').getextrema()
                                    assert lo == 0 and hi > 0
                        print('PASS', bounds, transparent, grid, axes, flush=True)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == '__main__':
    main()
