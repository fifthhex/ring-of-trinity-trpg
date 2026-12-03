import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPreview, validateManuscript, previewMarkdown, editorialMarkdown, reportMarkdown } from './engine.mjs';
import { inside, readProjectFile, sha256 } from './document.mjs';
import {prepareGeneration,checkGeneration,finalizeGeneration,createAuditHandoff,inspectEvidence,workflowMarkdown} from './workflow.mjs';

const root = fs.realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const usage = 'node scripts/manuscript/cli.mjs <preview|validate> <one input.md> [--out .cache/directory] [--baseline .cache/report.json]\n'
  + 'node scripts/manuscript/cli.mjs prepare <content.md> --out .cache/new-job\n'
  + 'node scripts/manuscript/cli.mjs <check|finalize> <job-directory> [--out .cache/check-output (check only)]\n'
  + 'node scripts/manuscript/cli.mjs handoff <job-directory> --out .cache/new-audit-packet\n'
  + 'node scripts/manuscript/cli.mjs audit-version <audit.json>';

function outputDirectory(requested) {
  const target = path.resolve(root, requested);
  const relative = path.relative(root, target).split(path.sep).join('/');
  if (!inside(root, target) || !/^(?:\.cache|temp)\/[^/]+/.test(relative)) throw Object.assign(new Error('Output must be below .cache/ or temp/ inside this repository'), { code: 'OUTPUT_SCOPE' });
  let ancestor = target;
  while (!fs.existsSync(ancestor)) ancestor = path.dirname(ancestor);
  const real = fs.realpathSync(ancestor);
  const realRelative = path.relative(root, real).split(path.sep).join('/');
  if (!inside(root, real) || (ancestor !== root && !/^(?:\.cache|temp)(?:\/|$)/.test(realRelative))) throw Object.assign(new Error('Output ancestor resolves outside the permitted temporary directories'), { code: 'OUTPUT_SCOPE' });
  fs.mkdirSync(target, { recursive: true });
  if (!inside(root, fs.realpathSync(target))) throw Object.assign(new Error('Unsafe output directory'), { code: 'OUTPUT_SCOPE' });
  return target;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') { process.stdout.write(`${usage}\n`); return; }
  const [mode, input, ...tail] = args;
  if (['prepare','check','finalize','handoff','audit-version'].includes(mode)) {
    if (!input || (tail.length && !(tail.length === 2 && tail[0] === '--out'))) throw Object.assign(new Error(usage), {code:'USAGE'});
    if (['prepare','handoff'].includes(mode) && tail.length !== 2 || !['prepare','handoff','check'].includes(mode) && tail.length) throw Object.assign(new Error(usage), {code:'USAGE'});
    const report = mode === 'prepare' ? prepareGeneration(root,input,tail[1]) : mode === 'check' ? checkGeneration(root,input)
      : mode === 'finalize' ? finalizeGeneration(root,input) : mode === 'handoff' ? createAuditHandoff(root,input,tail[1]) : inspectEvidence(root,input);
    if (mode === 'check' && tail.length) {
      const directory=outputDirectory(tail[1]);
      if (['check.json','check.md'].some(p=>fs.existsSync(path.join(directory,p)))) throw Object.assign(new Error('Output exists'),{code:'OUTPUT_EXISTS'});
      fs.writeFileSync(path.join(directory,'check.json'),JSON.stringify(report,null,2)+'\n',{flag:'wx'});
      const saved=JSON.parse(fs.readFileSync(path.join(directory,'check.json'),'utf8'));
      fs.writeFileSync(path.join(directory,'check.md'),workflowMarkdown(saved),{flag:'wx'});
    }
    process.stdout.write(JSON.stringify(report,null,2)+'\n');
    if (mode === 'check' && !report.eligible || mode === 'audit-version' && report.result !== 'PASS') process.exitCode=2;
    return;
  }
  if (!['preview', 'validate'].includes(mode) || !input) throw Object.assign(new Error(usage), { code: 'USAGE' });
  const options = {};
  for (let i = 0; i < tail.length; i += 2) {
    if (!['--out', '--baseline'].includes(tail[i]) || !tail[i + 1] || options[tail[i]]) throw Object.assign(new Error(usage), { code: 'USAGE' });
    options[tail[i]] = tail[i + 1];
  }
  const baselineFile = options['--baseline'] ? readProjectFile(root, options['--baseline'], ['.cache', 'temp', 'reference-audit'], 'baseline') : undefined;
  const baseline = baselineFile ? JSON.parse(baselineFile.text) : undefined;
  const report = mode === 'preview' ? createPreview(root, input, { baseline, baselineFile }) : validateManuscript(root, input, { baseline, baselineFile });
  if (options['--out']) {
    const directory = outputDirectory(options['--out']);
    const outputs = ['report.json', 'report.md', ...(report.preview ? ['preview.md', 'editorial.md'] : [])];
    if (outputs.some(name => fs.existsSync(path.join(directory, name)))) throw Object.assign(new Error('Output files already exist; existing artifacts were preserved'), { code: 'OUTPUT_EXISTS' });
    const jsonFile = path.join(directory, 'report.json');
    // Render both views from serialized JSON, read actual output bytes back,
    // and bind those versions to the saved audit JSON before deriving report.md.
    if (report.preview) {
      const savedPreview = JSON.parse(JSON.stringify(report.preview));
      for (const [kind, name, render] of [['reader-preview', 'preview.md', previewMarkdown], ['editorial-review', 'editorial.md', editorialMarkdown]]) {
        const file = path.join(directory, name);
        fs.writeFileSync(file, render(savedPreview), { encoding: 'utf8', flag: 'wx' });
        const artifact = report.preview_artifacts.find(a => a.kind === kind);
        const actual = sha256(fs.readFileSync(file));
        if (actual !== artifact.sha256) throw Object.assign(new Error(), { code: 'OUTPUT_CHANGED' });
        Object.assign(artifact, { path: path.relative(root, file).split(path.sep).join('/'), read_back: true });
      }
    }
    fs.writeFileSync(jsonFile, `${JSON.stringify(report, null, 2)}\n`, { encoding: 'utf8', flag: 'wx' });
    // Render from the saved JSON, not from a separate mutable result object.
    const saved = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
    fs.writeFileSync(path.join(directory, 'report.md'), reportMarkdown(saved), { encoding: 'utf8', flag: 'wx' });
    process.stdout.write(`${JSON.stringify({ mode, conclusion: report.summary.conclusion, errors: report.summary.errors,
      output: path.relative(root, directory).split(path.sep).join('/'), formal_id_issued: false, independent_audit: false })}\n`);
  } else process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (report.summary.errors) process.exitCode = 2;
}

try { main(); }
catch (error) {
  // Do not serialize stacks, environment variables or absolute OS error paths.
  const safe = ['USAGE', 'OUTPUT_SCOPE', 'OUTPUT_EXISTS'].includes(error.code) ? error.message : 'The local operation could not be completed; existing input files were not modified.';
  process.stderr.write(`${JSON.stringify({ error: error.code || 'LOCAL_OPERATION_FAILED', reason: safe,
    ...(error.committed !== undefined ? {committed:error.committed,destination:error.destination||null} : {}) })}\n`);
  process.exitCode = 2;
}
