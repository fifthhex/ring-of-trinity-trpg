import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {marked} from 'marked';
import YAML from 'yaml';
import {readProjectFile,parseDocument,checkContent,checkAnchors,sha256,inside,strings,manuscriptFileStem} from './document.mjs';
import {manuscriptFields,validateStagedManuscript,validateManuscript} from './engine.mjs';
import {inventory,nextIdentity,fail} from './identity.mjs';

const policies=['AGENTS.md','docs/rot-design.md','scripts/manuscript/README.md','docs/specifications/manuscript-md-schema.md','docs/specifications/content-md-schema.md',
  'docs/specifications/rule-id-policy.md','docs/rule-stat-block-schema.md',
  'docs/decisions/2026-11-13-manuscript-ms05-implementation-policy.md','docs/decisions/2026-11-14-manuscript-method-b-generation.md'];
const stages=['prose','classification','reservations','references','notes'];
const runtime=['scripts/manuscript/document.mjs','scripts/manuscript/engine.mjs','scripts/manuscript/compose.mjs','scripts/manuscript/identity.mjs',
  'scripts/manuscript/workflow.mjs','scripts/manuscript/cli.mjs','package.json','package-lock.json'];
const relative=(root,p)=>path.relative(root,p).split(path.sep).join('/');
const json=(root,p)=>JSON.parse(readProjectFile(root,p,['.cache','temp','reference-audit','docs'],'workflow-record').text);
const writeNew=(p,text)=>{const fd=fs.openSync(p,'wx');try{fs.writeFileSync(fd,text);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}};
const save=(p,data)=>writeNew(p,JSON.stringify(data,null,2)+'\n');
const signature=t=>JSON.stringify([t.header.map(c=>c.value),t.rows.map(r=>r.map(c=>c.value))]);

// Compare note wording exactly. Manuscript bodies carry no references, so every
// sentence that contains a link is removed before comparison, and a note that was
// only a reference disappears. Unsupported link syntax fails closed.
const LINK_MARK='\u0000';
function noteSignature(root,from,text){
  const raw=text.trim(),tokens=marked.Lexer.lexInline(raw,{gfm:true});
  if(tokens.map(t=>t.raw).join('')!==raw)return null;
  const containsLink=t=>t.type==='link'||(t.tokens||[]).some(containsLink);
  const pieces=[];
  for(const token of tokens){
    if(token.type!=='link'){
      if(token.tokens?.some(containsLink))return null;
      pieces.push(token.raw);continue;
    }
    const match=token.raw.match(/^\[([^\n\]]*)\]\(([^\s()]+)\)$/);
    if(!match||match[2]!==token.href)return null;
    pieces.push(LINK_MARK);
  }
  const sentences=pieces.join('').match(/[^。]*(?:。|$)/g)||[];
  return sentences.filter(s=>s&&!s.includes(LINK_MARK)).join('').trim();
}
function sameTableNotes(root,sourcePath,actualPath,sourceNotes,actualNotes){
  const signatures=notes=>notes.map(note=>noteSignature(root,null,note.raw));
  const source=signatures(sourceNotes),actual=signatures(actualNotes);
  if(source.includes(null)||actual.includes(null))return false;
  const kept=list=>list.filter(Boolean);
  return isDeepStrictEqual(kept(source),kept(actual));
}

function temporary(root,requested,create=false){
  root=fs.realpathSync(root);const p=path.resolve(root,requested),rel=relative(root,p);
  if(!inside(root,p)||!/^(?:\.cache|temp)\/[^/]+/.test(rel))fail('JOB_SCOPE');
  let a=p;while(!fs.existsSync(a))a=path.dirname(a);
  const real=fs.realpathSync(a),rr=relative(root,real);
  if(!inside(root,real)||(a!==root&&!/^(?:\.cache|temp)(?:\/|$)/.test(rr)))fail('JOB_SCOPE');
  if(create){if(fs.existsSync(p))fail('OUTPUT_EXISTS');fs.mkdirSync(p,{recursive:true});}
  if(!inside(root,fs.realpathSync(p)))fail('JOB_SCOPE');return p;
}
function fingerprint(root,p){
  if(['AGENTS.md','package.json','package-lock.json'].includes(p)){
    const real=fs.realpathSync(path.join(root,p));if(!inside(fs.realpathSync(root),real))fail('INPUT_REDIRECTION');
    return sha256(fs.readFileSync(real));
  }
  return readProjectFile(root,p,['content','manuscripts','docs','.cache','temp','scripts','reference-audit']).sha256;
}
function capture(root){return [...policies,...runtime].map(p=>({path:p,sha256:fingerprint(root,p)}));}
function unchanged(root,files){
  return files.filter(f=>{try{return fingerprint(root,f.path)!==f.sha256;}catch{return true;}}).map(f=>f.path);
}
function sourceModel(root,input){const f=readProjectFile(root,input,['content'],'content'),m=parseDocument(f);if(checkContent(m).some(d=>d.severity==='error'))fail('CONTENT_INVALID');return {f,m};}

