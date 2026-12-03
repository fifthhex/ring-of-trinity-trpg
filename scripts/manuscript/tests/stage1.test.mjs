import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import YAML from 'yaml';
import { readProjectFile, parseDocument, checkContent, sha256 } from '../document.mjs';
import { createPreview, validateManuscript, reportMarkdown, previewMarkdown } from '../engine.mjs';

const project = fs.realpathSync(fileURLToPath(new URL('../../../', import.meta.url)));
const specs = ['docs/specifications/manuscript-md-schema.md', 'docs/specifications/content-md-schema.md',
  'docs/specifications/rule-id-policy.md', 'docs/rule-stat-block-schema.md', 'docs/decisions/2026-11-13-manuscript-ms05-implementation-policy.md'];
const contentPath = 'content/ja/rules/cbt/rl-cbt-001.md';
const manuscriptPath = 'manuscripts/ja/rule/ms-rule-000001.md';

function put(root, name, text) {
  const target = path.join(root, name);
  fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, text);
}
function fixture(t) {
  const cache = path.join(project, '.cache'); fs.mkdirSync(cache, { recursive: true });
  const root = fs.mkdtempSync(path.join(cache, 'manuscript-stage1-tests-'));
  for (const name of specs) put(root, name, '# Synthetic specification fixture\n');
  t.after(() => {
    // Verify the resolved absolute deletion target before recursive cleanup.
    const resolved = fs.realpathSync(root), parent = fs.realpathSync(cache);
    assert.equal(path.dirname(resolved), parent);
    assert.ok(path.basename(resolved).startsWith('manuscript-stage1-tests-'));
    fs.rmSync(resolved, { recursive: true });
  });
  return root;
}
function content({ fields = {}, rsb, prose = '最大値は5。', guidance = '' } = {}) {
  const metadata = { rule_id: 'RL-CBT-001', title: '合成試験', category: 'CBT', output_language: 'ja', optional_rule: false,
    unresolved_issues: ['合成の未確定事項'], editorial_decisions: ['合成の編集留保'], ...fields };
  return `---\n${YAML.stringify(metadata)}---\n\n<!-- section: stat-block -->\n\n## Rule Stat Block\n\n${rsb ?? '### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 最大値 | 5 |'}\n\n<!-- section: rules -->\n\n## 基本ルール\n\n${prose}\n${guidance ? `\n<!-- section: gm-guidance -->\n\n## GM裁定の指針\n\n${guidance}\n` : ''}`;
}
function manuscript({ fields = {}, body = '最大値は5。', suffix = '' } = {}) {
  const metadata = { schema_version: 'ms-0.5', id: 'MS-RUL-000001', type: 'rule', title: '合成原稿', language: 'ja', status: 'generated',
    primary_rule: 'RL-CBT-001', included_rules: ['RL-CBT-001'], source_content: [{ path: contentPath, rule_id: 'RL-CBT-001' }],
    origin: 'derived', optional_rule: false, ms_unresolved: ['合成の未確定事項'],
    editorial: { reference_review: { status: 'pending', record: null }, rsb_review: { status: 'pending', record: null }, publication_review: { status: 'not_requested', evidence: null } }, ...fields };
  return `---\n${YAML.stringify(metadata)}---\n\n<!-- ms-part: rules -->\n\n### [RoT] 合成条件\n\n${body}\n${suffix}`;
}
function codes(report) { return report.diagnostics.map(d => d.code); }
function result(report, id) { return [...report.ms_v, ...report.ig_q].find(r => r.id === id).result; }

