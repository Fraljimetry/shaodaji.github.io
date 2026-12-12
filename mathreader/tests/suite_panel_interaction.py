"""Offline Chromium checks of shared sidebar interaction conventions."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
from support.browser import launch_chromium
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'regression_tools'))
from p0_browser import inline_shell_browser

with sync_playwright() as p:
    browser=launch_chromium(p)
    page=browser.new_page(viewport={'width':1400,'height':850})
    inline_shell_browser(page,ROOT,None)
    for side in ('left','right'):
        h=page.locator(f'#{side}-sidebar-resizer')
        h.focus()
        initial=int(h.get_attribute('aria-valuenow'))
        h.press('ArrowRight' if side=='left' else 'ArrowLeft')
        assert int(h.get_attribute('aria-valuenow'))==initial+8
        h.press('Home'); assert h.get_attribute('aria-valuenow')=='180'
        h.press('End'); assert h.get_attribute('aria-valuenow')=='460'
        h.dblclick(); assert int(h.get_attribute('aria-valuenow'))==initial
        box=h.bounding_box(); x=box['x']+box['width']/2; y=box['y']+50
        page.mouse.move(x,y); page.mouse.down(); page.mouse.move(x+(40 if side=='left' else -40),y)
        assert int(h.get_attribute('aria-valuenow'))==initial+40
        page.keyboard.press('Escape'); page.mouse.up()
        assert int(h.get_attribute('aria-valuenow'))==initial
        assert not page.locator('#reader-shell').evaluate("e=>e.classList.contains('is-resizing-sidebar')")
    page.close()
    for width in (390,768):
        page=browser.new_page(viewport={'width':width,'height':800},is_mobile=True,has_touch=True)
        inline_shell_browser(page,ROOT,None)
        for side in ('left','right'):
            toggle=page.locator(f'#mobile-{side}-toggle')
            assert toggle.bounding_box()['height']>=44
            toggle.tap()
            assert toggle.get_attribute('aria-expanded')=='true'
            page.locator(f'#mobile-{side}-close').tap()
            assert toggle.get_attribute('aria-expanded')=='false'
            assert toggle.evaluate('e=>e===document.activeElement')
        page.close()
    browser.close()
print('Suite panel interaction: 30 assertions passed')