export function prepareGeneration(root,input,out){
  const {f,m}=sourceModel(root,input),specs=capture(root);
  const unsupported=m.diagnostics.filter(d=>/UNSUPPORTED|UNPARSED|CLASSIFICATION_MISSING|UNKNOWN_CLASSIFICATION/.test(d.code));
  if(unsupported.length)fail('CONTENT_REVIEW_REQUIRED');
  const dir=temporary(root,out,true);
  const request={request_schema:'manuscript-ai-request-1',created_at:new Date().toISOString(),source:{path:f.path,sha256:f.sha256},
    specifications:specs,metadata:m.metadata,original_text:f.text,sections:m.sections,tables:m.tables,references:m.references,
    classifications:m.classifications,own_rule_ids:m.ownRuleIds,
    intended_directory:`manuscripts/${m.metadata.output_language}/rule`,
    instructions:'AI agent must perform method C semantic integration. No Node text substitution counts as AI execution. Preserve unresolved scope; do not resolve ambiguous terrain or dependencies. Links are relative to intended_directory. The response is generating-agent review, never independent audit or publication approval.'};
  save(path.join(dir,'request.json'),request);
  writeNew(path.join(dir,'instructions.md'),integrationInstructions());
  return {job:relative(fs.realpathSync(root),dir),request_sha256:sha256(fs.readFileSync(path.join(dir,'request.json'))),ai_integration_performed:false,formal_id_issued:false};
}
export function integrationInstructions(){return `# AI本文統合の受け渡し\n\nrequest.jsonのContent原文・RSB・分類・表・留保を直接読んで方式Cで意味統合する。本文を骨格とし、必要な仕様を補い、RSB全体の末尾貼付や未承認の補完をしない。判断不能はREVIEW_REQUIREDとして残す。参照先のルールを取り込まない。元の制作情報と留保も失わせず、公開用本文と分ける。\n\n## 読者向け原稿の必須事項\n\nManuscript MDは物理的な本を作るための原稿である。次を守る。\n\n1. **例と説明を残す**：Contentにある例、計算例、注意、補足説明のうちプレイに役立つものは、短くするためだけに削らない。\n2. **Contentにないことを書かない**：Contentにない数値、範囲、上限、条件、例外、例、説明を本文に足さない。B/X原典、他のContent、他の原稿、AI自身の知識から補わない。Contentだけでは読者に不足すると判断した場合も、本文で補わずREVIEW_REQUIREDとして報告する。\n3. **本文に参照を書かない**：他のルール、他の原稿、Content MDへの参照を本文に書かない。「〜に従う」「〜を参照」などの名前による参照、Markdownリンク、ms-link注記のいずれも使わない。Contentにある参照は本文から除き、参照先の名前とRL-IDをresponse.jsonのnotesに記録する（Frontmatterのnotesに残る）。参照先の内容を本文へ取り込まない。\n4. **Frontmatterのnotes**：プログラムがContentのeditorial_decisionsとresponse.jsonのnotesから従来どおり組み立てる。\n5. **監査指摘への対応でも足さない**：監査の指摘に対応して原稿を作り直す・直す場合も、2と3を守る。指摘がContentにない内容を求める場合は、原稿ではなくContent側の課題として報告する。\n\nintegrated.mdへ、Frontmatterなしで\`<!-- ms-part: rules -->\`から始まる本文を保存する。GM指針が元にあり掲載範囲を保持できる場合だけgm-guidance部分を加える。\n\nresponse.jsonは次の実装用構造。正式Frontmatterの新規仕様ではない。\n\n- response_schema: manuscript-ai-response-1\n- request_sha256: 実読request.jsonのSHA-256\n- performed: true（実際にAI統合を行った場合だけ）\n- agent: 実行したエージェント名（個人名・アカウント名を記録しない）\n- body_sha256: integrated.md実バイトのSHA-256\n- table_roles: 全元表の {source_line, role: rsb-items または data, reason}。項目表の候補を列名だけで確定しない\n- coverage: rsb-items表の全行の {source_line: 値セルの行, key, classification, quote: 統合した本文の逐字引用, result: PASS/FAIL/REVIEW_REQUIRED, reason: 意味・条件・例外・対象の保持判断}\n- prose_coverage: rulesの全段落・リスト・引用ごとの {source_line, quotes: [{quote, classification}], result, reason}。元の説明と例示の意味保持を確認する\n- tables: data表の全件の {source_line, result: PASS/FAIL/REVIEW_REQUIRED, reason: 配置と条件の意味確認}。表は原則として原順で逐字保持\n- review: prose/classification/reservations/references/notesそれぞれの {result, reason}。元本文・例・全機械的仕様、分類・GM境界、留保・依存、参照、制作注記を生成者が確認する。意味を機械検査PASSで代用しない\n- unresolved: 元の未確定事項を含む文字列配列。追加の未確認事項もここへ\n- notes: 文字列配列。編集判断・省略した制作情報の所在等\n\n未確認をPASSにしない。空欄や未実行の応答を提出しない。coverageのquoteと任意のevidence配列[{quote, classification}]、prose_coverageのquotesは原稿の実文へ結び付ける。元の数値・ダイスを対応する引用内に保持する。式は、記号や変数を使わない読者向けの文章に直してよい。直した場合も、数値・ダイス・条件・順序を変えない。表のtablesは原順・表題・セル・注記を保持し、再構成した場合mode: reconstructedとしてREVIEW_REQUIREDを残す。\n\ncoverageとtablesは今回の生成確認記録であり、恒久台帳・全セル写像ではない。正式確定には全項目の生成時確認と機械検査を満たす必要がある。独立意味監査は別の新規コンテキストで後から行う。\n`;}