test('Japanese prose, table order, source spelling, notes and GM separation are retained', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 合成表\n\n| 行 | 値 |\n|---|---|\n| 甲 | `1d6+2` |\n| 甲 | — |\n\n注記を維持する。', guidance: '任意の合成助言。' }));
  const original = fs.readFileSync(path.join(root, contentPath));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.equal(checkContent(model).length, 0);
  assert.deepEqual(model.tables[0].rows.map(row => row.map(c => c.value)), [['甲', '`1d6+2`'], ['甲', '—']]);
  assert.match(model.tables[0].notes[0].raw, /注記/);
  const report = createPreview(root, contentPath);
  assert.equal(report.preview.imported_tables.length, 1);
  assert.match(report.preview.gm_guidance, /任意/);
  assert.doesNotMatch(report.preview.rules, /任意/);
  assert.equal(report.preview.unresolved[0], '合成の未確定事項');
  assert.equal(report.formal_id_issued, false); assert.equal(report.generated_pass, false);
  assert.equal('id' in report.preview, false); assert.equal('schema_version' in report.preview, false);
  assert.ok(!previewMarkdown(report.preview).startsWith('---'));
  assert.deepEqual(fs.readFileSync(path.join(root, contentPath)), original);
});

test('escaped pipes are retained and Markdown tokens determine table structure', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 表\n\n| A | B |\n|---|---|\n| x\\|y | 2 |' }));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.equal(model.tables[0].rows[0].length, 2);
  assert.equal(model.tables[0].rows[0][0].value, 'x\\|y');
  assert.ok(!model.diagnostics.some(d => d.code === 'TABLE_WIDTH'));
});

test('same-heading and identical tables are not merged or deduplicated', t => {
  const root = fixture(t), table = '| A | B |\n|---|---|\n| x | 2 |';
  put(root, contentPath, content({ rsb: `### [RoT] 同名\n\n${table}\n\n${table}` }));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.equal(model.tables.length, 2); assert.deepEqual(model.tables.map(x => x.ordinal), [1, 2]);
  assert.equal(createPreview(root, contentPath).preview.imported_tables.length, 2);
});

test('malformed YAML and duplicate keys produce diagnostics, not exceptions', async t => {
  for (const bad of ['rule_id: [', 'rule_id: RL-CBT-001\nrule_id: RL-CBT-002']) await t.test(bad, sub => {
    const root = fixture(sub); put(root, contentPath, `---\n${bad}\n---\n`);
    const report = createPreview(root, contentPath);
    assert.ok(codes(report).includes('YAML_ERROR')); assert.equal(result(report, 'MS-V01'), 'FAIL');
    assert.equal(result(report, 'IG-Q01'), 'FAIL');
  });
});

test('missing required fields, invalid RL-IDs and malformed types are reported', async t => {
  for (const fields of [{ title: '' }, { rule_id: 'RL-NOPE-123' }, { optional_rule: 'false' }, { unresolved_issues: 3 }]) await t.test(JSON.stringify(fields), sub => {
    const root = fixture(sub); put(root, contentPath, content({ fields }));
    assert.ok(createPreview(root, contentPath).summary.errors > 0);
  });
});

test('missing source and invalid manuscript arrays cannot be silently accepted', t => {
  const root = fixture(t); put(root, manuscriptPath, manuscript());
  let report = validateManuscript(root, manuscriptPath);
  assert.equal(result(report, 'MS-V04'), 'FAIL');
  put(root, contentPath, content());
  put(root, manuscriptPath, manuscript({ fields: { included_rules: 7, ms_unresolved: 4 } }));
  report = validateManuscript(root, manuscriptPath);
  assert.equal(result(report, 'MS-V03'), 'FAIL'); assert.equal(result(report, 'MS-V01'), 'FAIL');
});

test('wrong source Rule ID and source path traversal are errors', async t => {
  for (const source of [{ path: contentPath, rule_id: 'RL-CBT-002' }, { path: '../outside.md', rule_id: 'RL-CBT-001' }]) await t.test(source.path + source.rule_id, sub => {
    const root = fixture(sub); put(root, contentPath, content());
    put(root, manuscriptPath, manuscript({ fields: { source_content: [source] } }));
    assert.equal(result(validateManuscript(root, manuscriptPath), 'MS-V04'), 'FAIL');
  });
});

