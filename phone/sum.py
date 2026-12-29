import json,sys,collections as C
R=sys.argv[1];who={n:(s,w) for n,s,w in json.load(open(f'/home/claude/visit/{R}.json'))};S=json.load(open(f'/home/claude/visit/scores/{R}.json'))
S=[x for x in S if x['visitor'] in who and 'test fault' not in (x.get('note')or'').lower()]
print('entries',len(S))
def row(L):
    n=len(L);return f"success {sum(x['success'] for x in L)}/{n} {100*sum(x['success'] for x in L)/n:4.0f}% | presses {sum(x['presses'] for x in L)/n:.2f} | wrong {sum(x['wrong'] for x in L):3d} ({sum(x['wrong'] for x in L)/n:.2f} a task) | clean first time {sum(x['success'] and not x['wrong'] for x in L)/n*100:3.0f}% | as expected {100*sum(x['matched'] for x in L)/max(1,sum(x['judged'] for x in L)):3.0f}% | over 3 presses {sum(x['presses']>3 for x in L)}"
for s in sorted({v[0] for v in who.values()}):
    L=[x for x in S if who[x['visitor']][0]==s];print(f'\n{s:4s} all      ',row(L));print('     touch only',row([x for x in L if who[x['visitor']][1]!='35k']))
    for t in dict.fromkeys(x['task'] for x in L):
        T=[x for x in L if x['task']==t];print(f"     {t:18s} ok {sum(x['success'] for x in T)}/{len(T)} presses {sum(x['presses'] for x in T)/len(T):.1f} wrong {sum(x['wrong'] for x in T)/len(T):.1f}",' '.join(f"[{x['visitor']}: {x['note']}]" for x in T if x.get('note') and (x['wrong'] or not x['success'])))