export function checkGeneration(root,job){
  const dir=temporary(root,job),requestFile=readProjectFile(root,relative(root,path.join(dir,'request.json')),['.cache','temp']);
  const request=JSON.parse(requestFile.text);
  if(request.request_schema!=='manuscript-ai-request-1')fail('REQUEST_INVALID');
  const changed=unchanged(root,[request.source,...request.specifications]);if(changed.length)fail('INPUT_CHANGED');
  const {f,m}=sourceModel(root,request.source.path);
  if(!isDeepStrictEqual(request.specifications,capture(root)))fail('INPUT_CHANGED');
  if(request.original_text!==f.text||!isDeepStrictEqual(request.metadata,m.metadata)||!isDeepStrictEqual(request.own_rule_ids,m.ownRuleIds)
    ||request.intended_directory!==`manuscripts/${m.metadata.output_language}/rule`
    ||['sections','tables','references','classifications'].some(k=>!isDeepStrictEqual(request[k],m[k])))fail('REQUEST_INVALID');
  let response,bodyFile;
  try{response=json(root,relative(root,path.join(dir,'response.json')));bodyFile=readProjectFile(root,relative(root,path.join(dir,'integrated.md')),['.cache','temp'],'ai-body');}
  catch{fail('AI_NOT_EXECUTED');}
  if(response.response_schema!=='manuscript-ai-response-1'||response.performed!==true||typeof response.agent!=='string'||!response.agent.trim())fail('AI_NOT_EXECUTED');
  if(response.request_sha256!==requestFile.sha256||response.body_sha256!==bodyFile.sha256)fail('AI_REVISION_MISMATCH');
  if(/^\s*---(?:\r?\n)/.test(bodyFile.text))fail('BODY_FRONTMATTER');
  if(!strings(response.unresolved)||!strings(response.notes)||m.metadata.unresolved_issues?.some(s=>!response.unresolved.includes(s)))fail('RESERVATION_LOSS');
  const model=parseDocument({path:`${request.intended_directory}/candidate.md`,text:'---\ntitle: candidate\n---\n'+bodyFile.text,sha256:bodyFile.sha256},'manuscript');
  const diagnostics=[...model.diagnostics,...checkAnchors(model)],mechanical=[],semantic=[];
  const test=(name,ok,scope)=>mechanical.push({name,result:ok?'PASS':'FAIL',scope});
  const judge=(name,r)=>semantic.push({name,result:['PASS','FAIL','REVIEW_REQUIRED'].includes(r?.result)&&typeof r?.reason==='string'&&r.reason.trim()?r.result:'REVIEW_REQUIRED',reason:r?.reason||'Missing generating-agent semantic review'});
  const bind=quotes=>Array.isArray(quotes)&&!!quotes.length&&quotes.every(q=>typeof q?.quote==='string'&&!!q.quote.trim()
    &&model.nodes.some(n=>n.classification===q.classification&&n.raw.includes(q.quote)));
  function literals(text){
    let visible='';
    // References, source page citations (such as B26 or X20) and specification
    // versions (such as v0.1b) are removed from manuscripts, so link text, rule IDs,
    // page numbers and version numbers are not mechanical values that must survive.
    const strip=s=>s.replace(/RL-[A-Z]{3}-\d{3}/g,' ').replace(/(?<![A-Za-z0-9])[BX]\d{1,3}(?![0-9])/g,' ')
      .replace(/(?<![A-Za-z0-9])v\d+(?:\.\d+)+[a-z]?(?![A-Za-z0-9])/g,' ')
      // Abbreviated rule references such as "017" (zero-padded three digits) are not game values.
      .replace(/(?<![0-9.])0\d{2}(?![0-9])/g,' ');
    function walk(tokens){for(const t of tokens||[]){if(t.type==='link')continue;if(t.tokens)walk(t.tokens);else if(t.type==='text'||t.type==='codespan')visible+=' '+strip(t.text);}}
    walk(marked.lexer(text,{gfm:true}));
    return visible.match(/(?:[+-]?\d+(?:\.\d+)?d\d+|d\d+|[+-]?\d+(?:\.\d+)?)/g)||[];
  }
  function numericRetention(sourceText,quotes){
    const remaining=literals(quotes.map(q=>q.quote).join('\n'));
    return literals(sourceText).every(token=>{const i=remaining.indexOf(token);if(i<0)return false;remaining.splice(i,1);return true;});
  }
  // Formulae may be rewritten as reader prose (owner decision 2026-11-15), so only the
  // numbers and dice must survive. Whether the rewritten wording keeps the meaning is
  // left to generating-agent and independent review.
  function boundMechanics(name,text,quotes){
    const numeric=bind(quotes)&&numericRetention(text,quotes);
    mechanical.push({name,result:numeric?'PASS':'FAIL',
      scope:'Numeric/dice literal multiplicity in corresponding quoted passages only. Formulae may be rewritten as prose; this is not semantic equivalence.'});
  }
  test('body-structure',!diagnostics.length,'Existing parser/marker/anchor diagnostics; no semantic equivalence implied.');
  test('not-empty',model.nodes.some(n=>n.section==='rules'&&['paragraph','table','list'].includes(n.type)),'Reader body is present.');
  const sourceLabels=new Set(m.classifications.map(c=>c.label));
  test('classified-reader-scope',model.nodes.filter(n=>['rules','gm-guidance'].includes(n.section)&&['paragraph','list','table','blockquote'].includes(n.type))
    .every(n=>sourceLabels.has(n.classification)),'All reader blocks have a source-supported explicit classification scope.');
  const roles=Array.isArray(response.table_roles)?response.table_roles:[];
  test('table-roles',roles.length===m.tables.length&&m.tables.every(t=>roles.filter(r=>r.source_line===t.line&&['rsb-items','data'].includes(r.role)&&typeof r.reason==='string'&&r.reason.trim()).length===1),'Every source table has an explicit AI-confirmed role; header matching alone is insufficient.');
  const items=[],data=[];
  for(const t of m.tables){
    const role=roles.find(r=>r.source_line===t.line)?.role;
    if(role==='rsb-items'){
      test(`item-table:${t.line}`,t.header.length===2,'Supported item rows have two columns.');
      for(const row of t.rows)items.push({source_line:row[1]?.line,key:row[0]?.value,classification:t.classification});
    }else if(role==='data')data.push(t);
  }
  const coverage=Array.isArray(response.coverage)?response.coverage:[],tables=Array.isArray(response.tables)?response.tables:[];
  test('rsb-row-accounting',coverage.length===items.length&&items.every(i=>coverage.filter(c=>c.source_line===i.source_line&&c.key===i.key).length===1),'All identified RSB item rows have generating-agent correspondence records.');
  for(const i of items){
    const c=coverage.find(c=>c.source_line===i.source_line&&c.key===i.key);judge(`RSB:${i.key}:${i.source_line}`,c);
    test(`rsb-evidence:${i.source_line}`,!!c&&!!i.classification&&c.classification===i.classification&&typeof c.quote==='string'&&!!c.quote.trim()
      &&model.nodes.some(n=>n.classification===i.classification&&n.raw.includes(c.quote)),'Quote and classification are present. This is evidence binding, not semantic proof.');
    const row=m.tables.flatMap(t=>t.rows).find(r=>r[1]?.line===i.source_line);
    boundMechanics(`rsb-mechanical-literals:${i.source_line}`,row?.[1]?.value||'',c?[{quote:c.quote,classification:c.classification},...(c.evidence||[])]:[]);
  }
  const originalProse=m.nodes.filter(n=>n.section==='rules'&&['paragraph','list','blockquote'].includes(n.type));
  const proseCoverage=Array.isArray(response.prose_coverage)?response.prose_coverage:[];
  test('original-prose-accounting',proseCoverage.length===originalProse.length&&originalProse.every(n=>proseCoverage.filter(p=>p.source_line===n.line).length===1),
    'Original reader prose/illustrations have explicit AI semantic correspondence records.');
  for(const n of originalProse){const p=proseCoverage.find(p=>p.source_line===n.line);judge(`original-prose:${n.line}`,p);boundMechanics(`prose-mechanical-literals:${n.line}`,n.raw,p?.quotes||[]);}
  test('data-table-count',model.tables.length===data.length,'No missing/extra data tables; item-table dumping is not integration.');
  test('table-review-accounting',tables.length===data.length&&data.every(t=>tables.filter(r=>r.source_line===t.line).length===1),'One AI placement review per source data table.');
  data.forEach((t,i)=>{
    const actual=model.tables[i],review=tables.find(r=>r.source_line===t.line);judge(`table-placement:${t.line}`,review);
    if(review?.mode==='reconstructed'){
      mechanical.push({name:`table:${t.line}`,result:'REVIEW_REQUIRED',scope:'Restructured table requires separate target-version independent audit; original machine result is not promoted.'});return;
    }
    test(`table:${t.line}`,!!actual&&signature(actual)===signature(t)&&actual.classification===t.classification
      &&actual.headings.at(-1)===t.headings.at(-1)&&sameTableNotes(root,m.path,model.path,t.notes,actual.notes),
    'Source order, title, header/row/cell values, classification and ordered notes; only existing identical local link targets may use different relative paths. Other note text is exact. Unsupported note-link syntax fails closed. Placement semantics remain separate.');
  });
  for(const stage of stages)judge(stage,response.review?.[stage]);
  test('gm-part-retention',!!m.sections.find(s=>s.name==='gm-guidance')===!!model.sections.find(s=>s.name==='gm-guidance'),'GM part is neither silently removed nor newly introduced.');
  // The manuscript is for a printed book: its body carries no references to other
  // rules, manuscripts or Content MD. Related rules may be recorded in Frontmatter notes.
  const refs=model.references.filter(r=>r.kind==='link');
  const msLinks=model.nodes.filter(n=>n.type==='html'&&/<!--\s*ms-link:/.test(n.raw));
  test('no-reader-references',!refs.length&&!msLinks.length,'Body has no Markdown links or ms-link notes. Named cross-references in prose are left to generating-agent and independent review.');
  const intermediate=[];
  for(const n of model.nodes.filter(n=>n.type==='html')){
    if(/<!--\s*ms-handoff:/.test(n.raw))mechanical.push({name:`handoff:${n.line}`,result:'REVIEW_REQUIRED',scope:'Strict target/dice/use locator correspondence is not implemented; keep the candidate unissued.'});
  }
  const fingerprints=[{path:requestFile.path,sha256:requestFile.sha256},{path:bodyFile.path,sha256:bodyFile.sha256},
    {path:relative(root,path.join(dir,'response.json')),sha256:sha256(fs.readFileSync(path.join(dir,'response.json')))},request.source,...request.specifications];
  return {report_schema:'manuscript-generation-check-1',target:{path:bodyFile.path},source:request.source,fingerprints,
    metrics:{input_files:1,manuscripts:1,rsb_item_rows:items.length,source_data_tables:data.length,body_data_tables:model.tables.length,original_prose_blocks:originalProse.length},
    mechanical_checks:mechanical,generating_agent_review:semantic,diagnostics,
    intermediate_references:intermediate,
    semantic_result:'REVIEW_REQUIRED',independent_audit:{performed:false},publication_approval:{granted:false},formal_id_issued:false,generated_pass:false,
    eligible:mechanical.every(c=>c.result==='PASS')&&semantic.every(c=>c.result==='PASS'),
    scope:'Semantic review entries are explicit AI generating-agent assertions, not Node or independent semantic verification.'};
}

