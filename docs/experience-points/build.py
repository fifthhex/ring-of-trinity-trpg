import csv
from pathlib import Path
P=Path(__file__).resolve().parent
def read(n):
    with (P/n).open(encoding='utf-8',newline='') as f: return list(csv.DictReader(f))
def write(n,fields,rows):
    with (P/n).open('w',encoding='utf-8',newline='') as f:
        w=csv.writer(f); w.writerow(fields); w.writerows(rows)
def generate():
    base={(r['class'],int(r['level'])):int(r['xp']) for r in read('class_bx_xp.csv')}
    ref={(r['build_id'],int(r['level'])):int(r['xp']) for r in read('bx_demihuman_reference.csv')}
    penalty={(r['race'],int(r['level'])):int(r['xp_penalty']) for r in read('racial_penalty.csv')}
    rows=[]; audit=[]
    for b in read('builds.csv'):
        for l in range(1,int(b['max_level'])+1):
            k=(b['build_id'],l); c=base[b['class_1'],l]; m=base['magic_user',l]//2 if b['class_2']=='magic_user' else 0; p=penalty[b['race'],l]; x=c+m+p
            rows.append((*k,c,m,p,x))
            if b['scope']=='bx':
                v=base[b['class_1'],l] if b['race']=='human' else ref[k]
                audit.append((*k,v,x,x-v,int(x==v)))
    write('rot_xp_builds.csv',['build_id','level','class_xp','mu_half_xp','racial_penalty','required_xp'],rows)
    write('bx_comparison_audit.csv',['build_id','level','bx_xp','rot_xp','difference','match'],audit)
if __name__=='__main__': generate()
