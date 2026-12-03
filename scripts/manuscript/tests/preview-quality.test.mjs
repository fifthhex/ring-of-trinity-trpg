import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import YAML from 'yaml';
import { createPreview, previewMarkdown, editorialMarkdown, reportMarkdown } from '../engine.mjs';
import { readProjectFile, parseDocument, sha256 } from '../document.mjs';

const project = fs.realpathSync(fileURLToPath(new URL('../../../', import.meta.url)));
const input = 'content/ja/rules/cbt/rl-cbt-001.md';
const specs = ['docs/specifications/manuscript-md-schema.md', 'docs/specifications/content-md-schema.md',
  'docs/specifications/rule-id-policy.md', 'docs/rule-stat-block-schema.md', 'docs/decisions/2026-11-13-manuscript-ms05-implementation-policy.md'];
function put(root, name, text) {
  fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
  fs.writeFileSync(path.join(root, name), text);
}
function sample(t, { rsb = '### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 適用 | 上限は5。例外は2。 |',
  prose = '### [RoT] 合成条件\n\n上限は5。', unresolved = ['合成の未確定事項'], guidance = '' } = {}) {
  const cache = path.join(project, '.cache'); fs.mkdirSync(cache, { recursive: true });
  const root = fs.mkdtempSync(path.join(cache, 'manuscript-quality-tests-'));
  t.after(() => {
    const real = fs.realpathSync(root);
    assert.equal(path.dirname(real), fs.realpathSync(cache));
    assert.ok(path.basename(real).startsWith('manuscript-quality-tests-'));
    fs.rmSync(real, { recursive: true });
  });
  for (const s of specs) put(root, s, '# Synthetic specification\n');
  put(root, input, `---\n${YAML.stringify({ rule_id: 'RL-CBT-001', title: '合成原稿', category: 'CBT', output_language: 'ja', optional_rule: false,
    unresolved_issues: unresolved, editorial_decisions: ['制作上の留保'], source_md: 'references/synthetic.md', source_language: 'ja',
    adoption_basis: 'Synthetic fixture only', bx_pages: [{ book: 'Synthetic', printed: '1', pdf: 1 }] })}---\n\n<!-- section: stat-block -->\n\n## Rule Stat Block\n\n${rsb}\n\n<!-- section: rules -->\n\n## 基本ルール\n\n${prose}\n${guidance ? `\n<!-- section: gm-guidance -->\n\n## GM裁定の指針\n\n${guidance}\n` : ''}`);
  return root;
}
const table = '| 出目 | 結果 |\n|---|---|\n| 2 | `1d6+2` |\n| 1 | 甲\\|乙 |';

test('quality: exact classified sentence continuation supplements mechanics once', t => {
  const root = sample(t), original = fs.readFileSync(path.join(root, input));
  const r = createPreview(root, input), md = previewMarkdown(r.preview);
  assert.match(md, /上限は5。例外は2。/);
  assert.equal(md.match(/上限は5。/g).length, 1);
  assert.equal(r.preview.counts.integrated_items, 1);
  assert.equal(r.preview.counts.input_files, 1); assert.equal(r.preview.counts.previews, 1);
  assert.deepEqual(fs.readFileSync(path.join(root, input)), original);
});

test('quality: existing identical prose is not duplicated or declared semantically audited', t => {
  const r = createPreview(sample(t, { prose: '### [RoT] 合成条件\n\n上限は5。例外は2。' }), input);
  assert.equal(previewMarkdown(r.preview).match(/例外は2。/g).length, 1);
  assert.equal(r.preview.candidates[0].state, 'literal-present-not-semantically-audited');
  assert.equal(r.preview.candidates[0].result, 'REVIEW_REQUIRED');
});

test('quality: keyword/numeric overlap and paraphrase do not establish an integration target', t => {
  const r = createPreview(sample(t, { prose: '### [RoT] 合成条件\n\n5を上限とする。' }), input);
  assert.equal(r.preview.counts.integrated_items, 0);
  assert.doesNotMatch(previewMarkdown(r.preview), /例外は2/);
  assert.match(editorialMarkdown(r.preview), /上限は5。例外は2。/);
  assert.equal(r.preview.candidates[0].result, 'REVIEW_REQUIRED');
});

test('quality: multiple defined rules stay one Preview and suppress guessed integration', t => {
  const root = sample(t, { rsb: '### [RoT] RL-CBT-002: 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 適用 | 上限は5。例外は2。 |',
    prose: '### [RoT] RL-CBT-002: 合成条件\n\n上限は5。' });
  const r = createPreview(root, input);
  assert.deepEqual(r.preview.included_rules, ['RL-CBT-001', 'RL-CBT-002']);
  assert.equal(r.preview.counts.previews, 1); assert.equal(r.preview.counts.integrated_items, 0);
});

test('quality: mixed classifications are not inferred onto unlabeled prose', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成条件\n\n${table}\n\n### [互換] 別条件\n\n| 項目 | 内容 |\n|---|---|\n| 条件 | 3以上。 |`, prose: '上限は5。' }), input);
  assert.equal(r.preview.counts.unclassified_prose, 1);
  assert.ok(r.diagnostics.some(d => d.code === 'PROSE_CLASSIFICATION_REVIEW'));
  assert.match(editorialMarkdown(r.preview), /\[互換\]/); assert.match(editorialMarkdown(r.preview), /\[RoT\]/);
  assert.doesNotMatch(previewMarkdown(r.preview), /\[RoT\]|\[互換\]/);
});