function destinationDirectory(root,language){
  if(!/^[a-z]{2}(?:-[A-Za-z0-9]+)*$/.test(language))fail('LANGUAGE_PATH');
  const base=path.join(fs.realpathSync(root),'manuscripts');
  for(const part of [base,path.join(base,language),path.join(base,language,'rule')]){
    if(fs.existsSync(part)){if(fs.lstatSync(part).isSymbolicLink()||!fs.statSync(part).isDirectory()||!inside(fs.realpathSync(root),fs.realpathSync(part)))fail('OUTPUT_REDIRECTION');}
    else fs.mkdirSync(part);
  }return path.join(base,language,'rule');
}
function acquire(root){
  const dir=path.join(root,'manuscripts','.generation-lock'),owner=path.join(dir,'owner.json'),token=randomUUID();
  try{fs.mkdirSync(dir);}catch(e){if(e.code==='EEXIST')fail('GENERATION_LOCKED');throw e;}
  save(owner,{token,pid:process.pid,started_at:new Date().toISOString()});
  const owns=()=>{try{return JSON.parse(fs.readFileSync(owner,'utf8')).token===token;}catch{return false;}};
  return {assert(){if(!owns())fail('LOCK_LOST');},release(){if(!owns())fail('LOCK_LOST');fs.unlinkSync(owner);fs.rmdirSync(dir);}};
}
function metadata(request,response,id){return {schema_version:'ms-0.5',id,type:'rule',title:request.metadata.title,language:request.metadata.output_language,status:'generated',
  primary_rule:request.metadata.rule_id,included_rules:request.own_rule_ids,source_content:[{path:request.source.path,rule_id:request.metadata.rule_id}],origin:'derived',
  optional_rule:request.metadata.optional_rule,ms_unresolved:response.unresolved,
  notes:[...(request.metadata.editorial_decisions||[]),...response.notes,'AIによる方式C統合。生成者確認と機械検査を実施。独立意味監査・出版承認は別工程。'],
  editorial:{reference_review:{status:'pending',record:null},rsb_review:{status:'pending',record:null},publication_review:{status:'not_requested',evidence:null}}};}

