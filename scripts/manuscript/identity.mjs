import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import YAML from 'yaml';
import {inside, isRuleId, manuscriptFileStem, sha256} from './document.mjs';

export const fail = (code, message=code) => { throw Object.assign(new Error(message), {code}); };
export function gitRead(root, args) {
  const env={...process.env,GIT_OPTIONAL_LOCKS:'0',GIT_TERMINAL_PROMPT:'0',GIT_NO_LAZY_FETCH:'1',GIT_NO_REPLACE_OBJECTS:'1'};
  for(const key of ['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE','GIT_OBJECT_DIRECTORY','GIT_ALTERNATE_OBJECT_DIRECTORIES','GIT_COMMON_DIR'])delete env[key];
  const result=spawnSync('git',['--no-optional-locks',...args],{cwd:root,timeout:30000,maxBuffer:32*1024*1024,env});
  if(result.error) fail('HISTORY_UNAVAILABLE');
  let stdout;try{stdout=new TextDecoder('utf-8',{fatal:true}).decode(result.stdout||Buffer.alloc(0));}catch{fail('HISTORY_UNREADABLE');}
  return {status:result.status,stdout};
}
const pattern=/^MS-(RUL|SPL|MON)-(\d{6})$/;
const types={RUL:'rule',SPL:'spell',MON:'monster'};
// Individual spell and monster manuscripts use slug IDs (ms-spell-<slug>,
// ms-monster-<slug>) instead of MS-SPL/MS-MON numbering
// (docs/decisions/2026-11-18-spell-monster-file-layout.md), so they are
// outside the numbered identity inventory.
const slugManuscript=/^manuscripts\/[^/]+\/(spell|monster)\/ms-\1-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

function identity(text, filename, current) {
  const front=text.replace(/^\uFEFF/,'').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if(!front) fail('IDENTITY_UNREADABLE');
  const parsed=YAML.parseDocument(front[1],{version:'1.2',uniqueKeys:true});
  if(parsed.errors.length) fail('IDENTITY_UNREADABLE');
  let m;try{m=parsed.toJS({maxAliasCount:100});}catch{fail('IDENTITY_UNREADABLE');}
  const match=typeof m?.id==='string'&&m.id.match(pattern);
  if(!match||Number(match[2])===0||m.type!==types[match[1]]) fail('IDENTITY_UNREADABLE');
  // History may hold the pre-2026-11-30 form ms-rul-NNNNNN.md as well as the
  // current ms-rule-NNNNNN.md; both must agree with the Frontmatter ID.
  const named=path.basename(filename).match(/^ms-(rule?|spl|mon)-(\d{6})\.md$/i);
  if(named&&`MS-${named[1].slice(0,3).toUpperCase()}-${named[2]}`!==m.id) fail('IDENTITY_CONFLICT');
  if(!Array.isArray(m.source_content)||m.source_content.some(s=>!s||typeof s.path!=='string'||!isRuleId(s.rule_id))) fail('IDENTITY_UNREADABLE');
  if(current&&filename!==`manuscripts/${m.language}/${m.type}/${manuscriptFileStem(m.id)}.md`) fail('IDENTITY_LOCATION');
  return {id:m.id,kind:match[1],number:Number(match[2]),sources:m.source_content.map(s=>({path:s.path,rule_id:s.rule_id}))};
}