test('table-width errors survive parser padding and truncation', async t => {
  for (const row of ['| x |', '| x | y | extra |']) await t.test(row, sub => {
    const root = fixture(sub); put(root, contentPath, content({ rsb: `### [RoT] 表\n\n| A | B |\n|---|---|\n${row}` }));
    const report = createPreview(root, contentPath);
    assert.ok(codes(report).includes('TABLE_WIDTH')); assert.equal(result(report, 'IG-Q05'), 'FAIL');
  });
});

test('mismatched anchors and duplicated required markers fail', t => {
  const root = fixture(t); put(root, contentPath, content());
  put(root, manuscriptPath, manuscript({ body: '<!-- ms-block-start: a -->\n\ntext\n\n<!-- ms-block-end: b -->', suffix: '\n<!-- ms-part: rules -->\n' }));
  const report = validateManuscript(root, manuscriptPath);
  assert.equal(result(report, 'MS-V05'), 'FAIL');
  assert.ok(codes(report).includes('ANCHOR_END')); assert.ok(codes(report).includes('SECTION_MARKERS'));
});

test('code blocks containing markers or references are not treated as document instructions', t => {
  const root = fixture(t);
  put(root, contentPath, content({ prose: '```md\n<!-- section: rules -->\n[RL-CBT-999](missing.md)\n```\n本文。' }));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.equal(model.markers.length, 2); assert.equal(model.references.length, 0);
});

test('unresolved references and Japanese-adjacent RL-IDs stay review candidates', t => {
  const root = fixture(t);
  put(root, contentPath, content({ prose: '必要なRL-CBT-002を参照。[参照](missing.md)' }));
  const report = createPreview(root, contentPath);
  assert.ok(codes(report).includes('REFERENCE_UNRESOLVED'));
  assert.ok(report.preview.references.some(r => r.kind === 'rule-id' && r.target === 'RL-CBT-002'));
  assert.equal(result(report, 'MS-V07'), 'REVIEW_REQUIRED');
  assert.deepEqual(report.preview.included_rules, ['RL-CBT-001']);
});

test('a changed source invalidates the supplied fingerprint comparison', t => {
  const root = fixture(t); put(root, contentPath, content());
  const old = createPreview(root, contentPath);
  put(root, contentPath, content({ prose: '最大値は5。編集後の本文。' }));
  const report = createPreview(root, contentPath, { baseline: old });
  assert.ok(codes(report).includes('INPUT_CHANGED'));
  assert.equal(result(report, 'MS-V06'), 'REVIEW_REQUIRED'); assert.equal(result(report, 'MS-V20'), 'REVIEW_REQUIRED');
});

test('unknown classification is diagnosed without guessing a replacement', t => {
  const root = fixture(t); put(root, contentPath, content({ rsb: '### [Unknown] 表\n\n| A | B |\n|---|---|\n| x | 2 |' }));
  const report = createPreview(root, contentPath);
  assert.ok(codes(report).includes('UNKNOWN_CLASSIFICATION'));
  assert.equal(report.preview.imported_tables[0].classification, null); assert.equal(report.generated_pass, false);
});

test('an unlabeled sibling RSB does not inherit the previous sibling classification', t => {
  const root = fixture(t), table = '| A | B |\n|---|---|\n| x | 2 |';
  put(root, contentPath, content({ rsb: `### [RoT] 第一\n\n${table}\n\n### 未分類\n\n${table}` }));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.deepEqual(model.tables.map(t => t.classification), ['RoT', null]);
  assert.ok(model.diagnostics.some(d => d.code === 'CLASSIFICATION_MISSING'));
});

test('non-scalar metadata still yields a serializable failed report', t => {
  const root = fixture(t);
  put(root, contentPath, content({ fields: { rule_id: { toString: 7 }, output_language: { x: 'y' }, optional_rule: { x: 3 } } }));
  const report = createPreview(root, contentPath);
  assert.ok(report.summary.errors > 0); assert.doesNotThrow(() => JSON.stringify(report));
  assert.equal(report.preview.language, null); assert.equal(report.preview.optional_rule, null);
});

