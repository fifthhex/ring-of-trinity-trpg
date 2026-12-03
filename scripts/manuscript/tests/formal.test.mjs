import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync,spawn} from 'node:child_process';
import YAML from 'yaml';
import {readProjectFile,parseDocument,sha256,manuscriptFileStem} from '../document.mjs';
import {inventory,nextIdentity,gitRead} from '../identity.mjs';
import {prepareGeneration,checkGeneration,finalizeGeneration,finalizeMany,createAuditHandoff,inspectEvidence,workflowMarkdown,handoffMarkdown} from '../workflow.mjs';
import {validateManuscript} from '../engine.mjs';

const project=fs.realpathSync(fileURLToPath(new URL('../../../',import.meta.url))),head='a'.repeat(40);
const input='content/ja/rules/cbt/rl-cbt-001.md';
const specs=['docs/specifications/manuscript-md-schema.md','docs/specifications/content-md-schema.md','docs/specifications/rule-id-policy.md',
  'docs/rule-stat-block-schema.md','docs/decisions/2026-11-13-manuscript-ms05-implementation-policy.md','docs/decisions/2026-11-14-manuscript-method-b-generation.md'];
function put(root,p,text){fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),text);}
const table='| 出目 | 結果 |\n|---|---|\n| 1 | 3 |\n| 2 | 4 |';
function content(id='RL-CBT-001'){
  return `---\n${YAML.stringify({rule_id:id,title:'合成試験',category:'CBT',output_language:'ja',optional_rule:false,unresolved_issues:['追加範囲は未確定'],editorial_decisions:['合成の編集留保']})}---\n\n<!-- section: stat-block -->\n\n## Rule Stat Block\n\n### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 上限 | 上限は5。 |\n\n### [RoT] 参照表\n\n${table}\n\n注記を保持する。\n\n<!-- section: rules -->\n\n## 基本ルール\n\n上限は5。\n`;
}
function fixture(t){
  const cache=path.join(project,'.cache');fs.mkdirSync(cache,{recursive:true});
  const root=fs.mkdtempSync(path.join(cache,'manuscript-formal-tests-'));
  specs.forEach(p=>put(root,p,'# Synthetic specification\n'));put(root,input,content());
  for(const p of ['AGENTS.md','docs/rot-design.md','scripts/manuscript/README.md'])put(root,p,'# Synthetic policy fixture\n');
  for(const p of ['scripts/manuscript/document.mjs','scripts/manuscript/engine.mjs','scripts/manuscript/compose.mjs','scripts/manuscript/identity.mjs',
    'scripts/manuscript/workflow.mjs','scripts/manuscript/cli.mjs','package.json','package-lock.json'])put(root,p,fs.readFileSync(path.join(project,p)));
  t.after(()=>{const real=fs.realpathSync(root);assert.equal(path.dirname(real),fs.realpathSync(cache));assert.ok(path.basename(real).startsWith('manuscript-formal-tests-'));fs.rmSync(real,{recursive:true});});
  return root;
}
function fakeGit({history=[],override}={}){
  return (root,args)=>{
    const key=args.join(' '),custom=override?.(root,args);if(custom)return custom;
    const ok=stdout=>({status:0,stdout});
    if(key==='rev-parse --is-inside-work-tree')return ok('true\n');
    if(key==='rev-parse --show-toplevel')return ok(root+'\n');
    if(key==='worktree list --porcelain')return ok('worktree '+root+'\n');
    if(key==='rev-parse --is-shallow-repository')return ok('false\n');
    if(key==='config --get extensions.partialClone')return {status:1,stdout:''};
    if(args[0]==='config'&&args[1]==='--get-regexp')return {status:1,stdout:''};
    if(key==='for-each-ref --format=%(refname) refs/replace')return ok('');
    if(key==='rev-parse --git-path info/grafts')return ok('.git/info/grafts\n');
    if(key==='rev-parse --verify HEAD'||key==='rev-list --all --reflog')return ok(head+'\n');
    if(args[0]==='ls-tree')return ok(history.map((h,i)=>`100644 blob ${String(i+1).padStart(40,'0')}\t${h.path}\0`).join(''));
    if(args[0]==='cat-file')return ok(history[Number(args[2])-1].text);
    throw Error('Unexpected read-only Git command: '+key);
  };
}
function historical(id,source=input){
  const type={RUL:'rule',SPL:'spell',MON:'monster'}[id.slice(3,6)];
  return {path:`manuscripts/ja/${type}/${manuscriptFileStem(id)}.md`,text:`---\n${YAML.stringify({id,type,language:'ja',source_content:[{path:source,rule_id:'RL-CBT-099'}]})}---\n`};
}
function ready(root,job='.cache/job',source=input){
  prepareGeneration(root,source,job);const request=path.join(root,job,'request.json'),m=parseDocument(readProjectFile(root,source));
  const body=`<!-- ms-part: rules -->\n\n### [RoT] 合成条件\n\n上限は5。\n\n### [RoT] 参照表\n\n${table}\n\n注記を保持する。\n`;
  put(root,job+'/integrated.md',body);
  const p={response_schema:'manuscript-ai-response-1',request_sha256:sha256(fs.readFileSync(request)),performed:true,
    agent:'Synthetic contract test double; not an actual AI execution',body_sha256:sha256(body),
    table_roles:m.tables.map((t,i)=>({source_line:t.line,role:i?'data':'rsb-items',reason:'Synthetic role review'})),
    coverage:[{source_line:m.tables[0].rows[0][1].line,key:'上限',classification:'RoT',quote:'上限は5。',result:'PASS',reason:'Synthetic semantic review'}],
    prose_coverage:m.nodes.filter(n=>n.section==='rules'&&n.type==='paragraph').map(n=>({source_line:n.line,quotes:[{quote:'上限は5。',classification:'RoT'}],result:'PASS',reason:'Synthetic prose review'})),
    tables:[{source_line:m.tables[1].line,result:'PASS',reason:'Synthetic placement review'}],
    review:Object.fromEntries(['prose','classification','reservations','references','notes'].map(k=>[k,{result:'PASS',reason:'Synthetic generating review'}])),
    unresolved:['追加範囲は未確定'],notes:['Synthetic generation test only']};
  put(root,job+'/response.json',JSON.stringify(p));return {job,p,body};
}
function response(root,j,mutate){const p=JSON.parse(fs.readFileSync(path.join(root,j,'response.json'),'utf8'));mutate(p);put(root,j+'/response.json',JSON.stringify(p));}
function bodyChange(root,j,fn){const name=j+'/integrated.md',text=fn(fs.readFileSync(path.join(root,name),'utf8'));put(root,name,text);response(root,j,p=>p.body_sha256=sha256(text));}
function errorCode(fn,code){assert.throws(fn,e=>e.code===code);}

