"""Current permanently docked Properties panel: real pointer and keyboard contract.

Historical floating-pane preferences are accepted but must never recreate a
floating inspector. The fixture uses the current DOM, without legacy shims.
"""
import json
from playwright.sync_api import sync_playwright
from browser_panel_resize_current import create_page, prefs, KEY
from browser_smoke import download, launch_portable_browser


def rect(page, selector):
    box = page.locator(selector).bounding_box()
    assert box is not None, selector
    return box


def drag(page, dy, cancel=False):
    box = rect(page, '#properties-splitter')
    x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x, y+dy, steps=7)
    if cancel:
        page.keyboard.press('Escape')
    page.mouse.up()


def near(a, b, tolerance=3):
    assert abs(a-b) <= tolerance, (a, b)


def assert_docked(page):
    assert page.locator('#properties-dock').evaluate('(n)=>n.parentElement.classList.contains("leftpanel")')
    assert not page.locator('body').evaluate('(n)=>n.classList.contains("properties-floating")')
    assert page.locator('#properties-undock, #properties-corner').count() == 0


def run():
    errors = []
    with sync_playwright() as pw:
        browser = launch_portable_browser(pw)
        try:
            context = browser.new_context(viewport={'width':1440,'height':900}, accept_downloads=True)
            page = create_page(context, {KEY:json.dumps({'propertiesPanel':{'mode':'floating','dockHeight':230,'x':50,'y':70}})}, errors)
            props = page.locator('#properties-dock')
            split = page.locator('#properties-splitter')
            toggle = page.locator('#properties-toggle')
            assert_docked(page)
            assert props.is_visible() and split.is_visible()
            entry = page.locator('#unified-algebra-input')
            entry.fill('A=(0,0)')
            entry.press('Enter')
            page.locator('#objects .object').first.wait_for()
            page.locator('#export-open').click()
            original = json.loads(download(page,'JSON project').read_text())
            first = rect(page,'#properties-dock')['height']
            drag(page,-62)
            grown = rect(page,'#properties-dock')['height']
            assert grown > first+45, (first,grown)
            assert prefs(page)['propertiesPanel']['dockHeight'] > 270
            snapshot = prefs(page)['propertiesPanel'].copy()
            assert snapshot['mode'] == 'docked'
            drag(page,80,cancel=True)
            near(rect(page,'#properties-dock')['height'],grown)
            assert prefs(page)['propertiesPanel'] == snapshot
            split.focus()
            split.press('ArrowDown')
            assert rect(page,'#properties-dock')['height'] < grown
            split.press('Shift+ArrowUp')
            assert rect(page,'#properties-dock')['height'] > grown
            split.press('Home')
            near(rect(page,'#properties-dock')['height'],int(split.get_attribute('aria-valuemin')))
            split.press('End')
            near(rect(page,'#properties-dock')['height'],int(split.get_attribute('aria-valuemax')))
            split.dblclick(force=True)
            near(rect(page,'#properties-dock')['height'],230)
            toggle.click()
            assert prefs(page)['propertiesPanel']['collapsed'] is True
            assert page.locator('#properties').is_hidden() and split.get_attribute('tabindex') == '-1'
            assert toggle.get_attribute('aria-expanded') == 'false'
            toggle.click()
            assert page.locator('#properties').is_visible() and toggle.get_attribute('aria-expanded') == 'true'
            page.locator('#left-collapse').click()
            assert split.get_attribute('tabindex') == '-1'
            page.locator('#left-collapse').click()
            assert_docked(page)
            assert split.get_attribute('tabindex') == '0'
            saved = prefs(page)
            page.set_viewport_size({'width':390,'height':830})
            assert_docked(page)
            if not props.is_visible(): page.locator('#left-collapse').click()
            assert props.is_visible() and split.is_hidden()
            assert prefs(page)['propertiesPanel'] == saved['propertiesPanel']
            page.set_viewport_size({'width':1440,'height':900})
            assert_docked(page)
            if not props.is_visible(): page.locator('#left-collapse').click()
            assert split.is_visible()
            page.locator('#ui-language').select_option('zh')
            assert '像素' in split.get_attribute('aria-valuetext')
            page.locator('#ui-language').select_option('en')
            assert page.get_by_role('separator',name='Resize Properties height').count() == 1
            page.locator('#objects .object').first.click()
            assert page.locator('#properties input').count() > 0
            page.locator('#export-open').click()
            assert json.loads(download(page,'JSON project').read_text()) == original
            assert page.locator('#undo').is_enabled()
            assert 'objects' not in saved and 'settings' not in saved
            restored = create_page(context,{KEY:json.dumps(saved)},errors)
            assert_docked(restored)
            near(rect(restored,'#properties-dock')['height'],230)
            restored.close()
            for payload in ({'propertiesPanel':[]}, {'propertiesPanel':{'mode':'floating','x':-100,'width':'800','height':None}}, {'propertiesPanel':{'mode':'alien','dockHeight':1e15}}):
                bad = create_page(context,{KEY:json.dumps(payload)},errors)
                assert_docked(bad)
                assert bad.locator('#properties-dock').is_visible()
                near(rect(bad,'#properties-dock')['height'],230)
                bad.close()
            assert not errors, errors
            print('PASS docked Properties: pointer, keyboard, Escape, collapse, persistence, legacy migration, responsive, localization, export',flush=True)
        finally:
            browser.close()


if __name__ == '__main__':
    run()
