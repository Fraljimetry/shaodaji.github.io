"""Shared Chromium setup for shell-only regression tests."""

def launch_chromium(playwright):
    return playwright.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])

def mobile_page(browser, width, height):
    return browser.new_page(viewport={'width': width, 'height': height}, is_mobile=True, has_touch=True)
