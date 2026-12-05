import json, os, math
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

COMMANDS=['A = (0, 0)','B = (6, 0)','C = (2, 4)','AB = Line(A, B)','BC = Line(B, C)','CA = Line(C, A)','M = Midpoint(A, B)','N = Midpoint(B, C)','P = Midpoint(C, A)','MedianA = Line(A, N)','MedianB = Line(B, P)','G = Intersect(MedianA, MedianB)','O = TriangleCenter(A, B, C, centerKind="circumcenter")','I = TriangleCenter(A, B, C, centerKind="incenter")','H = TriangleCenter(A, B, C, centerKind="orthocenter")','K = Circle(O, A)','D = Foot(C, AB)','E = Foot(A, BC)','F = Foot(B, CA)','Pedal = Triangle(D, E, F)','Nine = CircleThrough3(M, N, P)','R = Reflect(C, AB)','S = Rotate(R, O, amount=0.5)','U = Dilate(S, G, amount=0.7)','Driver = PointOnObject(K, parameter=0.31)','Target = Midpoint(Driver, H)','Trace = Locus(Target, Driver)','Q = GeneralIntersection(AB, K, rootIndex=0)','J = Circle(B, A)','Z = CircleCircleIntersection(K, J, branch=1)']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1500,'height':950},accept_downloads=True); errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
 p.set_content(inline_html(expose_state=True,legacy_search_expanded=False),wait_until='load');p.set_default_timeout(5000)
 state=lambda:json.loads(p.evaluate('window.__round36Snapshot()'))
 entry=p.locator('#unified-algebra-input'); failures=[]
 for cmd in COMMANDS:
  entry.fill(cmd);entry.press('Enter'); name=cmd.split(' = ')[0]; obj=next((o for o in state()['objects'] if o['name']==name),None)
  if not obj: failures.append(cmd);print('REJECTED',cmd,entry.input_value(),flush=True);entry.fill('')
  else: print('CREATED',name,obj['type'],flush=True)
 p.locator('#fit').click();p.wait_for_timeout(300)
 initial=state(); print('OBJECTS',len(initial['objects']),'REJECTED',failures,flush=True)
 for o in initial['objects']:
  n=p.locator(f'#drawing [data-id="{o["id"]}"]').count()
  if not n: print('NOT RENDERED',o['name'],o['type'],flush=True)
 p.locator('#drawing').screenshot(path='/tmp/mi462/construction.png')
 # edit free vertex via real pointer, then undo/redo and save/reload
 c=next(o for o in initial['objects'] if o['name']=='C')
 p.locator('#object-input-toggle').click()
 p.locator('#object-search').fill('C');p.evaluate("()=>{const e=document.querySelector('#objects');e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event('scroll'));}");p.wait_for_timeout(200)
 row=p.locator(f'#objects .object[data-id="{c["id"]}"]');row.click()
 field=p.locator('#properties .field[data-property-label="Expression"] input').first
 field.fill('(2.6, 4.7)');field.dispatch_event('change');p.wait_for_timeout(100)
 moved=state();print('DRAG',c['xy'],next(o for o in moved['objects'] if o['id']==c['id'])['xy'],flush=True)
 assert next(o for o in moved['objects'] if o['id']==c['id'])['xy']!=c['xy']
 p.locator('#undo').click();assert state()['objects']==initial['objects'];p.locator('#redo').click();assert state()['objects']==moved['objects'];print('UNDO REDO PASS',flush=True)
 with p.expect_download() as d:p.locator('#save').click()
 saved=json.loads(d.value.path().read_text());assert saved['objects']==moved['objects'];p.locator('#open-file').set_input_files({'name':'round462.json','mimeType':'application/json','buffer':json.dumps(saved).encode()});p.wait_for_timeout(300);assert state()['objects']==saved['objects'];print('SAVE RELOAD PASS',flush=True)
 Path('/tmp/mi462/initial.json').write_text(json.dumps(initial));Path('/tmp/mi462/moved.json').write_text(json.dumps(moved))
 print('PAGE ERRORS',errors,flush=True);assert not errors
 b.close()