test('duplicate scalar names in different RSB contexts are not treated as proven conflicts', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 第一\n\n| 項目 | 内容 |\n|---|---|\n| 最大値 | 5 |\n\n### [RoT] 第二\n\n| 項目 | 内容 |\n|---|---|\n| 最大値 | 7 |', prose: '最大値は5。' }));
  const report = createPreview(root, contentPath);
  assert.ok(!codes(report).includes('SCALAR_CONFLICT')); assert.equal(result(report, 'MS-V13'), 'REVIEW_REQUIRED');
});

test('same-key scalar disagreement between RSB and prose is an explicit error', t => {
  const root = fixture(t); put(root, contentPath, content({ prose: '最大値は6。' }));
  const report = createPreview(root, contentPath);
  assert.ok(codes(report).includes('SCALAR_CONFLICT')); assert.equal(result(report, 'MS-V13'), 'FAIL');
  assert.equal(result(report, 'IG-Q04'), 'FAIL');
});

test('one input with several defined RL-IDs creates one Preview; references are not definitions', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] RL-CBT-001: 第一\n\n| 項目 | 内容 |\n|---|---|\n| 最大値 | 5 |\n\n### [RoT] RL-CBT-002: 第二\n\n| 行 | 値 |\n|---|---|\n| 甲 | 2 |', prose: 'RL-CBT-099を参照する。' }));
  const report = createPreview(root, contentPath);
  assert.equal(report.preview.counts.previews, 1); assert.equal(report.preview.counts.input_files, 1);
  assert.equal(report.preview.primary_rule, 'RL-CBT-001');
  assert.deepEqual(report.preview.included_rules, ['RL-CBT-001', 'RL-CBT-002']);
  assert.equal(new Set(report.preview.source_content.map(s => s.path)).size, 1);
});

test('ambiguous primary rule is not invented and does not split the file', t => {
  const root = fixture(t);
  put(root, contentPath, content({ fields: { rule_id: null }, rsb: '### [RoT] RL-CBT-001: 第一\n\n本文。\n\n### [RoT] RL-CBT-002: 第二\n\n本文。' }));
  const report = createPreview(root, contentPath);
  assert.equal(report.preview.primary_rule, null); assert.equal(report.preview.counts.previews, 1);
  assert.ok(codes(report).includes('PRIMARY_AMBIGUOUS')); assert.ok(report.summary.errors > 0);
});

test('formal metadata, current ID collisions and approval evidence are checked read-only', t => {
  const root = fixture(t); put(root, contentPath, content()); put(root, manuscriptPath, manuscript());
  let report = validateManuscript(root, manuscriptPath);
  assert.equal(result(report, 'MS-V01'), 'PASS'); assert.equal(result(report, 'MS-V05'), 'PASS');
  assert.equal(result(report, 'MS-V02'), 'NOT_VERIFIED');
  put(root, 'manuscripts/ja/rule/duplicate.md', manuscript());
  report = validateManuscript(root, manuscriptPath); assert.equal(result(report, 'MS-V02'), 'FAIL');
  const before = fs.readFileSync(path.join(root, manuscriptPath));
  const metadata = YAML.parse(before.toString().match(/^---\n([\s\S]*?)\n---/)[1]);
  metadata.editorial.publication_review = { status: 'approved', evidence: null };
  put(root, manuscriptPath, manuscript({ fields: metadata }));
  const actual = fs.readFileSync(path.join(root, manuscriptPath));
  report = validateManuscript(root, manuscriptPath); assert.equal(result(report, 'MS-V11'), 'FAIL');
  assert.deepEqual(fs.readFileSync(path.join(root, manuscriptPath)), actual);
});

