"""Chromium mobile CDP: constrained drag, snap, hold-marquee, pan and cancellation."""
import json, os, math
from playwright.sync_api import sync_playwright
from browser_smoke import inline_html

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('MATHILLUSTRATOR_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
 try:
  p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2)
  p.set_default_timeout(7000)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
  p.set_content(inline_html(expose_state=True),wait_until='load')
  def state():return json.loads(p.evaluate('window.__round36Snapshot()'))
  def load(items,snap=False):
   d=state();d['objects']=[]
   d['settings'].update(snap=snap,snapStep=.5,snapAnchors=False,snapObjects=False)
   for i,(name,kind,fields) in enumerate(items,1):
    d['objects'].append(dict(id=f'o{i}',name=name,type=kind,hidden=False,locked=False,style=dict(stroke='#000000',fill='#000000',width=2,opacity=1,**({'pointSize':5} if kind in ('point','pointOnObject') else {})),**fields))
   d['nextId']=len(items)+1
   p.locator('#open-file').set_input_files({'name':'fixture.json','mimeType':'application/json','buffer':json.dumps(d).encode()})
   p.wait_for_function('(n)=>JSON.parse(window.__round36Snapshot()).objects.length===n',arg=len(items));p.wait_for_timeout(250)
  def point(name,xy):return (name,'point',dict(xy=xy))
  def center(i):
   r=p.locator(f'#drawing circle[data-id="o{i}"]').first.bounding_box();assert r
   return r['x']+r['width']/2,r['y']+r['height']/2
  c=p.context.new_cdp_session(p)
  def touch(t,*pts):c.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[dict(id=i+1,x=x,y=y) for i,(x,y) in enumerate(pts)]})
  def drag(a,z,hold=0,cancel=False):
   touch('touchStart',a)
   if hold:p.wait_for_timeout(hold)
   touch('touchMove',z);touch('touchCancel' if cancel else 'touchEnd');p.wait_for_timeout(100)
  def selected():return set(p.locator('#objects .object.selected').evaluate_all('els=>els.map(e=>e.dataset.id)'))
  load([point('A',[-2,0]),point('B',[2,0]),('s','segment',dict(refs=['o1','o2'])),('P','pointOnObject',dict(refs=['o3'],parameter=.5))])
  a=center(4);drag(a,(a[0]+45,a[1]-60));q=state()['objects'][3];z=center(4)
  assert .5<q['parameter']<=1 and abs(z[1]-center(1)[1])<1,(q,z)
  drag(z,(z[0]+100,z[1]+30));assert abs(state()['objects'][3]['parameter']-1)<1e-6,state()['objects'][3]
  print('PASS constrained segment projection and endpoint clamp',flush=True)
  load([point('A',[-1,0]),point('B',[1,0])],True)
  a=center(1);drag(a,(a[0]+31,a[1]-27));q=state()['objects'][0]['xy'];assert q!=[-1,0] and all(abs(v*2-round(v*2))<1e-8 for v in q),q
  drag(center(1),(a[0]+65,a[1]+40),cancel=True);assert state()['objects'][0]['xy']==q
  print('PASS grid snap and cancelled drag restoration',flush=True)
  load([point('A',[-1,0]),point('B',[1,0]),point('C',[0,-2])]);a=center(1);z=center(2);k=center(3)
  start=(a[0]-20,a[1]-25);end=(z[0]+20,z[1]+25)
  drag(start,end,hold=650);assert selected()=={'o1','o2'},selected();assert center(1)==a
  drag((k[0]-20,k[1]-20),(k[0]+20,k[1]+20),hold=650);assert selected()=={'o1','o2','o3'},selected()
  print('PASS touch marquee and additive selection',flush=True)
  drag(start,end,hold=650,cancel=True);assert selected()=={'o1','o2','o3'} and center(1)==a
  drag(start,(start[0]+25,start[1]-20));assert center(1)!=a and selected()=={'o1','o2','o3'}
  print('PASS marquee cancellation and quick pan',flush=True)
  assert not errors,errors
 finally:b.close()