test('quality: a mismatched explicit classification cannot receive an RSB continuation', t => {
  const r = createPreview(sample(t, { prose: '### [互換] 合成条件\n\n上限は5。' }), input);
  assert.equal(r.preview.counts.integrated_items, 0);
  assert.match(previewMarkdown(r.preview), /\[互換\]/);
});

test('quality: exact classified table section preserves cells, duplicate rows and notes', t => {
  const root = sample(t, { rsb: `### [RoT] 合成表\n\n${table}\n\n注：同じ結果も別の出目として扱う。`,
    prose: '### [RoT] 合成表\n\n以下の表を用いる。\n\n### [RoT] 次の手順\n\n後続の説明。' });
  const r = createPreview(root, input), md = previewMarkdown(r.preview);
  assert.equal(r.preview.counts.placed_tables, 1);
  assert.ok(md.indexOf(table) > md.indexOf('以下の表')); assert.ok(md.indexOf(table) < md.indexOf('次の手順'));
  assert.match(md, /注：同じ結果も別の出目として扱う。/);
  const parsed = parseDocument({ path: input, text: `---\nrule_id: RL-CBT-001\n---\n<!-- section: rules -->\n${md}`, sha256: sha256(md) });
  assert.deepEqual(parsed.tables[0].rows.map(row => row.map(c => c.value)), [['2', '`1d6+2`'], ['1', '甲\\|乙']]);
  assert.equal(r.ms_v.find(v => v.id === 'MS-V14').result, 'REVIEW_REQUIRED');
});

test('quality: repeated same-heading tables retain order and multiplicity', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n${table}\n\n${table}`, prose: '### [RoT] 合成表\n\n説明。' }), input);
  assert.equal(r.preview.counts.placed_tables, 2);
  assert.equal(previewMarkdown(r.preview).split(table).length - 1, 2);
});

test('quality: uncertain table placement is explicit and retained outside reader prose', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n${table}`, prose: '表を参照する。' }), input);
  assert.equal(r.preview.counts.unplaced_tables, 1);
  assert.doesNotMatch(previewMarkdown(r.preview), /\| 出目/);
  assert.match(editorialMarkdown(r.preview), /未配置/);
  assert.ok(editorialMarkdown(r.preview).includes(table));
});

test('quality: reversed target sections do not reverse source tables', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 先表\n\n${table}\n\n### [RoT] 後表\n\n${table}`,
    prose: '### [RoT] 後表\n\n後表の説明。\n\n### [RoT] 先表\n\n先表の説明。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
  assert.equal(r.preview.counts.unplaced_tables, 2);
});

test('quality: unresolved mechanics and production information do not become reader rules', t => {
  const root = sample(t, { rsb: '### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 適用 | 上限は5。例外は未確定。 |',
    guidance: '任意のGM助言。' });
  const r = createPreview(root, input), md = previewMarkdown(r.preview), ed = editorialMarkdown(r.preview);
  assert.deepEqual(r.preview.unresolved, ['合成の未確定事項']);
  assert.doesNotMatch(md, /制作上の留保|合成の未確定事項|例外は未確定|RSBの対応/);
  assert.match(ed, /合成の未確定事項/); assert.match(ed, /例外は未確定/);
  assert.match(md, /GM裁定の指針/); assert.doesNotMatch(r.preview.reader_rules, /任意のGM助言/);
  assert.equal(r.preview.counts.integrated_items, 0);
});

test('quality: competing source continuations cannot be arbitrarily selected', t => {
  const r = createPreview(sample(t, { rsb: '### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| A | 上限は5。例外は2。 |\n| B | 上限は5。例外は3。 |' }), input);
  assert.equal(r.preview.counts.integrated_items, 0);
  assert.equal(r.preview.candidates.length, 2);
});

test('quality: formulae, conditions, exceptions and references survive literal integration', t => {
  const value = '適用は5以内。`X = 2 + B`を使う。ただし2の場合を除く。[RL-CBT-003](rl-cbt-003.md)を参照する。';
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| 適用 | ${value} |`,
    prose: '### [RoT] 合成条件\n\n適用は5以内。' }), input);
  assert.equal(r.preview.counts.integrated_items, 1);
  assert.ok(previewMarkdown(r.preview).includes(value));
  assert.ok(r.preview.references.some(ref => ref.target === 'rl-cbt-003.md'));
  assert.equal(r.generated_pass, false);
});

test('quality: mixed cell labels keep a table in review even with matching headings', t => {
  const r = createPreview(sample(t, { rsb: '### [RoT] 合成表\n\n| 出目 | 結果 |\n|---|---|\n| 1 | [互換] 結果。 |',
    prose: '### [RoT] 合成表\n\n表を参照する。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
  assert.match(editorialMarkdown(r.preview), /\[互換\] 結果。/);
});

test('quality: duplicate target headings are ambiguous rather than first-match placement', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n${table}`,
    prose: '### [RoT] 合成表\n\n前半。\n\n### [RoT] 合成表\n\n後半。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
});