function noteLinkFixture(t,sourceNote='注記は5点。[参照](rl-cbt-013.md)。'){
  const root=fixture(t);
  put(root,'content/ja/rules/cbt/rl-cbt-013.md','# Actual reference target\n');
  put(root,'content/ja/rules/cbt/rl-cbt-014.md','# Different existing target\n');
  put(root,input,content().replace('注記を保持する。',sourceNote));
  const {job}=ready(root);
  bodyChange(root,job,s=>s.replace('注記を保持する。','注記は5点。'));
  return {root,job};
}
test('formal: a table note sentence that contains a link is removed before comparison',t=>{
  const {root,job}=noteLinkFixture(t),r=checkGeneration(root,job);
  assert.equal(r.eligible,true);
  assert.equal(r.mechanical_checks.find(c=>c.name.startsWith('table:')).result,'PASS');
  assert.equal(r.mechanical_checks.find(c=>c.name==='no-reader-references').result,'PASS');
});
test('formal: a table note that was only a reference may disappear',t=>{
  const {root,job}=noteLinkFixture(t,'[参照](rl-cbt-013.md)による。');
  bodyChange(root,job,s=>s.replace('注記は5点。\n',''));
  const r=checkGeneration(root,job);
  assert.equal(r.mechanical_checks.find(c=>c.name.startsWith('table:')).result,'PASS');
});
for(const [name,change] of [
  ['kept reference wording',s=>s.replace('注記は5点。','注記は5点。参照。')],
  ['numeric note value',s=>s.replace('注記は5点','注記は6点')],
  ['new condition',s=>s.replace('注記は5点','任意で注記は5点')],
  ['extra note',s=>s.replace('注記は5点。','追加の注記。\n\n注記は5点。')]
])test('formal: table note rejects '+name,t=>{
  const {root,job}=noteLinkFixture(t);bodyChange(root,job,change);
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);
  assert.equal(r.mechanical_checks.find(c=>c.name.startsWith('table:')).result,'FAIL');
});
test('formal: a table note that keeps the link is rejected as a reader reference',t=>{
  const {root,job}=noteLinkFixture(t);bodyChange(root,job,s=>s.replace('注記は5点。','注記は5点。[参照](../../../content/ja/rules/cbt/rl-cbt-013.md)。'));
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);
  assert.equal(r.mechanical_checks.find(c=>c.name==='no-reader-references').result,'FAIL');
});
test('formal: note code text is never interpreted as a relocatable link',t=>{
  const {root,job}=noteLinkFixture(t,'注記は5点。`[参照](rl-cbt-013.md)`。');
  bodyChange(root,job,s=>s.replace('注記は5点。','注記は5点。`[参照](../../../content/ja/rules/cbt/rl-cbt-013.md)`。'));
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);
  assert.equal(r.mechanical_checks.find(c=>c.name.startsWith('table:')).result,'FAIL');
});

