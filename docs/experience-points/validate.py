"""Read-only regression audit; run without Python -O."""
import csv
from pathlib import Path
from fractions import Fraction
P=Path(__file__).resolve().parent
def load(n):
    with (P/n).open(encoding='utf-8',newline='') as f:return list(csv.DictReader(f))
def indexed(n,keys,val):
    rows=load(n); d={tuple(int(r[k]) if k=='level' else r[k] for k in keys):int(r[val]) for r in rows}; assert len(d)==len(rows); return d
def run():
    assert __debug__, 'do not disable assertions'
    c=indexed('class_bx_xp.csv',['class','level'],'xp'); b=indexed('bx_demihuman_reference.csv',['build_id','level'],'xp'); p=indexed('racial_penalty.csv',['race','level'],'xp_penalty')
    assert len(c)==56 and len(b)==30 and len(p)==44
    caps={'human':14,'dwarf':12,'elf':10,'halfling':8}
    for (r,l),v in p.items():
        expected=0 if r in ('human','halfling') or l==1 else b['dwarf_fighter',l]-c['fighter',l] if r=='dwarf' else 750*2**(l-2) if l<=8 else 5000*(l-7)
        assert v==expected and v>=0
    builds=load('builds.csv'); assert len(builds)==9
    out=load('rot_xp_builds.csv'); audit=load('bx_comparison_audit.csv'); expected=[]; comp=[]
    for s in builds:
        bid,r,cl,cl2=(s[k] for k in ('build_id','race','class_1','class_2'))
        assert int(s['max_level'])==caps[r]
        assert cl2==('magic_user' if r=='elf' else '')
        last=-1
        for l in range(1,caps[r]+1):
            main=c[cl,l]; half=Fraction(c['magic_user',l],2) if cl2 else 0; assert int(half)==half
            x=main+int(half)+p[r,l]; assert x>last; last=x
            expected.append((bid,l,main,int(half),p[r,l],x))
            if s['scope']=='bx':
                v=c[cl,l] if r=='human' else b[bid,l]; comp.append((bid,l,v,x,x-v,int(x==v)))
    def check(rows,vals):
        assert len(rows)==len(vals)
        for row,v in zip(rows,vals): assert tuple(row.values())==tuple(map(str,v)),(row,v)
    check(out,expected); check(audit,comp)
    assert len(expected)==104 and len(comp)==86
    assert [(a[0],a[1],a[4]) for a in comp if not a[5]]==[('elf_fighter_magic_user',7,8000),('elf_fighter_magic_user',8,-7000)]
    assert sum(a[5] for a in comp)==84
    assert all(a[5] for a in comp if a[1]==max(z[1] for z in comp if z[0]==a[0]))
    err=sum(Fraction(abs(a[4]),a[2]) for a in comp if a[2]); print(f'PASS: 104 generated rows; 86 B/X cells; 84 matches; 2 known deviations; MAPE={float(err/79*100):.6f}%')
if __name__=='__main__':run()