// Read current manuscripts and every reachable manuscript blob, including
// deleted versions. No commits, author data, remote access or index writes.
export function inventory(root, {git=gitRead}={}) {
  root=fs.realpathSync(root);
  const run=args=>{const r=git(root,args);if(r.status!==0)fail('HISTORY_UNAVAILABLE');return r.stdout;};
  if(run(['rev-parse','--is-inside-work-tree']).trim()!=='true')fail('HISTORY_UNAVAILABLE');
  const drive=p=>p.replace(/^[a-z](?=:)/,d=>d.toUpperCase());
  if(drive(fs.realpathSync(run(['rev-parse','--show-toplevel']).trim()))!==drive(root))fail('HISTORY_ROOT_MISMATCH');
  if(run(['worktree','list','--porcelain']).split(/\r?\n/).filter(l=>l.startsWith('worktree ')).length!==1)fail('MULTIPLE_WORKTREES_UNVERIFIED');
  if(run(['rev-parse','--is-shallow-repository']).trim()!=='false')fail('HISTORY_INCOMPLETE');
  const partial=git(root,['config','--get','extensions.partialClone']);
  if(partial.status!==1)fail(partial.status===0?'HISTORY_INCOMPLETE':'HISTORY_UNAVAILABLE');
  // Older Git versions may not honor GIT_NO_LAZY_FETCH. Reject promisor
  // remotes as well as the extension before reading any historical objects.
  const promisor=git(root,['config','--get-regexp','^remote\\..*\\.(promisor|partialclonefilter)$']);
  if(promisor.status!==1)fail(promisor.status===0?'HISTORY_INCOMPLETE':'HISTORY_UNAVAILABLE');
  if(run(['for-each-ref','--format=%(refname)','refs/replace']).trim())fail('HISTORY_INCOMPLETE');
  const graft=path.resolve(root,run(['rev-parse','--git-path','info/grafts']).trim());
  if(fs.existsSync(graft)&&fs.readFileSync(graft).length)fail('HISTORY_INCOMPLETE');
  const head=run(['rev-parse','--verify','HEAD']).trim();
  if(!/^[a-f0-9]{40,64}$/.test(head))fail('HISTORY_UNAVAILABLE');
  const commits=run(['rev-list','--all','--reflog']).trim().split(/\r?\n/).filter(Boolean);
  if(!commits.includes(head)||commits.some(c=>!/^[a-f0-9]{40,64}$/.test(c)))fail('HISTORY_UNAVAILABLE');
  const maximum={RUL:0,SPL:0,MON:0}, sources=[],current=[],files=[],seenIds=new Set(), blobs=new Map();
  const record=m=>{maximum[m.kind]=Math.max(maximum[m.kind],m.number);sources.push(...m.sources.map(s=>({...s,id:m.id})));};
  function walk(dir){
    if(!fs.existsSync(dir))return;
    if(fs.lstatSync(dir).isSymbolicLink()||!inside(root,fs.realpathSync(dir)))fail('MANUSCRIPT_REDIRECTION');
    for(const e of fs.readdirSync(dir,{withFileTypes:true})){
      const file=path.join(dir,e.name);
      if(e.isSymbolicLink())fail('MANUSCRIPT_REDIRECTION');
      if(e.isDirectory())walk(file);
      else if(e.name.toLowerCase().endsWith('.md')){
        const relative=path.relative(root,file).split(path.sep).join('/');
        if(slugManuscript.test(relative))continue;
        const bytes=fs.readFileSync(file),m=identity(new TextDecoder('utf-8',{fatal:true}).decode(bytes),relative,true);
        if(seenIds.has(m.id))fail('IDENTITY_CONFLICT');seenIds.add(m.id);record(m);current.push(m);
        files.push({path:relative,sha256:sha256(bytes)});
      }
    }
  }
  walk(path.join(root,'manuscripts'));
  for(const commit of commits){
    const committedIds=new Set();
    const entries=run(['ls-tree','-r','-z','--full-tree',commit,'--','manuscripts']).split('\0').filter(Boolean);
    for(const entry of entries){
      const match=entry.match(/^(\d+) (\S+) ([a-f0-9]+)\t([\s\S]+)$/);
      if(!match)fail('HISTORY_UNREADABLE');
      const [,mode,type,oid,name]=match;
      if((mode!=='100644'&&mode!=='100755')||type!=='blob')fail('HISTORY_UNREADABLE');
      if(!name.toLowerCase().endsWith('.md')){
        if(name.startsWith('manuscripts/registry/')&&!name.endsWith('/.gitkeep'))fail('HISTORY_UNREADABLE');
        continue;
      }
      if(mode!=='100644'&&mode!=='100755'||type!=='blob')fail('HISTORY_UNREADABLE');
      if(slugManuscript.test(name))continue;
      const key=oid+'\0'+name;
      if(!blobs.has(key)){
        const m=identity(run(['cat-file','blob',oid]),name,false);blobs.set(key,m);record(m);
      }
      const id=blobs.get(key).id;if(committedIds.has(id))fail('HISTORY_ID_CONFLICT');committedIds.add(id);
    }
  }
  return {maximum,sources,current,files,history:{head,commits:commits.length,manuscript_versions:blobs.size,
    scope:'All locally reachable refs and reflogs; shallow/partial/replaced/grafted history is rejected. No remote history fetched.',
    limitation:'Unfetched history and completely lost pre-Git IDs cannot be guaranteed.'}};
}

export function nextIdentity(scan, kind='RUL', source) {
  if(!(kind in scan.maximum))fail('ID_TYPE');
  if(source&&scan.sources.some(s=>s.path===source.path||s.rule_id===source.rule_id))fail('DUPLICATE_SOURCE');
  const n=scan.maximum[kind]+1;if(n>999999)fail('ID_EXHAUSTED');
  return `MS-${kind}-${String(n).padStart(6,'0')}`;
}