test('formal: analysis packet is one-source, unissued and does not pretend to run AI',t=>{
  const root=fixture(t),original=sha256(fs.readFileSync(path.join(root,input))),r=prepareGeneration(root,input,'.cache/job');
  assert.equal(r.ai_integration_performed,false);assert.equal(r.formal_id_issued,false);
  const packet=JSON.parse(fs.readFileSync(path.join(root,r.job,'request.json'),'utf8'));
  assert.equal(packet.source.sha256,original);assert.equal(packet.tables.length,2);assert.match(packet.original_text,/追加範囲は未確定/);
  errorCode(()=>checkGeneration(root,r.job),'AI_NOT_EXECUTED');errorCode(()=>prepareGeneration(root,input,'.cache/job'),'OUTPUT_EXISTS');
});
test('formal: eligible generating-agent review publishes strict metadata and blind audit handoff',t=>{
  const root=fixture(t),{job}=ready(root),r=finalizeGeneration(root,job,{git:fakeGit()});
  assert.equal(r.target.id,'MS-RUL-000001');assert.equal(r.generated_pass,true);assert.equal(r.independent_audit.performed,false);
  assert.equal(r.ig_q.length,12);assert.ok(r.ig_q.every(c=>c.result==='PASS'&&c.independent_audit===false));
  const model=parseDocument(readProjectFile(root,r.target.path,['manuscripts']),'manuscript');
  assert.equal(model.metadata.status,'generated');assert.equal(model.metadata.editorial.rsb_review.status,'pending');
  assert.deepEqual(model.metadata.ms_unresolved,['追加範囲は未確定']);assert.equal(model.tables.length,1);
  assert.equal(validateManuscript(root,r.target.path).summary.errors,0);
  const saved=JSON.parse(fs.readFileSync(path.join(root,job,'generation.json'),'utf8'));
  assert.equal(fs.readFileSync(path.join(root,job,'generation.md'),'utf8'),workflowMarkdown(saved));
  const handoff=JSON.parse(fs.readFileSync(path.join(root,job,'handoff.json'),'utf8'));
  assert.equal(fs.readFileSync(path.join(root,job,'handoff.md'),'utf8'),handoffMarkdown(handoff));
  assert.ok(handoff.defer_until_initial_assessment.some(p=>p.endsWith('response.json')));
  assert.equal(fs.existsSync(path.join(root,job,'candidate.md')),false);assert.equal(fs.existsSync(path.join(root,'manuscripts/.generation-lock')),false);
  assert.equal(inspectEvidence(root,job+'/generation.json').result,'PASS');
});
test('formal: all namespace maxima include deleted historical manuscript blobs',t=>{
  const root=fixture(t),history=[historical('MS-RUL-000007','content/other.md'),historical('MS-SPL-000012','content/spell.md'),historical('MS-MON-000003','content/monster.md')];
  const scan=inventory(root,{git:fakeGit({history})});
  assert.equal(nextIdentity(scan,'RUL'),'MS-RUL-000008');assert.equal(nextIdentity(scan,'SPL'),'MS-SPL-000013');assert.equal(nextIdentity(scan,'MON'),'MS-MON-000004');
  const {job}=ready(root);assert.equal(finalizeGeneration(root,job,{git:fakeGit({history})}).target.id,'MS-RUL-000008');
});
test('formal: historical source declaration prevents duplicate initial generation',t=>{
  const root=fixture(t),{job}=ready(root);errorCode(()=>finalizeGeneration(root,job,{git:fakeGit({history:[historical('MS-RUL-000009')]})}),'DUPLICATE_SOURCE');
});
test('formal: current source duplicate never advances to another ID',t=>{
  const root=fixture(t),a=ready(root,'.cache/first');const r=finalizeGeneration(root,a.job,{git:fakeGit()});
  const bytes=fs.readFileSync(path.join(root,r.target.path));ready(root,'.cache/second');errorCode(()=>finalizeGeneration(root,'.cache/second',{git:fakeGit()}),'DUPLICATE_SOURCE');
  assert.deepEqual(fs.readFileSync(path.join(root,r.target.path)),bytes);
});
test('formal: missing Content and malformed RSB are rejected before packet creation',t=>{
  const root=fixture(t);errorCode(()=>prepareGeneration(root,'content/missing.md','.cache/a'),'ENOENT');
  put(root,input,content().replace('| 1 | 3 |','| 1 |'));errorCode(()=>prepareGeneration(root,input,'.cache/b'),'CONTENT_INVALID');
});
test('formal: missing required metadata is not filled with invented values',t=>{
  const root=fixture(t);put(root,input,content().replace('title: 合成試験\n',''));errorCode(()=>prepareGeneration(root,input,'.cache/job'),'CONTENT_INVALID');
});
test('formal: unperformed or revision-mismatched AI response cannot finalize',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.performed=false);errorCode(()=>finalizeGeneration(root,job,{git:fakeGit()}),'AI_NOT_EXECUTED');
  response(root,job,p=>{p.performed=true;p.request_sha256='0'.repeat(64);});errorCode(()=>checkGeneration(root,job),'AI_REVISION_MISMATCH');
});
test('formal: incomplete RSB correspondence and review-required semantics block publication',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.coverage=[]);assert.equal(checkGeneration(root,job).eligible,false);
  errorCode(()=>finalizeGeneration(root,job,{git:fakeGit()}),'GENERATION_REVIEW_REQUIRED');
  response(root,job,p=>p.review.prose.result='REVIEW_REQUIRED');assert.equal(checkGeneration(root,job).eligible,false);
});
test('formal: a semantic review hold alone cannot become Generated PASS',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.tables[0].result='REVIEW_REQUIRED');
  const r=checkGeneration(root,job);assert.equal(r.mechanical_checks.some(c=>c.result==='FAIL'),false);assert.equal(r.eligible,false);assert.equal(r.generated_pass,false);
});
test('formal: missing, reordered and changed table cells fail exact source comparison',t=>{
  const root=fixture(t),{job,body}=ready(root);
  for(const changed of [body.replace(table,''),body.replace('| 1 | 3 |','| 1 | 8 |'),body.replace('| 1 | 3 |\n| 2 | 4 |','| 2 | 4 |\n| 1 | 3 |')]){
    put(root,job+'/integrated.md',changed);response(root,job,p=>p.body_sha256=sha256(changed));assert.equal(checkGeneration(root,job).eligible,false);
  }
});
test('formal: missing note and wrong classification cannot pass',t=>{
  const root=fixture(t),{job,body}=ready(root);bodyChange(root,job,s=>s.replace('注記を保持する。',''));assert.equal(checkGeneration(root,job).eligible,false);
  put(root,job+'/integrated.md',body);response(root,job,p=>p.body_sha256=sha256(body));bodyChange(root,job,s=>s.replaceAll('[RoT]','[互換]'));assert.equal(checkGeneration(root,job).eligible,false);
});
test('formal: invalid references and lost unresolved scope block generation',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s+'\n[missing](../../../content/missing.md)\n');assert.equal(checkGeneration(root,job).eligible,false);
  response(root,job,p=>p.unresolved=[]);errorCode(()=>checkGeneration(root,job),'RESERVATION_LOSS');
});
test('formal: source or specification change invalidates a prepared input',t=>{
  const root=fixture(t),{job}=ready(root);fs.appendFileSync(path.join(root,specs[0]),'changed\n');errorCode(()=>checkGeneration(root,job),'INPUT_CHANGED');
});
test('formal: unavailable, shallow, partial, or replaced history stops allocation',t=>{
  const root=fixture(t);
  for(const [key,value,code] of [
    ['rev-list --all --reflog',{status:128,stdout:''},'HISTORY_UNAVAILABLE'],
    ['rev-parse --is-shallow-repository',{status:0,stdout:'true\n'},'HISTORY_INCOMPLETE'],
    ['config --get extensions.partialClone',{status:0,stdout:'origin\n'},'HISTORY_INCOMPLETE'],
    ['for-each-ref --format=%(refname) refs/replace',{status:0,stdout:'refs/replace/opaque\n'},'HISTORY_INCOMPLETE']])
    errorCode(()=>inventory(root,{git:fakeGit({override:(_,a)=>a.join(' ')===key?value:null})}),code);
});
test('formal: slug spell and monster manuscripts are outside the numbered inventory',t=>{
  const root=fixture(t);
  put(root,'manuscripts/ja/spell/ms-spell-bless.md','---\nid: ms-spell-bless\ntype: spell\n---\n');
  put(root,'manuscripts/ja/monster/ms-monster-bat.md','---\nid: ms-monster-bat\ntype: monster\n---\n');
  const history=[historical('MS-SPL-000004','content/spell.md'),
    {path:'manuscripts/ja/spell/ms-spell-bless.md',text:'---\nid: ms-spell-bless\ntype: spell\n---\n'},
    {path:'manuscripts/ja/monster/ms-monster-bat.md',text:'not frontmatter'}];
  const scan=inventory(root,{git:fakeGit({history})});
  assert.equal(nextIdentity(scan,'SPL'),'MS-SPL-000005');assert.equal(nextIdentity(scan,'MON'),'MS-MON-000001');
  assert.ok(scan.current.every(m=>/^MS-/.test(m.id)));
  errorCode(()=>inventory(root,{git:fakeGit({history:[{path:'manuscripts/ja/rule/ms-spell-bless.md',text:'not frontmatter'}]})}),'IDENTITY_UNREADABLE');
});
test('formal: history under the former ms-rul- filename still counts, and a mismatched one conflicts',t=>{
  const root=fixture(t),old={path:'manuscripts/ja/rule/ms-rul-000030.md',text:historical('MS-RUL-000030').text};
  assert.equal(nextIdentity(inventory(root,{git:fakeGit({history:[old]})})),'MS-RUL-000031');
  const wrong={path:'manuscripts/ja/rule/ms-rul-000031.md',text:historical('MS-RUL-000030').text};
  errorCode(()=>inventory(root,{git:fakeGit({history:[wrong]})}),'IDENTITY_CONFLICT');
  const current=historical('MS-RUL-000005');put(root,'manuscripts/ja/rule/ms-rul-000005.md',current.text);
  errorCode(()=>inventory(root,{git:fakeGit()}),'IDENTITY_LOCATION');
});
test('formal: unparseable historical identity and current ID collisions stop allocation',t=>{
  const root=fixture(t),bad=historical('MS-RUL-000002');bad.text='not frontmatter';errorCode(()=>inventory(root,{git:fakeGit({history:[bad]})}),'IDENTITY_UNREADABLE');
  const h=historical('MS-RUL-000001');put(root,h.path,h.text);put(root,'manuscripts/en/rule/ms-rule-000001.md',h.text.replace('language: ja','language: en'));
  errorCode(()=>inventory(root,{git:fakeGit()}),'IDENTITY_CONFLICT');
});
test('formal: exclusive target race cannot overwrite an existing file',t=>{
  const root=fixture(t),{job}=ready(root);let target;
  assert.throws(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{beforeCommit({destination}){target=destination;put(root,destination,'existing sentinel');}}}));
  assert.equal(fs.readFileSync(path.join(root,target),'utf8'),'existing sentinel');
});
test('formal: dedicated lock prevents concurrent writers and is never stolen',t=>{
  const root=fixture(t),{job}=ready(root);put(root,'manuscripts/.generation-lock/owner.json','{"token":"another owner"}');
  errorCode(()=>finalizeGeneration(root,job,{git:fakeGit()}),'GENERATION_LOCKED');assert.equal(fs.readFileSync(path.join(root,'manuscripts/.generation-lock/owner.json'),'utf8'),'{"token":"another owner"}');
});
test('formal: changed source immediately before commit is detected without a final file',t=>{
  const root=fixture(t),{job}=ready(root);
  errorCode(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{beforeCommit(){fs.appendFileSync(path.join(root,input),'\nchanged');}}}),'INPUT_CHANGED');
  assert.equal(fs.existsSync(path.join(root,'manuscripts/ja/rule/ms-rule-000001.md')),false);
});
test('formal: batch partial success retains prior completed manuscripts',t=>{
  const root=fixture(t),a=ready(root,'.cache/a');prepareGeneration(root,input,'.cache/unexecuted');
  const results=finalizeMany(root,[a.job,'.cache/unexecuted'],{git:fakeGit()});assert.equal(results[0].completed,true);assert.equal(results[1].completed,false);
  assert.ok(fs.existsSync(path.join(root,results[0].result.target.path)));
});
test('formal: post-publication failure preserves the complete manuscript and reports commitment',t=>{
  const root=fixture(t),{job}=ready(root);let target;
  assert.throws(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{afterCommit({destination}){target=destination;throw Error('simulated report failure');}}}),e=>e.committed===true);
  assert.equal(validateManuscript(root,target).summary.errors,0);
});
test('formal: changed manuscript/source evidence is reported without rewriting approval',t=>{
  const root=fixture(t),{job}=ready(root),r=finalizeGeneration(root,job,{git:fakeGit()});
  const original=fs.readFileSync(path.join(root,job,'generation.json'));fs.appendFileSync(path.join(root,r.target.path),'\neditorial change\n');
  const changed=inspectEvidence(root,job+'/generation.json');assert.equal(changed.result,'REVIEW_REQUIRED');assert.equal(changed.previous_results_reusable,false);
  assert.deepEqual(fs.readFileSync(path.join(root,job,'generation.json')),original);
  assert.equal(parseDocument(readProjectFile(root,r.target.path,['manuscripts']),'manuscript').metadata.status,'generated');
});
test('formal: Preview checking does not relax the formal input scope',t=>{
  const root=fixture(t),{job}=ready(root);assert.equal(checkGeneration(root,job).eligible,true);
  assert.ok(validateManuscript(root,job+'/integrated.md').diagnostics.some(d=>d.code==='INPUT_SCOPE'));
});
test('formal: output path restrictions prevent writes to authoritative directories',t=>{
  const root=fixture(t);errorCode(()=>prepareGeneration(root,input,'manuscripts/job'),'JOB_SCOPE');errorCode(()=>prepareGeneration(root,input,'../escape'),'JOB_SCOPE');
});

