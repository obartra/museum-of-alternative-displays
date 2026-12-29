# limitsr.py BASE SET [names]: controls, sizes, text, contrast, overflow and cut words on the real site
import json,sys,collections as C
from playwright.sync_api import sync_playwright
J="""()=>{const dock=[...document.querySelectorAll('.m-dock')].find(e=>e.checkVisibility())?.getBoundingClientRect();const D=dock?dock.top:innerHeight;const side=dock&&dock.left>10;
const vis=e=>{const r=e.getBoundingClientRect();if(!e.checkVisibility({opacityProperty:true,visibilityProperty:true})||r.width<2||r.height<2)return false;const x0=Math.max(r.left,0),x1=Math.min(r.right,innerWidth),y0=Math.max(r.top,0),y1=Math.min(r.bottom,e.closest('.m-dock')?innerHeight:(r.right<=dock?.left+1||r.left>=dock?.right-1?innerHeight:D));return x1-x0>3&&y1-y0>3};
const cs=[...document.querySelectorAll('a,button,select,input,summary,textarea,audio,[tabindex="0"]')].filter(vis);
const lum=c=>{const a=c.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const rgb=s=>{cv.clearRect(0,0,1,1);cv.fillStyle='#000';cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=cv.getImageData(0,0,1,1).data;return[...d]};
const low=[],tiny=[];let minpx=99;
for(const e of document.querySelectorAll('#app *')){if(e.closest('svg')||!vis(e)||![...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim()))continue;const s=getComputedStyle(e),px=parseFloat(s.fontSize);minpx=Math.min(minpx,px);if(px<16)tiny.push([e.textContent.trim().slice(0,24),px]);
let b=e,bg=null;while(b){const c=rgb(getComputedStyle(b).backgroundColor);if(c[3]>240){bg=c;break}b=b.parentElement}bg=bg||rgb(getComputedStyle(document.body).backgroundColor);const f=rgb(s.color),l1=lum(f),l2=lum(bg),k=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);if(k<4.5)low.push([e.textContent.trim().slice(0,24),+k.toFixed(2)])}
const cut=cs.filter(e=>!e.matches('input,textarea,select,audio')&&getComputedStyle(e).display!='inline').filter(e=>e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+3).map(e=>e.innerText.slice(0,30));
return{n:cs.length,small:cs.filter(e=>{const r=e.getBoundingClientRect();return r.width<48||r.height<48}).map(e=>e.innerText.slice(0,20)),wordless:cs.filter(e=>!e.matches("audio")&&!(e.innerText||e.placeholder||'').trim()).length,minpx,tiny,low,cut,wide:document.documentElement.scrollWidth-screen.width,H:document.documentElement.scrollHeight}}"""

