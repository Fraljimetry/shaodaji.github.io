"""Exercise actual label editing, paint order, visibility and SVG export."""
import os
import io
import json
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html, cmd, download

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    try:
        page = browser.new_page(viewport={'width':1440,'height':900},accept_downloads=True)
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load')
        def edit_label(text):
            label=page.locator('#properties .short-label-field input')
            label.fill(text)
            label.press('Tab')
        cmd(page,'A=(0,0)')
        edit_label(r'\alpha')
        assert page.locator('#drawing .point-display-label[aria-label="\\\\alpha"]').count()==1
        page.locator('#plot-mode').select_option('implicit')
        cmd(page,'x^2+y^2=4')
        edit_label('C')
        label=page.locator('#drawing .geometry-display-label')
        assert label.count()==1 and label.get_attribute('aria-label')=='C'
        for placement in ('standard','avoid'):
            page.locator('#label-placement').select_option(placement)
            assert label.count()==1 and label.bounding_box()['width']>0
        # Labels now belong to each object, not a document-wide switch.
        def select_object(name):
            page.locator('#objects .object').filter(has=page.get_by_text(name,exact=True)).first.click()
        curve_id=json.loads(page.evaluate('window.__round36Snapshot()'))['objects'][-1]['id']
        def toggle_labels(enabled):
            page.locator('#objects .object[data-id="'+curve_id+'"]').click()
            edit_label('C' if enabled else '')
            select_object('A');edit_label(r'\alpha' if enabled else '')
        toggle_labels(False)
        assert page.locator('#drawing .point-display-label,.geometry-display-label').count()==0
        toggle_labels(True)
        assert label.count()==1
        assert page.locator('#drawing').evaluate('e=>{const l=e.querySelector(".point-display-label");return [...e.querySelectorAll(".clickable")].every(g=>!!(g.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_FOLLOWING));}')
        page.locator('#export-open').click()
        svg=download(page,'SVG').read_text()
        assert 'geometry-display-label' in svg and 'point-display-label' in svg and 'aria-label="C"' in svg
        print("PASS label edit, SVG, paint order",flush=True)
        # Compare actual raster downloads, not only their file headers.
        page.locator('#export-scale').select_option('1')
        for fmt in ('PNG','JPEG','WebP'):
            images=[]
            for enabled in (True,False):
                toggle_labels(enabled)
                page.locator('#export-open').click()
                images.append(Image.open(io.BytesIO(download(page,fmt).read_bytes())).convert('RGB'))
            assert images[0].size==images[1].size and ImageChops.difference(*images).getbbox(),fmt
        toggle_labels(True)
        print("PASS raster exports",flush=True)
        # A pole at the view center no longer suppresses the explicit label.
        page.locator('#plot-mode').select_option('function')
        cmd(page,'1/x')
        edit_label('F')
        assert page.locator('#drawing .geometry-display-label[aria-label="F"]').count()==1
        print("PASS explicit pole",flush=True)
        # Parametric and polar paths use their actual sampled coordinates.
        page.locator('#plot-mode').select_option('parametric')
        page.locator('#command-y').fill('sin(t)')
        cmd(page,'cos(t)')
        edit_label('P')
        assert page.locator('#drawing .geometry-display-label[aria-label="P"]').count()==1
        page.locator('#properties [data-property-label="Coordinate system"] select').select_option('polar')
        assert page.locator('#drawing .geometry-display-label[aria-label="P"]').count()==1
        print("PASS parametric and polar",flush=True)
        # Curves that do not intersect the viewport must not invent a label.
        page.locator('#plot-mode').select_option('implicit')
        cmd(page,'x^2+y^2+1=0')
        edit_label('Z')
        assert page.locator('#drawing .geometry-display-label[aria-label="Z"]').count()==0
        print("PASS empty contour",flush=True)
        # Lines with remote reference points still get visible anchors.
        page.locator('#plot-mode').select_option('function')
        cmd(page,'B=(100,1)');cmd(page,'D=(101,1)');cmd(page,'Line(B,D)')
        edit_label('L')
        assert page.locator('#drawing .geometry-display-label[aria-label="L"]').count()==1
        opacity=page.locator('#properties .style-opacity input[data-numeric-expression]')
        opacity.fill('0');opacity.dispatch_event('change')
        assert page.locator('#drawing .geometry-display-label[aria-label="L"]').count()==0
        opacity.fill('1');opacity.dispatch_event('change')
        assert page.locator('#drawing .geometry-display-label[aria-label="L"]').count()==1
        print("PASS line and opacity",flush=True)
        # Mode switching must not mutate or leak 2D labels into 3D.
        state=lambda:json.loads(page.evaluate('window.__round36Snapshot()'))['objects']
        before=state()
        page.locator('#scene3d-enable').check()
        assert page.locator('#drawing .point-display-label,.geometry-display-label').count()==0
        page.locator('#scene3d-enable').uncheck()
        assert before==state()
        assert page.locator('#drawing .geometry-display-label[aria-label="L"]').count()==1
        page.set_viewport_size({'width':390,'height':780})
        assert page.locator('#drawing .geometry-display-label[aria-label="C"]').count()==1
        assert not errors,errors
        print('PASS Round433: point LaTeX, implicit/function/parametric/polar/line labels, empty curve, visibility, paint order, SVG/PNG/JPEG/WebP, 3D isolation, mobile resize',flush=True)
    finally:
        browser.close()