test('formal: forged request metadata is rejected even after its response hash is updated',t=>{
  const root=fixture(t),{job}=ready(root),file=path.join(root,job,'request.json');const request=JSON.parse(fs.readFileSync(file,'utf8'));
  request.metadata.title='unverified replacement';fs.writeFileSync(file,JSON.stringify(request));response(root,job,p=>p.request_sha256=sha256(fs.readFileSync(file)));
  errorCode(()=>checkGeneration(root,job),'REQUEST_INVALID');
});
test('formal: changed numeric literals cannot hide behind a PASS self-declaration',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s.replace('上限は5。','上限は6。'));
  response(root,job,p=>{p.coverage[0].quote='上限は6。';p.prose_coverage[0].quotes[0].quote='上限は6。';});
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);assert.ok(r.mechanical_checks.some(c=>c.name.startsWith('rsb-mechanical-literals')&&c.result==='FAIL'));
});
test('formal: an omitted original prose/example mapping blocks finalization',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.prose_coverage=[]);assert.equal(checkGeneration(root,job).eligible,false);
});
test('formal: table delimiter formatting can change while all ordered cells stay equal',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s.replace('|---|---|','| --- | --- |'));assert.equal(checkGeneration(root,job).eligible,true);
});
test('formal: restructured tables stay REVIEW_REQUIRED rather than being certified',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.tables[0].mode='reconstructed');const r=checkGeneration(root,job);
  assert.equal(r.eligible,false);assert.ok(r.mechanical_checks.some(c=>c.name.startsWith('table:')&&c.result==='REVIEW_REQUIRED'));
});
test('formal: unresolved generation can be handed to independent audit without issuing an ID',t=>{
  const root=fixture(t),{job}=ready(root);response(root,job,p=>p.tables[0].result='REVIEW_REQUIRED');
  const h=createAuditHandoff(root,job,'.cache/audit');assert.equal(h.target.kind,'unissued-candidate');assert.equal(h.independent_audit.performed,false);
  assert.equal(h.publication_approval.granted,false);assert.equal(fs.existsSync(path.join(root,'manuscripts')),false);
});
test('formal: all reader paragraphs require source-supported classification',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s+'\n## 無分類\n\n追加の説明。\n');assert.equal(checkGeneration(root,job).eligible,false);
});
test('formal: external links are rejected as reader references without being fetched',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s+'\n[external](https://example.invalid/rule)\n');const r=checkGeneration(root,job);
  assert.equal(r.eligible,false);assert.equal(r.mechanical_checks.find(c=>c.name==='no-reader-references').result,'FAIL');
});
test('formal: current untracked maxima are counted and malformed legacy allocation records stop',t=>{
  const root=fixture(t),h=historical('MS-RUL-000021','content/other.md');put(root,h.path,h.text);
  assert.equal(nextIdentity(inventory(root,{git:fakeGit()})),'MS-RUL-000022');
  const legacy={path:'manuscripts/registry/ms-ids.csv',text:'id\nMS-RUL-000100\n'};
  errorCode(()=>inventory(root,{git:fakeGit({history:[legacy]})}),'HISTORY_UNREADABLE');
});
test('formal: wrong Git root and additional worktrees are known safety limits',t=>{
  const root=fixture(t);
  errorCode(()=>inventory(root,{git:fakeGit({override:(_,a)=>a.join(' ')==='worktree list --porcelain'?{status:0,stdout:'worktree a\nworktree b\n'}:null})}),'MULTIPLE_WORKTREES_UNVERIFIED');
  errorCode(()=>inventory(root,{git:fakeGit({override:(_,a)=>a.join(' ')==='rev-parse --show-toplevel'?{status:0,stdout:project+'\n'}:null})}),'HISTORY_ROOT_MISMATCH');
});

