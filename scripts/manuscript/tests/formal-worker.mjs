// Child process used only by interruption/concurrency tests; no commits or network.
import fs from 'node:fs';
import path from 'node:path';
import {finalizeGeneration} from '../workflow.mjs';
const [root,job,mode]=process.argv.slice(2),head='a'.repeat(40);
const git=(cwd,args)=>{
  const key=args.join(' '),ok=stdout=>({status:0,stdout});
  if(key==='rev-parse --is-inside-work-tree')return ok('true\n');
  if(key==='rev-parse --show-toplevel')return ok(cwd+'\n');
  if(key==='worktree list --porcelain')return ok('worktree '+cwd+'\n');
  if(key==='rev-parse --is-shallow-repository')return ok('false\n');
  if(key==='config --get extensions.partialClone')return {status:1,stdout:''};
  if(args[0]==='config'&&args[1]==='--get-regexp')return {status:1,stdout:''};
  if(key==='for-each-ref --format=%(refname) refs/replace')return ok('');
  if(key==='rev-parse --git-path info/grafts')return ok('.git/info/grafts\n');
  if(key==='rev-parse --verify HEAD'||key==='rev-list --all --reflog')return ok(head+'\n');
  if(args[0]==='ls-tree')return ok('');
  throw Error('Unexpected test Git query');
};
const hooks={
  beforeCommit(){
    if(mode==='crash-before')process.exit(71);
    if(mode==='wait'){
      fs.writeFileSync(path.join(root,'.cache/worker-ready'),'ready');
      const deadline=Date.now()+10000;
      while(!fs.existsSync(path.join(root,'.cache/worker-release'))){
        if(Date.now()>deadline)throw Error('Worker wait timed out');
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,20);
      }
    }
  },
  afterCommit(){if(mode==='crash-after')process.exit(72);}
};
finalizeGeneration(root,job,{git,hooks});
