#!/usr/bin/env python3
"""Independent, standard-library-only RoT save v0.1b regression audit."""
import csv, pathlib, sys
P=pathlib.Path(__file__).resolve().parent
C=['death_poison','paralysis_petrification','dragon_breath','wands','spells']
def load(name):
 with (P/name).open(encoding='utf-8',newline='') as f:return list(csv.DictReader(f))
def bands(file,key):
 result={}
 for row in load(file):
  result.setdefault(row[key],[]).append((int(row['level_from']),int(row['level_to']),[int(row[c]) for c in C]))
 return result
def at(data,key,lv):
 hits=[vals for a,b,vals in data[key] if a<=lv<=b]
 assert len(hits)==1,(key,lv,hits)
 return hits[0]
def succeeds(roll, final_bonus):
 return roll + final_bonus >= 15

def run():
 # A situational modifier can cross the threshold without changing the table bonus.
 assert not succeeds(1, 13)
 assert succeeds(1, 13 + 1)
 assert not succeeds(20, -6)
 assert succeeds(20, -5)
 base=bands('class_bx_descending.csv','class')
 reference=bands('bx_demihuman_reference.csv','build_id')
 races={r['race']:(int(r['save_growth_cap']),[int(r[c]) for c in C]) for r in load('racial_bonus.csv')}
 builds={r['build_id']:(r['race'],[r['class_1']]+([r['class_2']] if r['class_2'] else [])) for r in load('builds.csv')}
 generated=load('rot_save_all_12_builds.csv')
 expected_rows=sum(races[race][0] for race,_ in builds.values())
 assert len(generated)==expected_rows==134,'each build from level 1 to its racial maximum level required'
 seen=set(); comparisons=[]
 for row in generated:
  bid=row['build_id']; lv=int(row['level']); assert bid in builds
  race,classes=builds[bid]; cap,bonus=races[race]
  assert 1<=lv<=cap,(bid,lv,'outside racial maximum level')
  assert (bid,lv) not in seen;seen.add((bid,lv))
  t=[min(at(base,cl,min(lv,cap))[i] for cl in classes)-bonus[i] for i in range(5)]
  for i,c in enumerate(C):
   assert int(row['descending_'+c])==t[i],(bid,lv,c,'descending')
   base_bonus=15-t[i]
   assert int(row['ascending_'+c])==base_bonus,(bid,lv,c,'ascending')
   expected_pct=sum(succeeds(roll,base_bonus) for roll in range(1,21))*5
   assert int(row['success_pct_'+c])==expected_pct,(bid,lv,c,'probability')
  if bid.startswith('human_') and lv<=14: ref=at(base,classes[0],lv)
  elif bid in reference and lv<=cap: ref=at(reference,bid,lv)
  else:continue
  for i,c in enumerate(C):
   comparisons.append((bid,lv,c,ref[i],t[i],15-t[i],(21-ref[i])*5,(21-t[i])*5,int(ref[i]==t[i]),t[i]-ref[i]))
 audit=load('bx_comparison_audit.csv')
 assert len(audit)==len(comparisons)==430
 fields=['build_id','level','category','bx_target','rot_target','rot_bonus_dc15','bx_success_pct','rot_success_pct','match','target_difference_rot_minus_bx']
 for row,expected in zip(audit,comparisons):
  assert tuple(str(row[k]) for k in fields)==tuple(map(str,expected)),('audit discrepancy',row,expected)
 assert sum(a[8] for a in comparisons)==409
 assert all(a[8] for a in comparisons if a[0].startswith('human_'))
 for bid,lv in [('elf_fighter_magic_user',10),('dwarf_fighter',12),('halfling_fighter',8)]:
  assert all(a[8] for a in comparisons if a[0]==bid and a[1]==lv)
 assert {b for b,_ in seen}==set(builds)
 print('PASS: 134 level-build rows (level 1 to racial maximum); 670 category values; DC15 transformation and roll boundaries (1 and 20); 430 B/X audit cells; 409 matches / 21 documented differences; all 7 cap-level builds match.')
if __name__=='__main__':
 try:run()
 except Exception as e:
  print('FAIL:',repr(e),file=sys.stderr);sys.exit(1)