test('formal: atomic publication refuses a target appearing after the final identity scan',t=>{
  const root=fixture(t),{job}=ready(root);let target;
  assert.throws(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{beforeLink({destination}){target=destination;put(root,destination,'race sentinel');}}}),e=>e.code==='EEXIST'&&e.committed===false);
  assert.equal(fs.readFileSync(path.join(root,target),'utf8'),'race sentinel');
});
test('formal: actual child-process interruption before publication leaves lock and no final file',t=>{
  const root=fixture(t),{job}=ready(root),worker=fileURLToPath(new URL('./formal-worker.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[worker,root,job,'crash-before'],{encoding:'utf8'});
  assert.equal(result.status,71,result.stderr);assert.equal(fs.existsSync(path.join(root,'manuscripts/ja/rule/ms-rule-000001.md')),false);
  assert.ok(fs.existsSync(path.join(root,'manuscripts/.generation-lock/owner.json')));
  assert.ok(fs.existsSync(path.join(root,job,'candidate.md')));ready(root,'.cache/retry');
  errorCode(()=>finalizeGeneration(root,'.cache/retry',{git:fakeGit()}),'GENERATION_LOCKED');
});
test('formal: actual child-process interruption after publication leaves a complete manuscript',t=>{
  const root=fixture(t),{job}=ready(root),worker=fileURLToPath(new URL('./formal-worker.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[worker,root,job,'crash-after'],{encoding:'utf8'});
  assert.equal(result.status,72,result.stderr);const output='manuscripts/ja/rule/ms-rule-000001.md';
  assert.equal(validateManuscript(root,output).summary.errors,0);
  assert.deepEqual(fs.readFileSync(path.join(root,output)),fs.readFileSync(path.join(root,job,'candidate.md')));
  assert.ok(fs.existsSync(path.join(root,'manuscripts/.generation-lock/owner.json')));
});
test('formal: two real processes share one dedicated generation lock',async t=>{
  const root=fixture(t),{job}=ready(root),worker=fileURLToPath(new URL('./formal-worker.mjs',import.meta.url));
  const child=spawn(process.execPath,[worker,root,job,'wait'],{stdio:'pipe'});let stderr='';child.stderr.on('data',d=>stderr+=d);
  const done=new Promise((resolve,reject)=>{child.on('exit',resolve);child.on('error',reject);});
  try{
    const until=Date.now()+10000;
    while(!fs.existsSync(path.join(root,'.cache/worker-ready'))){if(Date.now()>until)throw Error(stderr||'Worker not ready');await new Promise(r=>setTimeout(r,20));}
    ready(root,'.cache/other');errorCode(()=>finalizeGeneration(root,'.cache/other',{git:fakeGit()}),'GENERATION_LOCKED');
  }finally{fs.writeFileSync(path.join(root,'.cache/worker-release'),'release');}
  assert.equal(await done,0,stderr);assert.equal(validateManuscript(root,'manuscripts/ja/rule/ms-rule-000001.md').summary.errors,0);
});

test('formal: a formula rewritten as prose passes when its numbers are kept',t=>{
  const root=fixture(t);put(root,input,content().replace('| 上限 | 上限は5。 |','| 上限 | 上限は5。`X = 2 + B`。 |'));
  const {job}=ready(root);
  bodyChange(root,job,s=>s.replace('上限は5。','上限は5。Xは、ボーナスに2を加えた値である。'));
  response(root,job,p=>p.coverage[0].quote='上限は5。Xは、ボーナスに2を加えた値である。');
  const r=checkGeneration(root,job);
  assert.ok(r.mechanical_checks.filter(c=>c.name.startsWith('rsb-mechanical-literals:')).every(c=>c.result==='PASS'));
});
test('formal: numbers inside removed references are not required in the manuscript',t=>{
  const root=fixture(t);put(root,'content/ja/rules/cbt/rl-cbt-013.md','# Actual reference target\n');
  put(root,input,content().replace('| 上限 | 上限は5。 |','| 上限 | 上限は5。詳細は[RL-CBT-013](rl-cbt-013.md)による。 |'));
  const {job}=ready(root);
  const r=checkGeneration(root,job);
  assert.ok(r.mechanical_checks.filter(c=>c.name.startsWith('rsb-mechanical-literals:')).every(c=>c.result==='PASS'));
  assert.equal(r.mechanical_checks.find(c=>c.name==='no-reader-references').result,'PASS');
});
test('formal: source page citations are not required in the manuscript',t=>{
  const root=fixture(t);put(root,input,content().replace('| 上限 | 上限は5。 |','| 上限 | X20では上限は5。B26の記載とは異なる。v0.1bでも同じ。詳細は017による。 |'));
  const {job}=ready(root);
  const r=checkGeneration(root,job);
  assert.ok(r.mechanical_checks.filter(c=>c.name.startsWith('rsb-mechanical-literals:')).every(c=>c.result==='PASS'));
});
test('formal: a formula rewritten as prose fails when a number is lost',t=>{
  const root=fixture(t);put(root,input,content().replace('| 上限 | 上限は5。 |','| 上限 | 上限は5。`X = 2 + B`。 |'));
  const {job}=ready(root);
  bodyChange(root,job,s=>s.replace('上限は5。','上限は5。Xは、ボーナスに少し加えた値である。'));
  response(root,job,p=>p.coverage[0].quote='上限は5。Xは、ボーナスに少し加えた値である。');
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);
  assert.ok(r.mechanical_checks.some(c=>c.name.startsWith('rsb-mechanical-literals:')&&c.result==='FAIL'));
});
test('formal: final-directory redirection is rejected before linking the staged file',t=>{
  const root=fixture(t),{job}=ready(root);const other=path.join(root,'.cache/redirect');fs.mkdirSync(other);
  errorCode(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{beforeLink(){
    const dir=path.join(root,'manuscripts/ja/rule');assert.ok(fs.realpathSync(dir).startsWith(fs.realpathSync(root)+path.sep));
    fs.rmdirSync(dir);fs.symlinkSync(other,dir,process.platform==='win32'?'junction':'dir');
  }}}),'OUTPUT_REDIRECTION');
  assert.equal(fs.existsSync(path.join(other,'ms-rule-000001.md')),false);
});
test('formal: CLI exposes preparation but cannot finalize an unexecuted AI job',t=>{
  const root=fixture(t); // CLI root intentionally stays the actual repository; use an isolated job inside its cache.
  const job=path.relative(project,path.join(root,'.cache/job')).split(path.sep).join('/');
  const source=path.relative(project,path.join(root,input)).split(path.sep).join('/');
  // Authoritative input scope rejects this fixture path; it is not promoted to real Content.
  const bad=spawnSync(process.execPath,['scripts/manuscript/cli.mjs','prepare',source,'--out',job],{cwd:project,encoding:'utf8'});
  assert.equal(bad.status,2);assert.match(bad.stderr,/INPUT_SCOPE/);
  const help=spawnSync(process.execPath,['scripts/manuscript/cli.mjs','--help'],{cwd:project,encoding:'utf8'});
  assert.equal(help.status,0);assert.match(help.stdout,/prepare/);assert.match(help.stdout,/handoff/);
});

test('formal: real read-only Git adapter resolves this repository without fetching or writing',()=>{
  const r=gitRead(project,['rev-parse','--verify','HEAD']);assert.equal(r.status,0);assert.match(r.stdout.trim(),/^[a-f0-9]{40,64}$/);
  const scan=inventory(project);assert.equal(scan.history.head,r.stdout.trim());
  for(const k of ['RUL','SPL','MON'])assert.ok(Number.isInteger(scan.maximum[k])&&scan.maximum[k]>=0);
});

test('formal: project policy revisions invalidate a prepared generation job',t=>{
  const root=fixture(t),{job}=ready(root);fs.appendFileSync(path.join(root,'AGENTS.md'),'Policy revision\n');
  errorCode(()=>checkGeneration(root,job),'INPUT_CHANGED');
});

test('formal: unresolved handoff locators stay unissued without changing machine results',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s+'\n<!-- ms-handoff: target="source table" dice="1d6" use="condition" -->\n');
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);assert.ok(r.mechanical_checks.some(c=>c.name.startsWith('handoff:')&&c.result==='REVIEW_REQUIRED'));
});
test('formal: ms-link notes are rejected because the body carries no references',t=>{
  const root=fixture(t),{job}=ready(root);bodyChange(root,job,s=>s+'\n<!-- ms-link: MS-RUL-000099 -->\n');
  const r=checkGeneration(root,job);assert.equal(r.eligible,false);assert.equal(r.mechanical_checks.find(c=>c.name==='no-reader-references').result,'FAIL');
});