test('quality: other prose that may contradict a continuation blocks an automatic merge', t => {
  const r = createPreview(sample(t, { prose: '### [RoT] 合成条件\n\n上限は5。\n\n例外は3。' }), input);
  assert.equal(r.preview.counts.integrated_items, 0);
  assert.doesNotMatch(previewMarkdown(r.preview), /例外は2。/);
  assert.match(r.preview.candidates[0].reason, /矛盾/);
});

test('quality: neighboring item conditions are not silently left out of a continuation', t => {
  const r = createPreview(sample(t, { rsb: '### [RoT] 合成条件\n\n| 項目 | 内容 |\n|---|---|\n| A | 上限は5。例外は2。 |\n| B | ただし特別な場合は3。 |' }), input);
  assert.equal(r.preview.counts.integrated_items, 0);
  assert.equal(r.preview.candidates.length, 2);
});

test('quality: duplicate source headings cannot be collapsed into one reader context', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n${table}\n\n### [RoT] 合成表\n\n${table}`,
    prose: '### [RoT] 合成表\n\n表を使う。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
  assert.equal(r.preview.imported_tables.length, 2);
});

test('quality: table placement cannot discard preceding RSB conditions', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n2以上の場合だけ表を使う。\n\n${table}`,
    prose: '### [RoT] 合成表\n\n表を使う。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
  assert.match(r.preview.imported_tables[0].placement.reason, /表外注記/);
  assert.match(editorialMarkdown(r.preview), /2以上の場合だけ表を使う/);
});

test('quality: a table is not placed without its neighboring item conditions', t => {
  const r = createPreview(sample(t, { rsb: `### [RoT] 合成表\n\n| 項目 | 内容 |\n|---|---|\n| 条件 | 2以上の場合だけ表を使う。 |\n\n${table}`,
    prose: '### [RoT] 合成表\n\n表を使う。' }), input);
  assert.equal(r.preview.counts.placed_tables, 0);
  assert.match(r.preview.imported_tables[0].placement.reason, /RSB項目の条件/);
});

test('quality: output views and actual input/specification hashes bind the audit version', t => {
  const root = sample(t), r = createPreview(root, input);
  for (const f of r.fingerprints) assert.equal(f.sha256, sha256(fs.readFileSync(path.join(root, f.path))));
  assert.equal(r.fingerprints.filter(f => f.role === 'specification').length, 5);
  assert.equal(r.preview_artifacts[0].sha256, sha256(previewMarkdown(r.preview)));
  assert.equal(r.preview_artifacts[1].sha256, sha256(editorialMarkdown(r.preview)));
  assert.equal(reportMarkdown(JSON.parse(JSON.stringify(r))), reportMarkdown(r));
  assert.equal(r.formal_id_issued, false); assert.equal(r.generated_pass, false);
  assert.equal(r.independent_audit.performed, false); assert.equal(r.publication_approval.granted, false);
  assert.equal('id' in r.preview, false); assert.equal('status' in r.preview, false);
});

test('quality: CLI saves JSON-derived reader/editorial views and verifies their actual bytes', t => {
  const cache = path.join(project, '.cache');
  const out = fs.mkdtempSync(path.join(cache, 'manuscript-quality-tests-'));
  t.after(() => {
    const real = fs.realpathSync(out);
    assert.equal(path.dirname(real), fs.realpathSync(cache));
    assert.ok(path.basename(real).startsWith('manuscript-quality-tests-'));
    fs.rmSync(real, { recursive: true });
  });
  const args = ['scripts/manuscript/cli.mjs', 'preview', 'content/ja/rules/cbt/rl-cbt-012.md', '--out', path.relative(project, out)];
  const run = spawnSync(process.execPath, args, { cwd: project, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const r = JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8'));
  assert.equal(fs.readFileSync(path.join(out, 'preview.md'), 'utf8'), previewMarkdown(r.preview));
  assert.equal(fs.readFileSync(path.join(out, 'editorial.md'), 'utf8'), editorialMarkdown(r.preview));
  assert.equal(fs.readFileSync(path.join(out, 'report.md'), 'utf8'), reportMarkdown(r));
  for (const a of r.preview_artifacts) {
    assert.equal(a.read_back, true); assert.equal(a.sha256, sha256(fs.readFileSync(path.join(project, a.path))));
  }
  const old = fs.readFileSync(path.join(out, 'report.json'));
  assert.equal(spawnSync(process.execPath, args, { cwd: project, encoding: 'utf8' }).status, 2);
  assert.deepEqual(fs.readFileSync(path.join(out, 'report.json')), old);
});