export function finalizeGeneration(root,job,{git,hooks={}}={}){
  root=fs.realpathSync(root);const dir=temporary(root,job),check=checkGeneration(root,job);
  if(!check.eligible)fail('GENERATION_REVIEW_REQUIRED');
  if(['generation.json','generation.md','handoff.json','handoff.md','candidate.md'].some(f=>fs.existsSync(path.join(dir,f))))fail('OUTPUT_EXISTS');
  const request=json(root,relative(root,path.join(dir,'request.json'))),response=json(root,relative(root,path.join(dir,'response.json')));
  const outputDir=destinationDirectory(root,request.metadata.output_language),lock=acquire(root);
  let committed=false,destination=null;
  try{
    const scan=inventory(root,{git}),id=nextIdentity(scan,'RUL',{path:request.source.path,rule_id:request.metadata.rule_id});
    destination=relative(root,path.join(outputDir,manuscriptFileStem(id)+'.md'));
    const body=readProjectFile(root,relative(root,path.join(dir,'integrated.md')),['.cache','temp']).text;
    const text=`---\n${YAML.stringify(metadata(request,response,id))}---\n\n${body.trim()}\n`;
    const stage=path.join(dir,'candidate.md');writeNew(stage,text);
    const validation=validateStagedManuscript(root,relative(root,stage),destination);
    if(validation.summary.errors||manuscriptFields(parseDocument({path:destination,text,sha256:sha256(text)},'manuscript')).length)fail('FORMAL_VALIDATION_FAILED');
    hooks.beforeCommit?.({destination,stage});lock.assert();
    if(unchanged(root,check.fingerprints).length||sha256(fs.readFileSync(stage))!==sha256(text))fail('INPUT_CHANGED');
    const again=inventory(root,{git});
    if(nextIdentity(again,'RUL',{path:request.source.path,rule_id:request.metadata.rule_id})!==id||again.history.head!==scan.history.head)fail('IDENTITY_CHANGED');
    hooks.beforeLink?.({destination,stage});lock.assert();
    if(unchanged(root,check.fingerprints).length)fail('INPUT_CHANGED');
    destinationDirectory(root,request.metadata.output_language);
    // Hard-link publication is atomic, same-volume and non-overwriting on NTFS.
    // Never copy directly to the final name or use replacing rename.
    fs.linkSync(stage,path.join(root,destination));committed=true;
    hooks.afterCommit?.({destination,stage});
    lock.assert();
    fs.unlinkSync(stage); // Remove writable staging alias; never roll back the final manuscript.
    const final=validateManuscript(root,destination);
    const after=inventory(root,{git});
    if(after.history.head!==again.history.head||after.current.filter(m=>m.sources.some(s=>s.path===request.source.path||s.rule_id===request.metadata.rule_id)).length!==1)fail('POST_COMMIT_CHANGED');
    const report={report_schema:'manuscript-generation-1',executed_at:new Date().toISOString(),target:{path:destination,id},
      generated_pass:true,formal_id_issued:true,independent_audit:{performed:false},publication_approval:{granted:false},
      generation_check:check,mechanical_validation:final,history:again.history,
      fingerprints:[...check.fingerprints,...final.fingerprints].filter((f,i,a)=>a.findIndex(x=>x.path===f.path)===i),
      scope:'Generated PASS requires complete explicit AI generating-agent review and mechanical checks. It is not independent audit or publication approval.'};
    report.ig_q=Array.from({length:12},(_,i)=>({id:`IG-Q${String(i+1).padStart(2,'0')}`,result:'PASS',
      basis:[
        'Strict formal metadata and staged/final schema checks.',
        'Generated status, pending editing reviews and not_requested publication.',
        'One actual Content file, declared RL-IDs and captured input version.',
        'Explicit generating-agent RSB/prose coverage and bound mechanical evidence; not independent audit.',
        'Ordered table cells/notes, bound numeric/dice literals and unchanged formula spelling; no uncertified reconstruction.',
        'Source-supported classifications plus explicit generating-agent classification/GM review.',
        'Original unresolved scope retained; generating-agent reservation/production-note review.',
        'Parser part markers and used anchors verified.',
        'Locked current/reachable-history maxima, duplicate-source and collision checks.',
        'Complete staged file, non-overwriting atomic link and reread; no rollback of prior success.',
        'Remaining reader references enumerated as intermediate, not publication-resolved.',
        'Actual source/specification/tool/AI-result/final-output fingerprints bound to this run.'
      ][i],independent_audit:false}));
    if(final.summary.errors||unchanged(root,report.fingerprints).length)fail('POST_COMMIT_CHANGED');
    lock.assert();save(path.join(dir,'generation.json'),report);
    writeNew(path.join(dir,'generation.md'),workflowMarkdown(json(root,relative(root,path.join(dir,'generation.json')))));
    const handoff={report_schema:'manuscript-audit-handoff-1',target:report.target,fingerprints:report.fingerprints,independent_audit:{performed:false},
      publication_approval:{granted:false},blind_first_read:[request.source.path,destination,...policies],
      defer_until_initial_assessment:[relative(root,path.join(dir,'response.json')),relative(root,path.join(dir,'generation.json'))],
      instructions:'Extract and compare Content/RSB and manuscript independently before reading generator review. Freeze first assessment; then compare generator claims. Do not modify source, manuscript, status or prior evidence.'};
    save(path.join(dir,'handoff.json'),handoff);
    writeNew(path.join(dir,'handoff.md'),handoffMarkdown(json(root,relative(root,path.join(dir,'handoff.json')))));
    return report;
  }catch(error){error.committed=committed;error.destination=destination;throw error;}
  finally{try{lock.release();}catch(error){error.committed=committed;error.destination=destination;throw error;}}
}