test('formal: lock loss after publication reports committed state and does not delete another owner lock',t=>{
  const root=fixture(t),{job}=ready(root);const owner='manuscripts/.generation-lock/owner.json';
  assert.throws(()=>finalizeGeneration(root,job,{git:fakeGit(),hooks:{afterCommit(){put(root,owner,'{"token":"replacement owner"}');}}}),e=>e.code==='LOCK_LOST'&&e.committed===true);
  assert.equal(fs.readFileSync(path.join(root,owner),'utf8'),'{"token":"replacement owner"}');
  assert.ok(fs.existsSync(path.join(root,'manuscripts/ja/rule/ms-rule-000001.md')));
  assert.equal(fs.existsSync(path.join(root,job,'generation.json')),false);
});
test('formal: simultaneous historical ID collision is not mistaken for ordinary revisions',t=>{
  const root=fixture(t),a=historical('MS-RUL-000010','content/one.md'),b=historical('MS-RUL-000010','content/two.md');
  b.path=b.path.replace('manuscripts/ja/','manuscripts/en/');
  errorCode(()=>inventory(root,{git:fakeGit({history:[a,b]})}),'HISTORY_ID_CONFLICT');
});

test('formal: a promisor remote without a partialClone extension cannot trigger lazy network fetch',t=>{
  const root=fixture(t);errorCode(()=>inventory(root,{git:fakeGit({override:(_,args)=>args[0]==='config'&&args[1]==='--get-regexp'
    ?{status:0,stdout:'remote.opaque.promisor true\n'}:null})}),'HISTORY_INCOMPLETE');
});
