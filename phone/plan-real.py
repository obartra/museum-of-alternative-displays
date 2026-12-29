# plan.py ROUND SITES...  writes one phone for each visitor, each with a name of its own that says nothing about the site
import sys,json,random,os
R=sys.argv[1];sites=sys.argv[2:]
P=[('75',dict(view=[390,844])),('68',dict(view=[390,844],text='200%',blur=1.0)),('45',dict(view=[390,844])),('12',dict(view=[390,844])),('35k',dict(view=[1000,640],mobile=False,keyboard=True))]
OB=['flip-disc','magic-lantern','nixie-tube','neon-sign','mechanical-television','cathode-ray-tube','stereoscope','kinetic-mirror','peppers-ghost','news-zipper','eidophor','head-mounted','drone-show','braille-display','plasma-panel','swept-volume','vector-display','camera-obscura']
FIND={'neon-sign':'a neon sign','drone-show':'a show in the sky made by drones','camera-obscura':'the camera obscura','peppers-ghost':'a stage trick called Pepper\'s ghost','braille-display':'a braille display','magic-lantern':'the magic lantern','nixie-tube':'nixie tubes','stereoscope':'the stereoscope','lenticular':'a lenticular picture','numitron':'the numitron'}
import glob
used={os.path.basename(f)[:-5] for f in glob.glob('/home/claude/visit/cfg/*.json')}
rng=random.Random(R+'museum');names=iter([x for x in rng.sample('ash bay cove dale elm fern glen heath isle jade kelp lake moss nook oak pine quay reed sand tarn vale wren yew zinc birch cliff delta ember fjord grove haven inlet jetty knoll larch marsh north ochre pearl quartz ridge shale tide umber viola willow alder brook cedar dune flint gorse hazel iris junco koi lichen maple nectar orchid poppy rowan sorrel thistle tulip violet walnut yarrow zinnia bamboo cactus daisy fennel ginger hyssop ivy jasmine aster basil clove dahlia elder foxglove grape heron ibis jay kite lark magpie newt otter plover quail robin swift tern urchin vireo wigeon acorn bracken cypress dogwood egret finch gull hawk iguana jackdaw kestrel lapwing martin nuthatch osprey petrel rook starling teal wagtail'.split(),114) if x not in used])
out=[];B=f'http://127.0.0.1:5190/{R}/new/';K=['ridge','north','willow','umber','isle']
sets=int(sys.argv[2]) if len(sys.argv)>2 else 2
for st in range(sets):
  for i,(who,ph) in enumerate(P):
    ob=rng.sample(OB,6);f=rng.choice([x for x in FIND if x not in ob]);order=rng.sample(range(1,10),9);home=B+'?gl=force'
    up=lambda x:f'{B}?gl=force#piece-{x}';hall=lambda x:f'{B}?gl=force#walk-{x}';a,b=(up,hall) if (st+i)%2 else (hall,up)
    T=[('what is it','Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done',home),
    ('from behind','You wonder what this thing looks like from behind. Find out.',a(ob[0])),
    ('up close','You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.',b(ob[1])),
    ('in the dark','You wonder how this thing looks at night, when no daylight comes in. Find out.',a(ob[2])),
    ('the one after','You have seen enough of this one. Go to the one that comes after it.',b(ob[3])),
    ('find by name',f'A friend told you this museum has {FIND[f]}. You want to see it. Get to it.',home),
    ('walk a hall','You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.',home),
    ('back to the start','You came in by the front page, the very first thing you saw in your first task. Get back there.',a(ob[4])),
    ('language','Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.',home),
    ('leave the walk','You are strolling through the halls of this museum and have had enough of it. Leave the halls.',hall(ob[5]))]
    n=next(names);tk=[dict(name=T[k][0],words=('' if j==0 else 'This is a new task with a new picture. It has nothing to do with the ones before. ')+T[k][1],url=T[k][2]) for j,k in enumerate([0]+order)]
    def put(n,tk,site):
        json.dump(dict(ph,tasks=tk,site=site,round=R,who=who,find=f),open(f'cfg/{n}.json','w'),indent=1);out.append((n,site,who))
        o=open(f'ask/{K[i]}.txt').read().replace(f'phone {K[i]} ',f'phone {n} ')
        o='The owner of a small museum website asked for this usability test. It runs on this machine only, on a local copy of his site, and you play the part of one visitor.\n\n'+o+'\nImportant: use no other tools at all. No reminders, messages, searches, memory or schedules: only Bash for the phone command, and Read for its pictures.'
        open(f'ask/{n}.txt','w').write(o)
    put(n,tk,'new')
    if st==0 and len(sys.argv)>3:
        # the same tasks on the site as it is on main
        m=[dict(t,url=t['url'].replace('/new/','/main/')) for t in tk]
        for t in m:
            if '#walk-' in t['url']:t['pre']='#walk-start'
        put(next(names),m,'main')
json.dump(out,open(f'{R}.json','w'));print(out)