test('rsb_review done requires audited_at and auditor in Frontmatter', t => {
  const root = fixture(t); put(root, contentPath, content());
  const editorial = rsb => ({ editorial: { reference_review: { status: 'pending', record: null }, rsb_review: rsb, publication_review: { status: 'not_requested', evidence: null } } });
  const missing = rsb => { put(root, manuscriptPath, manuscript({ fields: editorial(rsb) })); return codes(validateManuscript(root, manuscriptPath)).includes('REVIEW_EVIDENCE_MISSING'); };
  assert.equal(missing({ status: 'done', record: null }), true);
  assert.equal(missing({ status: 'done', record: null, audited_at: '2026-11-20T10:00Z' }), true);
  assert.equal(missing({ status: 'done', record: null, audited_at: '2026-11-20', auditor: 'Codex' }), true);
  assert.equal(missing({ status: 'done', record: null, audited_at: '2026-11-20T10:00Z', auditor: 'Codex' }), false);
  assert.equal(missing({ status: 'pending', record: null }), false);
  put(root, manuscriptPath, manuscript({ fields: editorial({ status: 'pending', record: null, auditor: '' }) }));
  assert.equal(codes(validateManuscript(root, manuscriptPath)).includes('REVIEW_TYPE'), true);
});

test('MS-V14 separates header-only table differences from missing data tables', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 合成条件\n\n| 原典の列 | 値 |\n|---|---|\n| 甲 | 1 |\n| 乙 | 2 |' }));
  put(root, manuscriptPath, manuscript({ body: '| 列 | 値 |\n|---|---|\n| 甲 | 1 |\n| 乙 | 2 |' }));
  const report = validateManuscript(root, manuscriptPath);
  const v14 = report.diagnostics.filter(d => d.item === 'MS-V14');
  assert.deepEqual(v14.map(d => d.code), ['TABLE_HEADER_DIFFERS']);
  assert.match(v14[0].reason, /"原典の列" -> "列"/); assert.match(v14[0].reason, /^1 source data table\(s\) match .*, 2 data row\(s\), header /);
  assert.equal(v14[0].severity, 'warning'); assert.equal(result(report, 'MS-V14'), 'REVIEW_REQUIRED');
});

test('MS-V14 still reports changed data as a missing counterpart with locations', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 合成条件\n\n| 列 | 値 |\n|---|---|\n| 甲 | 1 |\n| 乙 | 2 |' }));
  put(root, manuscriptPath, manuscript({ body: '| 列 | 値 |\n|---|---|\n| 甲 | 1 |\n| 乙 | 3 |' }));
  const report = validateManuscript(root, manuscriptPath);
  const v14 = report.diagnostics.filter(d => d.item === 'MS-V14');
  assert.deepEqual(v14.map(d => d.code), ['TABLE_CORRESPONDENCE']);
  assert.match(v14[0].reason, /^1 source data table\(s\) lack an exact or header-only counterpart \(content\/ja\/rules\/cbt\/rl-cbt-001\.md:\d+\); 1 manuscript table\(s\) require separate scope review \(manuscript lines \d+\)$/);
  assert.equal(v14[0].severity, 'warning'); assert.equal(result(report, 'MS-V14'), 'REVIEW_REQUIRED');
});

test('HTML/restructured tables and pending semantic integration cannot become PASS', t => {
  const root = fixture(t); put(root, contentPath, content({ rsb: '### [RoT] 表\n\n<table><tr><td>2</td></tr></table>' }));
  const report = createPreview(root, contentPath);
  assert.ok(codes(report).includes('HTML_TABLE_UNSUPPORTED')); assert.equal(result(report, 'MS-V14'), 'REVIEW_REQUIRED');
  assert.equal(report.generated_pass, false);
});

