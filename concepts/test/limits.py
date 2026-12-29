import json,collections as C
from playwright.sync_api import sync_playwright
J="""()=>{const dock=document.querySelector('.dock')?.getBoundingClientRect();const D=dock?dock.top:innerHeight;const side=dock&&dock.left>10;
const vis=e=>{const r=e.getBoundingClientRect();if(!e.checkVisibility({opacityProperty:true,visibilityProperty:true})||r.width<2||r.height<2)return false;const x0=Math.max(r.left,0),x1=Math.min(r.right,innerWidth),y0=Math.max(r.top,0),y1=Math.min(r.bottom,e.closest('.dock')?innerHeight:(side&&r.right<=dock.left?innerHeight:D));return x1-x0>3&&y1-y0>3};
const cs=[...document.querySelectorAll('a,button,select,input,summary,[tabindex="0"]')].filter(vis);
const lum=c=>{const a=c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const rgb=s=>{cv.clearRect(0,0,1,1);cv.fillStyle='#000';cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=cv.getImageData(0,0,1,1).data;return[...d]};
const low=[],tiny=[];let minpx=99;
for(const e of document.querySelectorAll('#app *')){if(!vis(e)||![...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim()))continue;const s=getComputedStyle(e),px=parseFloat(s.fontSize);minpx=Math.min(minpx,px);if(px<16)tiny.push([e.textContent.trim().slice(0,24),px]);
let b=e,bg=null;while(b){const c=rgb(getComputedStyle(b).backgroundColor);if(c[3]>240){bg=c;break}b=b.parentElement}bg=bg||rgb(getComputedStyle(document.body).backgroundColor);const f=rgb(s.color),l1=lum(f),l2=lum(bg),k=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);if(k<4.5)low.push([e.textContent.trim().slice(0,24),+k.toFixed(2)])}
const cut=cs.filter(e=>e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+3).map(e=>e.innerText.slice(0,30));
return{n:cs.length,small:cs.filter(e=>{const r=e.getBoundingClientRect();return r.width<48||r.height<48}).map(e=>e.innerText.slice(0,20)),wordless:cs.filter(e=>!(e.innerText||e.placeholder||'').trim()).length,minpx,tiny,low,cut,wide:document.documentElement.scrollWidth-innerWidth,H:document.documentElement.scrollHeight}}"""
S={'a':['','object/holography','menu','find','lang','about','more/cathode-ray-tube','walk/nixie-tube'],'b':['','hall/holography','halls','find','lang','about','more/cathode-ray-tube'],'c':['','object/holography','find','lang','more/cathode-ray-tube','walk/nixie-tube']}
V=[('390',390,844,'',None,'en'),('320',320,640,'',None,'en'),('side',844,390,'',None,'en'),('de',390,844,'',None,'de'),('ru',360,740,'',None,'ru'),('ja',390,844,'',None,'ja'),('long rtl',390,844,'?long&rtl',None,'en'),('200%',390,844,'','200%','en'),('200% 320 de',320,640,'','200%','de')]
import sys
bad=C.defaultdict(list);mx=C.defaultdict(int);tests=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    for name,W,H,q,text,lang in V:
        x=b.new_context(viewport=dict(width=W,height=H),is_mobile=True,has_touch=True);x.add_init_script(f"localStorage.setItem('lang','{lang}')");
        for c in 'abc':
            for r in S[c]:
                g=x.new_page()
                # the 3D is left out here: only the words and the keys are measured
                g.route('**/*runtime*',lambda t:t.abort());g.route('**/gallery*',lambda t:t.abort())
                g.goto(f'http://127.0.0.1:5190/{sys.argv[1]}/{c}.html{q}#/{r}');
                if text:g.add_style_tag(content=f'html{{font-size:{text}!important}}');g.evaluate("dispatchEvent(new Event('resize'))")
                g.wait_for_timeout(500);g.evaluate("document.querySelectorAll('.chip').forEach(e=>e.hidden=false)")
                for night in ((0,1) if r.startswith(('object/','hall/','walk/')) and name=='390' else (0,)):
                    if night:g.locator('[data-act=light]').click();g.wait_for_timeout(5500)
                    y=0
                    for _ in range(14):
                        g.evaluate('y=>scrollTo(0,y)',y);g.wait_for_timeout(30);o=g.evaluate(J);tests+=1
                        lim=5 if r.startswith(('object','hall/')) else 9;k=f'{c}/{r or "first"}'
                        mx[k]=max(mx[k],o['n'])
                        w=f"{name}{' night' if night else ''} {k} y{y}"
                        if o['n']>lim:bad['controls'].append((w,o['n']))
                        for t in('small','tiny','low','cut'):
                            if o[t]:bad[t].append((w,o[t][:2]))
                        if o['wordless']:bad['wordless'].append(w)
                        if o['wide']>0:bad['wide'].append((w,o['wide']))
                        y+=int(H*.45)
                        if y>o['H']-H:break
                g.close()
        x.close();print(name,'done',flush=True)
    b.close()
print(tests,'views measured');print('most controls at once',dict(mx))
for k,v in bad.items():print('\n',k,len(v));[print('   ',x) for x in v[:7]]
