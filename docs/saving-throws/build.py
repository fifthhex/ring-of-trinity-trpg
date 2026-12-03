import csv,json,pathlib,collections
p=pathlib.Path(__file__).parent
CATS=['death_poison','paralysis_petrification','dragon_breath','wands','spells']
base={
'fighter':[(1,3,[12,14,15,13,16]),(4,6,[10,12,13,11,14]),(7,9,[8,10,10,9,12]),(10,12,[6,8,8,7,10]),(13,14,[4,6,5,5,8])],
'cleric':[(1,4,[11,14,16,12,15]),(5,8,[9,12,14,10,12]),(9,12,[6,9,11,7,9]),(13,14,[3,7,8,5,7])],
'magic_user':[(1,5,[13,13,16,14,15]),(6,10,[11,11,14,12,12]),(11,14,[8,8,11,9,8])],
'thief':[(1,4,[13,13,16,14,15]),(5,8,[12,11,14,13,13]),(9,12,[10,9,12,11,10]),(13,14,[8,7,10,9,8])]}
races={'human':{'cap':14,'bonus':[0,0,0,0,0]},'elf':{'cap':10,'bonus':[0,0,0,0,2]},'dwarf':{'cap':12,'bonus':[4,4,4,4,4]},'halfling':{'cap':8,'bonus':[4,4,3,4,4]}}
builds={'human_fighter':('human',['fighter']),'human_cleric':('human',['cleric']),'human_magic_user':('human',['magic_user']),'human_thief':('human',['thief']),'elf_fighter':('elf',['fighter']),'elf_magic_user':('elf',['magic_user']),'elf_cleric':('elf',['cleric']),'elf_fighter_magic_user':('elf',['fighter','magic_user']),'elf_thief':('elf',['thief']),'dwarf_fighter':('dwarf',['fighter']),'halfling_fighter':('halfling',['fighter']),'halfling_thief':('halfling',['thief'])}
bx_demihuman={'elf_fighter_magic_user':[(1,3,[12,13,15,13,15]),(4,6,[10,11,13,11,12]),(7,9,[8,9,10,9,10]),(10,10,[6,8,8,7,8])], 'dwarf_fighter':[(1,3,[8,10,13,9,12]),(4,6,[6,8,10,7,10]),(7,9,[4,6,7,5,8]),(10,12,[2,4,4,3,6])], 'halfling_fighter':[(1,3,[8,10,13,9,12]),(4,6,[6,8,10,7,10]),(7,8,[4,6,7,5,8])]}
def target(cls,level):
 for a,b,vals in base[cls]:
  if a<=level<=b:return vals
 raise ValueError((cls,level))
def expected(bid,level):
 race,classes=builds[bid]; lv=min(level,races[race]['cap']); return [min(target(c,lv)[i] for c in classes)-races[race]['bonus'][i] for i in range(5)]
def bx(bid,lv):
 if bid.startswith('human_'):return target(builds[bid][1][0],lv)
 for a,b,v in bx_demihuman[bid]:
  if a<=lv<=b:return v
 raise ValueError((bid,lv))
def write_csv(name,fields,rows):
 with (p/name).open('w',encoding='utf-8',newline='') as f:
  w=csv.writer(f);w.writerow(fields);w.writerows(rows)
write_csv('class_bx_descending.csv',['class','level_from','level_to']+CATS,[(c,a,b,*v) for c,r in base.items() for a,b,v in r])
write_csv('racial_bonus.csv',['race','save_growth_cap']+CATS,[(r,d['cap'],*d['bonus']) for r,d in races.items()])
write_csv('builds.csv',['build_id','race','class_1','class_2'],[(bid,r,*((cs+[''])[:2])) for bid,(r,cs) in builds.items()])
write_csv('bx_demihuman_reference.csv',['build_id','level_from','level_to']+CATS,[(bid,a,b,*v) for bid,rows in bx_demihuman.items() for a,b,v in rows])
rows=[]; audits=[]
for bid,(race,classes) in builds.items():
 for lv in range(1,races[race]['cap']+1):
  v=expected(bid,lv)
  rows.append([bid,lv,*v,*[15-x for x in v],*[max(0,min(20,21-x))*5 for x in v]])
  if bid.startswith('human_') and lv>14:continue
  if bid in bx_demihuman and lv>races[race]['cap']:continue
  if not bid.startswith('human_') and bid not in bx_demihuman:continue
  ref=bx(bid,lv)
  for i,k in enumerate(CATS):
   t=v[i]; original=ref[i]; audits.append([bid,lv,k,original,t,15-t,(21-original)*5,(21-t)*5,int(original==t),t-original])
write_csv('rot_save_all_12_builds.csv',['build_id','level']+['descending_'+c for c in CATS]+['ascending_'+c for c in CATS]+['success_pct_'+c for c in CATS],rows)
write_csv('bx_comparison_audit.csv',['build_id','level','category','bx_target','rot_target','rot_bonus_dc15','bx_success_pct','rot_success_pct','match','target_difference_rot_minus_bx'],audits)
count=collections.Counter(); mismatches=collections.Counter()
for a in audits:
 count[a[0]]+=1
 if not a[8]:mismatches[a[0]]+=1
print('AUDIT:',len(audits),'matches',sum(a[8] for a in audits),'mismatches',sum(not a[8] for a in audits))
for bid in count:print(bid,count[bid]-mismatches[bid],count[bid])
print('minimum target',min(row[2:7][0] for row in rows))