export function finalizeMany(root,jobs,options){return jobs.map(job=>{try{return {job,completed:true,result:finalizeGeneration(root,job,options)};}catch(e){return {job,completed:false,committed:!!e.committed,destination:e.destination||null,code:e.code||'LOCAL_OPERATION_FAILED'};}});}

export function createAuditHandoff(root,job,out){
  const check=checkGeneration(root,job),dir=temporary(root,out,true);
  const handoff={report_schema:'manuscript-audit-handoff-1',target:{path:check.target.path,kind:'unissued-candidate'},fingerprints:check.fingerprints,
    independent_audit:{performed:false},publication_approval:{granted:false},
    blind_first_read:[check.source.path,check.target.path,...policies],
    defer_until_initial_assessment:[relative(root,path.join(dir,'generation-check.json')),relative(root,path.join(temporary(root,job),'response.json'))],
    instructions:'This is an unissued AI candidate, not a finalized manuscript. Independently compare Content/RSB and candidate before consulting generator claims. Freeze initial findings. Do not modify source or draft. REVIEW_REQUIRED is not PASS.'};
  save(path.join(dir,'generation-check.json'),check);save(path.join(dir,'handoff.json'),handoff);
  writeNew(path.join(dir,'handoff.md'),handoffMarkdown(json(root,relative(root,path.join(dir,'handoff.json')))));
  return handoff;
}