P=['','#walk','#piece-nixie-tube','#piece-nixie-tube > closer','#piece-cathode-ray-tube > more','#hall-6','#tour-women','#visit','#visit-end',' > halls',' > lang','#index','#index > ways','#about','#people','#person-ching-wan-tang','#words-women','#embed-oled','#zzz','#glasses-stereo-glasses','#teach','?class#piece-oled']
Q=['','#piece-nixie-tube','#piece-nixie-tube > closer','#hall-6',' > halls',' > lang','#index','#index > ways','#about','#tour-women']
V={'fix':[],'night':[(l+' night',390,844,None,l,['']) for l in 'en ca de es eo fr it ja ko nl pl pt-BR ru zh-Hans zh-Hant'.split()]+[('en 320 night',320,640,None,'en',['','#walk','#index']),('en 200% night',390,844,'32px','en',['','#walk','#index']),('en side night',844,390,None,'en',['','#walk','#index'])],'main':[('390',390,844,None,'en',P),('320',320,640,None,'en',P),('844 side',844,390,None,'en',P),('200%',390,844,'32px','en',P),('200% 320 de',320,640,'32px','de',P),('desk',1280,800,None,'en',P),('desk 200%',1280,800,'32px','en',Q),('long rtl',390,844,None,'en',P),('long rtl 320',320,640,None,'en',Q)],
'langs':[(l,390,844,None,l,Q) for l in 'ca de es eo fr it ja ko nl pl pt-BR ru zh-Hans zh-Hant'.split()],
'langs200':[(l+' 200%',360,740,'32px',l,Q) for l in 'ca de es eo fr it ja ko nl pl pt-BR ru zh-Hans zh-Hant'.split()]}[sys.argv[2]]
if len(sys.argv)>3:V=[v for v in V if v[0] in sys.argv[3].split(',')]
LONG="""()=>{document.documentElement.dir='rtl';for(const e of document.querySelectorAll('.m-key span,.m-chip span,.m-head,.m-plate__name,.m-hello h1,.m-hello p,.m-row span,.m-lead')){for(const n of e.childNodes)if(n.nodeType==3&&n.textContent.trim()&&!n.done){n.done=1;const t=n.textContent;n.textContent=t+' '+t.slice(0,Math.ceil(t.length*.4)).trim()}}dispatchEvent(new Event('resize'))}"""
bad=C.defaultdict(list);mx=C.defaultdict(int);tests=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    for name,W,H,text,lang,pages in V:
        x=b.new_context(viewport=dict(width=W,height=H),is_mobile=W<1000,has_touch=W<1000);x.add_init_script(f"try{{localStorage.setItem('lang','{lang}');if('{sys.argv[2]}'=='night')localStorage.setItem('lights','off')}}catch(e){{}}")
        if text:x.add_init_script("addEventListener('DOMContentLoaded',()=>{document.documentElement.style.setProperty('font-size','%s','important')})"%text)
        for r in pages:
            c,*acts=[y.strip() for y in r.split('>')]
            g=x.new_page();g.set_default_timeout(9000)
            g.goto(sys.argv[1]+c);g.wait_for_timeout(900)
            for a in acts:
                try:g.locator(f'[data-key="{a}"]:visible').first.click();g.wait_for_timeout(400)
                except Exception:bad['step failed'].append((name,r))
            # the 3D may be off here: the chip and a line of words are put on the screen as they stand when it is on
            g.evaluate("()=>{const c=document.querySelector('.m-chip');if(c){c.hidden=false}const s=document.querySelector('.m-say');if(s&&!s.textContent&&%s)s.textContent='Ten shaped cathodes stacked front to back inside a mesh anode. Neon glows round the one that is energised.'}"%('true' if 'closer' in acts else 'false'))
            if 'long' in name:g.evaluate(LONG)
            g.evaluate("dispatchEvent(new Event('resize'))");g.wait_for_timeout(60)
            y=0
            for _ in range(16):
                g.evaluate('y=>scrollTo(0,y)',y);g.wait_for_timeout(30);o=g.evaluate(J);tests+=1
                up=r.startswith(('#piece','#walk','#hall','#tour','#visit','#embed','?class')) and '#visit-end'!=r and 'more' not in acts
                mx[r]=max(mx[r],o['n']);w=f"{name} {r or 'door'} y{y}"
                if o['n']>(5 if up else 9):bad['controls'].append((w,o['n']))
                for t in('small','tiny','low','cut'):
                    if o[t]:bad[t].append((w,o[t][:3]))
                if o['wordless']:bad['wordless'].append(w)
                if o['wide']>0:bad['wide'].append((w,o['wide']))
                y+=int(H*.45)
                if y>o['H']-H:break
            g.close()
        x.close();print(name,'done',flush=True)
    b.close()
print(tests,'views');print('most controls at once',dict(mx))
for k,v in bad.items():
    print('\n',k,len(v));seen=set()
    for w,*z in [(i if isinstance(i,tuple) else (i,)) for i in v]:
        key=(w.rsplit(' y',1)[0],str(z)[:60])
        if key in seen:continue
        seen.add(key);print('   ',w,*z)
        if len(seen)>14:break