test('nested tables are diagnosed; numeric/formula/condition candidates retain context', t => {
  const root = fixture(t);
  put(root, contentPath, content({ rsb: '### [RoT] 条件\n\n`T = min(20, max(2, AC - B))`\n\n条件は5以上の場合だけ。ただし例外を除く。\n\n> | A | B |\n> |---|---|\n> | x | 2 |' }));
  const model = parseDocument(readProjectFile(root, contentPath));
  assert.ok(model.diagnostics.some(d => d.code === 'NESTED_TABLE_UNSUPPORTED'));
  assert.ok(model.mechanics.formulae.some(x => x.text.includes('min(20')));
  assert.ok(model.mechanics.numbers.some(x => x.text === '5' && x.section === 'stat-block'));
  assert.ok(model.mechanics.conditions.length > 0); assert.ok(model.mechanics.exceptions.length > 0);
});

test('reports cover all 32 check IDs and Markdown is a pure JSON-derived view', t => {
  const root = fixture(t); put(root, contentPath, content());
  const report = createPreview(root, contentPath), saved = JSON.parse(JSON.stringify(report));
  assert.equal(report.ms_v.length, 20); assert.equal(report.ig_q.length, 12);
  assert.equal(new Set([...report.ms_v, ...report.ig_q].map(c => c.id)).size, 32);
  for (const check of [...report.ms_v, ...report.ig_q]) assert.ok(['PASS', 'FAIL', 'NOT_VERIFIED', 'REVIEW_REQUIRED'].includes(check.result));
  assert.equal(report.independent_audit.performed, false); assert.equal(report.publication_approval.granted, false);
  assert.equal(reportMarkdown(report), reportMarkdown(saved));
  assert.ok(report.fingerprints.some(f => f.sha256 === sha256(fs.readFileSync(path.join(root, contentPath)))));
});

test('eight real inputs run sequentially and preserve original files', async t => {
  const selected = [['cbt', '012', 2], ['dmg', '010', 2], ['dmg', '011', 39], ['cls', '001', 2], ['cls', '002', 5], ['cls', '006', 5], ['cls', '007', 9], ['chr', '001', 1]];
  for (const [category, number, expected] of selected) await t.test(`${category}-${number}`, () => {
    const input = `content/ja/rules/${category}/rl-${category}-${number}.md`, before = fs.readFileSync(path.join(project, input));
    const report = createPreview(project, input);
    assert.equal(report.preview.counts.source_tables, expected);
    assert.equal(report.preview.counts.input_files, 1); assert.equal(report.preview.counts.previews, 1);
    assert.equal(report.summary.errors, 0, JSON.stringify(report.diagnostics.filter(d => d.severity === 'error')));
    assert.equal(report.formal_id_issued, false); assert.equal(report.generated_pass, false);
    assert.deepEqual(fs.readFileSync(path.join(project, input)), before);
  });
});

test('CLI cannot write into manuscripts or overwrite an existing artifact', t => {
  const root = fixture(t), relative = path.relative(project, root).split(path.sep).join('/');
  const cli = path.join(project, 'scripts/manuscript/cli.mjs');
  const args = ['preview', 'content/ja/rules/cbt/rl-cbt-012.md'];
  let output = spawnSync(process.execPath, [cli, ...args, '--out', 'manuscripts/ja/rule/disallowed'], { cwd: project, encoding: 'utf8' });
  assert.equal(output.status, 2); assert.match(output.stderr, /OUTPUT_SCOPE/);
  output = spawnSync(process.execPath, [cli, ...args, '--out', `${relative}/output`], { cwd: project, encoding: 'utf8' });
  assert.equal(output.status, 0, output.stderr);
  const json = fs.readFileSync(path.join(root, 'output/report.json'));
  const saved = JSON.parse(json); assert.equal(fs.readFileSync(path.join(root, 'output/report.md'), 'utf8'), reportMarkdown(saved));
  output = spawnSync(process.execPath, [cli, ...args, '--out', `${relative}/output`], { cwd: project, encoding: 'utf8' });
  assert.equal(output.status, 2); assert.match(output.stderr, /OUTPUT_EXISTS/);
  assert.deepEqual(fs.readFileSync(path.join(root, 'output/report.json')), json);
});