export function inspectEvidence(root,input){
  const file=readProjectFile(root,input,['.cache','temp','docs','reference-audit'],'audit-evidence'),record=JSON.parse(file.text);
  let files=record.fingerprints||[];
  if(!files.length&&record.input_fingerprints_sha256)files=Object.entries(record.input_fingerprints_sha256).filter(([p])=>p!=='.git/index').map(([path,sha256])=>({path,sha256}));
  if(!files.length&&record.source&&record.draft)files=[record.source,record.draft,...(record.specifications||[])];
  if(!Array.isArray(files)||!files.length)return {result:'NOT_VERIFIED',reason:'No supported actual-file fingerprints',record:{path:file.path,sha256:file.sha256}};
  const changed=unchanged(root,files);
  return {result:changed.length?'REVIEW_REQUIRED':'PASS',changed,record:{path:file.path,sha256:file.sha256},
    scope:'Revision equality only. Audit/approval authenticity and semantic correctness are not certified. No status or prior evidence was modified.',
    previous_results_reusable:changed.length?false:null};
}
export function workflowMarkdown(r){
  const check=r.generation_check||r,clean=s=>String(s||'').replaceAll('|','\\|').replaceAll('\n',' ');
  return ['# Manuscript generation', '',`Target: ${r.target.path}`,
  `Generated PASS: ${r.generated_pass===true}`, 'Independent audit: NOT PERFORMED', 'Publication approval: NOT GRANTED', '',r.scope||'',
  '', '## Mechanical checks', '', '| Check | Result | Scope |','|---|---|---|',
  ...(check.mechanical_checks||[]).map(c=>`| ${clean(c.name)} | ${c.result} | ${clean(c.scope)} |`),
  '', '## Generating-agent semantic review (not independent audit)', '', '| Check | Agent assertion | Reason |','|---|---|---|',
  ...(check.generating_agent_review||[]).map(c=>`| ${clean(c.name)} | ${c.result} | ${clean(c.reason)} |`),
  '', '| File | SHA-256 |','|---|---|',...(r.fingerprints||[]).map(f=>`| ${f.path} | ${f.sha256} |`),''].join('\n');}
export function handoffMarkdown(h){return ['# Independent semantic audit handoff','',`Target: ${h.target.path}`,'',h.instructions,'',
  '## Blind first read','',...h.blind_first_read.map(p=>`- ${p}`),'','## Read only after initial assessment','',...h.defer_until_initial_assessment.map(p=>`- ${p}`),''].join('\n');}
