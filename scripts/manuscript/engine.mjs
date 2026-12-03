import fs from 'node:fs';
import path from 'node:path';
import { composePreview, editorialMarkdown } from './compose.mjs';
export { editorialMarkdown } from './compose.mjs';
import { readProjectFile, parseDocument, checkContent, checkAnchors, numericalConflicts,
  sha256, isRuleId, manuscriptFileStem, STATUSES, ORIGINS, isMap, strings, nonempty, issue, unique, inside } from './document.mjs';

const SPECIFICATIONS = ['docs/specifications/manuscript-md-schema.md', 'docs/specifications/content-md-schema.md',
  'docs/specifications/rule-id-policy.md', 'docs/rule-stat-block-schema.md',
  'docs/decisions/2026-11-13-manuscript-ms05-implementation-policy.md'];
const MS_NAMES = ['Frontmatter', 'Manuscript identity', 'Included rules', 'Source files', 'Markers and anchors',
  'Source revisions', 'Reader references', 'Table handoffs', 'Classification', 'GM guidance', 'Publication evidence',
  'Editorial origin', 'Numbers and formulae', 'Tables', 'Independent semantic audit', 'Change impact',
  'Unresolved mechanics', 'Publication safety', 'History and non-reuse', 'Audit revision validity'];
const IG_NAMES = ['Initial metadata', 'Initial review state', 'Actual source version', 'Information coverage',
  'Tables and formulae', 'Classification retention', 'Reservations and dependencies', 'Document markers',
  'ID and duplicate generation', 'Safe finalization', 'Intermediate references', 'Validation input revisions'];
const MS_CATEGORIES = ['mechanical', 'partial', 'partial', 'mechanical', 'mechanical', 'partial', 'partial',
  'partial', 'partial', 'independent', 'independent', 'independent', 'partial', 'partial', 'independent',
  'unimplemented', 'partial', 'unimplemented', 'unimplemented', 'partial'];
const itemId = (prefix, n) => `${prefix}${String(n).padStart(2, '0')}`;

function newReport(mode, input) {
  return { report_schema: 'manuscript-stage1-report-1', manuscript_schema: 'ms-0.5', stage: 1, mode,
    executed_at: new Date().toISOString(), target: { path: input, kind: mode === 'preview' ? 'content-preview' : 'manuscript' },
    independent_audit: { performed: false }, publication_approval: { granted: false, verified: false },
    formal_id_issued: false, generated_pass: false, fingerprints: [], diagnostics: [],
    ms_v: MS_NAMES.map((name, i) => ({ id: itemId('MS-V', i + 1), name, implementation: MS_CATEGORIES[i],
      result: 'NOT_VERIFIED', scope: [], unverified: ['No independent audit or complete semantic comparison has been performed.'] })),
    ig_q: IG_NAMES.map((name, i) => ({ id: itemId('IG-Q', i + 1), name, implementation: [9, 10].includes(i + 1) ? 'unimplemented' : 'partial',
      result: 'NOT_VERIFIED', scope: [], unverified: [mode === 'preview' ? 'This is an unissued Preview, not a finalized manuscript.' : 'No initial generation was performed by this validation.'] })),
    preview: null, summary: { conclusion: 'INCOMPLETE', errors: 0, warnings: 0 } };
}

function set(report, id, result, scope, unverified = []) {
  const row = [...report.ms_v, ...report.ig_q].find(r => r.id === id);
  Object.assign(row, { result, scope: Array.isArray(scope) ? scope : [scope], unverified });
}

function addFile(report, file) {
  if (!report.fingerprints.some(f => f.path === file.path)) report.fingerprints.push({ path: file.path, sha256: file.sha256, role: file.role });
}

function specs(root, report) {
  for (const requested of SPECIFICATIONS) {
    try { addFile(report, readProjectFile(root, requested, ['docs'], 'specification')); }
    catch (error) { report.diagnostics.push(issue('MS-V20', error.code || 'SPECIFICATION_UNREADABLE', 'A required specification could not be fingerprinted', 1, 'warning')); }
  }
}

function references(root, model, report) {
  const findings = [];
  for (const ref of model.references) {
    if (ref.kind === 'rule-id') {
      findings.push({ ...ref, resolution: 'semantic-review-required' });
      continue;
    }
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref.target)) {
      findings.push({ line: ref.line, kind: ref.kind, resolution: 'external-not-followed' });
      continue;
    }
    if (ref.target.startsWith('#')) {
      findings.push({ ...ref, resolution: 'fragment-not-verified' });
      continue;
    }
    try {
      const name = decodeURIComponent(ref.target.split(/[?#]/)[0]);
      const lexical = path.resolve(root, path.dirname(model.path), name);
      if (!inside(path.resolve(root), lexical)) throw Object.assign(new Error(), { code: 'REFERENCE_OUTSIDE_ROOT' });
      const real = fs.realpathSync(lexical);
      if (!inside(fs.realpathSync(root), real)) throw Object.assign(new Error(), { code: 'REFERENCE_OUTSIDE_ROOT' });
      findings.push({ ...ref, resolution: fs.statSync(real).isFile() ? 'file-exists-only' : 'not-a-file' });
    } catch (error) {
      report.diagnostics.push(issue('MS-V07', error.code === 'REFERENCE_OUTSIDE_ROOT' ? error.code : 'REFERENCE_UNRESOLVED',
        'A local reader reference is missing, unsafe or cannot be resolved', ref.line, 'warning'));
      findings.push({ ...ref, resolution: 'unresolved' });
    }
  }
  return findings;
}

function itemTable(table) {
  return table.header.length === 2 && table.header[0].value === '項目';
}

function dataTables(model) { return model.tables.filter(t => t.section === 'stat-block' && !itemTable(t)); }
function tableSignature(table) { return JSON.stringify([table.header.map(c => c.value), table.rows.map(r => r.map(c => c.value))]); }
function tableRows(table) { return JSON.stringify(table.rows.map(r => r.map(c => c.value))); }

function finalize(root, report, baseline) {
  const changed = [];
  for (const fingerprint of report.fingerprints) {
    try {
      const now = readProjectFile(root, fingerprint.path, fingerprint.role === 'baseline' ? ['.cache', 'temp', 'reference-audit'] : fingerprint.role === 'staged-manuscript' ? ['.cache', 'temp'] : ['content', 'manuscripts', 'docs']);
      if (now.sha256 !== fingerprint.sha256) changed.push(fingerprint.path);
    } catch { changed.push(fingerprint.path); }
  }
  if (baseline) {
    if (baseline.report_schema !== report.report_schema || !Array.isArray(baseline.fingerprints)) {
      report.diagnostics.push(issue('MS-V20', 'BASELINE_INVALID', 'The comparison report has an unsupported structure'));
    } else {
      for (const old of baseline.fingerprints) {
        const now = report.fingerprints.find(f => f.path === old.path);
        if (!now || now.sha256 !== old.sha256) changed.push(old.path);
      }
      if (!changed.length) set(report, 'MS-V06', 'NOT_VERIFIED', 'Compared the actual file fingerprints with the supplied baseline.',
        ['Equal bytes do not prove semantic correctness or an independent audit.']);
    }
  }
  if (changed.length) {
    report.diagnostics.push(issue('MS-V06', 'INPUT_CHANGED', `${unique(changed).length} input file(s) differ from the captured or supplied revision`, 1, 'warning'));
    set(report, 'MS-V06', 'REVIEW_REQUIRED', 'Detected input revision changes.', ['Previous results cannot be inherited.']);
    set(report, 'MS-V20', 'REVIEW_REQUIRED', 'Detected input revision changes.', ['Audit/publication evidence for the current revision has not been verified.']);
    if (report.mode === 'preview') set(report, 'IG-Q12', 'REVIEW_REQUIRED', 'Input fingerprints changed.', ['The Preview must be reviewed against the intended input revision.']);
  }
  for (const row of [...report.ms_v, ...report.ig_q]) {
    if (report.diagnostics.some(d => d.item === row.id && d.severity === 'error')) row.result = 'FAIL';
  }
  if (report.mode === 'preview') {
    const related = { 'MS-V01': ['IG-Q01'], 'MS-V03': ['IG-Q01'], 'MS-V04': ['IG-Q03'],
      'MS-V05': ['IG-Q08'], 'MS-V13': ['IG-Q04', 'IG-Q05'], 'MS-V14': ['IG-Q05'] };
    for (const diagnostic of report.diagnostics.filter(d => d.severity === 'error')) {
      for (const id of related[diagnostic.item] || []) report.ig_q.find(row => row.id === id).result = 'FAIL';
    }
  }
  for (const diagnostic of report.diagnostics) diagnostic.file ??= report.target.path;
  report.summary.errors = report.diagnostics.filter(d => d.severity === 'error').length;
  report.summary.warnings = report.diagnostics.filter(d => d.severity === 'warning').length;
  report.summary.conclusion = report.summary.errors ? 'VALIDATION_FAILED' : report.mode === 'preview' ? 'PREVIEW_ONLY' : 'VALIDATION_INCOMPLETE';
  return report;
}

export function createPreview(root, input, { baseline, baselineFile } = {}) {
  const report = newReport('preview', input);
  if (baselineFile) addFile(report, baselineFile);
  let model;
  try {
    const file = readProjectFile(root, input, ['content'], 'content'); addFile(report, file);
    report.target.path = file.path;
    model = parseDocument(file, 'content');
  } catch (error) {
    report.target.path = null;
    report.diagnostics.push(issue('MS-V04', error.code || 'INPUT_UNREADABLE', 'The Content input could not be safely read'));
    return finalize(root, report, baseline);
  }
  specs(root, report);
  report.diagnostics.push(...checkContent(model), ...checkAnchors(model));
  const body = model.sections.find(s => s.name === 'rules')?.raw || '';
  const guidance = model.sections.find(s => s.name === 'gm-guidance')?.raw || '';
  const primary = isRuleId(model.metadata.rule_id) ? model.metadata.rule_id : model.ownRuleIds.length === 1 ? model.ownRuleIds[0] : null;
  const candidates = [];
  for (const table of model.tables.filter(t => t.section === 'stat-block' && itemTable(t))) {
    for (const row of table.rows) {
      if (row.length !== 2) continue;
      candidates.push({ key: row[0].value, text: row[1].value, line: row[1].line, classification: table.classification, heading: table.headings.at(-1),
        state: body.includes(row[1].value) ? 'literal-present-not-semantically-audited' : 'not-integrated-review-required' });
    }
  }
  const notes = model.nodes.filter(n => n.section === 'stat-block' && ['paragraph', 'list', 'blockquote'].includes(n.type))
    .map(n => ({ text: n.raw, line: n.line, classification: n.classification, state: 'review-required' }));
  const imported = dataTables(model);
  const conflicts = numericalConflicts(model, body);
  const composed = composePreview(model, candidates, imported, conflicts.length > 0 || report.diagnostics.some(d => d.severity === 'error'));
  const pending = candidates.filter(c => c.state === 'not-integrated-review-required').length;
  const preview = {
    kind: 'temporary-preview', formal_manuscript: false, title: nonempty(model.metadata.title) ? model.metadata.title : 'Untitled Preview',
    language: typeof model.metadata.output_language === 'string' ? model.metadata.output_language : null, primary_rule: primary, included_rules: model.ownRuleIds,
    source_content: model.ownRuleIds.map(rule_id => ({ path: model.path, rule_id })), origin: 'derived',
    optional_rule: typeof model.metadata.optional_rule === 'boolean' ? model.metadata.optional_rule : null,
    unresolved: strings(model.metadata.unresolved_issues) ? [...model.metadata.unresolved_issues] : [],
    editorial_reservations: strings(model.metadata.editorial_decisions) ? [...model.metadata.editorial_decisions] : [],
    rules: body, gm_guidance: guidance,
    ...composed,
    candidates, rsb_notes: notes,
    references: references(root, model, report),
    counts: { input_files: 1, previews: 1, source_tables: model.tables.length, source_rows: model.tables.reduce((n, t) => n + t.rows.length, 0),
      imported_tables: imported.length, candidate_items: candidates.length, unintegrated_items: pending,
      integrated_items: composed.integrated_items, placed_tables: composed.imported_tables.filter(t => t.placement.placed).length,
      unplaced_tables: composed.imported_tables.filter(t => !t.placement.placed).length,
      unclassified_prose: composed.unclassified_prose.length,
      source_classification_positions: model.classifications.length },
    unverified: ['Item-to-prose equivalence and mixed classification require review.',
      'Item-table identification is a structural candidate; all item values and RSB notes remain available for review.',
      'Imported tables are retained literally; their publication placement and surrounding conditions are not independently audited.']
  };
  report.preview = preview;
  report.preview_artifacts = [
    { kind: 'reader-preview', sha256: sha256(previewMarkdown(preview)), read_back: false },
    { kind: 'editorial-review', sha256: sha256(editorialMarkdown(preview)), read_back: false }
  ];
  report.diagnostics.push(...conflicts);
  if (preview.counts.unplaced_tables) report.diagnostics.push(issue('MS-V14', 'TABLE_PLACEMENT_REVIEW',
    `${preview.counts.unplaced_tables} table(s) are retained in editorial review; reader placement is unresolved`, 1, 'warning'));
  if (composed.unclassified_prose.length) report.diagnostics.push(issue('MS-V09', 'PROSE_CLASSIFICATION_REVIEW',
    `${composed.unclassified_prose.length} prose block(s) lack an explicit classification scope; no classification was inferred`, 1, 'warning'));
  if (pending || notes.length) report.diagnostics.push(issue('MS-V13', 'RSB_COVERAGE_REVIEW',
    `${pending} RSB item(s) and ${notes.length} note block(s) need explicit integration/equivalence review`, 1, 'warning'));
  if (!primary) report.diagnostics.push(issue('MS-V03', 'PRIMARY_AMBIGUOUS', 'No unique primary rule can be determined', 1, 'warning'));
  set(report, 'MS-V01', 'NOT_VERIFIED', 'Parsed and type-checked Content Frontmatter.', ['A Preview intentionally has no formal manuscript Frontmatter or MS-ID.']);
  set(report, 'MS-V03', primary ? 'REVIEW_REQUIRED' : 'NOT_VERIFIED', 'Distinguished declared/defined rules from reader references.', ['Included-rule semantic coverage has not been independently confirmed.']);
  set(report, 'MS-V04', 'PASS', 'Read one Content file and recorded its actual SHA-256, path and declared/defined RL-IDs.');
  set(report, 'MS-V05', 'PASS', 'Checked Content section markers and any used anchors.');
  set(report, 'MS-V07', 'REVIEW_REQUIRED', 'Listed reader-reference candidates without fetching or recursively generating targets.', ['Implicit dependencies and reference permissions require semantic review.']);
  set(report, 'MS-V09', 'REVIEW_REQUIRED', 'Retained classification text and its source positions in the in-memory analysis.', ['A mixed paragraph cannot be reclassified automatically.']);
  set(report, 'MS-V13', 'REVIEW_REQUIRED', 'Retained original prose, data tables and unresolved RSB item candidates.', ['Candidates are not proof that all necessary mechanics have been integrated.']);
  set(report, 'MS-V14', 'REVIEW_REQUIRED', 'Parsed source table header/row/cell order and guarded against silently padded/truncated rows.', ['No formal manuscript table comparison or independent audit was performed.']);
  set(report, 'MS-V17', 'REVIEW_REQUIRED', 'Retained source unresolved_issues and editorial reservations.', ['Publication scope and all unresolved mechanical dependencies remain unaudited.']);
  set(report, 'MS-V20', 'NOT_VERIFIED', 'Recorded actual input/specification fingerprints.', ['No existing independent-audit or publication evidence was validated.']);
  set(report, 'IG-Q01', 'NOT_VERIFIED', 'Checked input metadata; produced one temporary Preview for one input file.', ['Formal manuscript Frontmatter and MS-ID are intentionally absent.']);
  set(report, 'IG-Q02', 'NOT_VERIFIED', 'No audited/done/approved state is assigned.', ['A Preview has no formal workflow Frontmatter.']);
  set(report, 'IG-Q03', 'PASS', 'Recorded file-level Content paths, RL-IDs and actual input fingerprints.');
  set(report, 'IG-Q04', 'REVIEW_REQUIRED', 'Preserved source prose, copied data tables and listed unintegrated RSB information.', ['RSB semantic coverage and item-table roles need confirmation.']);
  set(report, 'IG-Q05', 'REVIEW_REQUIRED', 'Copied selected data-table source text without reordering or deduplication.', ['Formula/prose correspondence and selection completeness need review.']);
  set(report, 'IG-Q06', 'REVIEW_REQUIRED', 'Preserved source labels without guessing classifications.', ['Mixed classification and cell labels need independent confirmation.']);
  set(report, 'IG-Q07', 'REVIEW_REQUIRED', 'Retained unresolved issues, editorial reservations and RSB notes.', ['Meaning and dependency completeness are not automatically proven.']);
  set(report, 'IG-Q08', 'NOT_VERIFIED', 'Checked input section/anchor structure.', ['Preview display markers are not a formal manuscript structure.']);
  set(report, 'IG-Q11', 'REVIEW_REQUIRED', 'Listed intermediate general-rule references.', ['Implicit references and handoff completion require review.']);
  set(report, 'IG-Q12', 'PASS', 'Bound this generation-time report to the actual input/specification bytes.');
  return finalize(root, report, baseline);
}

const auditTime = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?Z$/.test(value) && !Number.isNaN(Date.parse(value));

export function manuscriptFields(model) {
  const m = model.metadata, d = [];
  const allowed = ['schema_version','id','type','title','language','status','primary_rule','included_rules','source_content','origin','editorial','optional_rule','ms_unresolved','notes'];
  for (const key of Object.keys(m)) if (!allowed.includes(key)) d.push(issue('MS-V01','UNKNOWN_MANUSCRIPT_FIELD','Unknown manuscript Frontmatter field'));
  for (const key of ['schema_version', 'id', 'type', 'title', 'language', 'status', 'origin']) {
    if (!nonempty(m[key])) d.push(issue('MS-V01', 'MANUSCRIPT_FIELD', `Manuscript requires a nonempty ${key}`));
  }
  if (m.schema_version !== 'ms-0.5') d.push(issue('MS-V01', 'SCHEMA_VERSION', 'Expected schema_version ms-0.5'));
  if (!['rule', 'spell', 'monster'].includes(m.type)) d.push(issue('MS-V01', 'TYPE_INVALID', 'Unknown manuscript type'));
  if (!STATUSES.includes(m.status)) d.push(issue('MS-V01', 'STATUS_INVALID', 'Unknown manuscript status'));
  if (!ORIGINS.includes(m.origin)) d.push(issue('MS-V01', 'ORIGIN_INVALID', 'Unknown manuscript origin'));
  if (!strings(m.included_rules) || m.included_rules.some(id => !isRuleId(id)) || unique(m.included_rules).length !== m.included_rules.length) d.push(issue('MS-V03', 'INCLUDED_RULES', 'included_rules must contain distinct supported RL-IDs'));
  if (!(m.primary_rule === null || typeof m.primary_rule === 'string' && isRuleId(m.primary_rule))) d.push(issue('MS-V03', 'PRIMARY_RULE', 'primary_rule must be an RL-ID or permitted null'));
  if (typeof m.primary_rule === 'string' && (!Array.isArray(m.included_rules) || !m.included_rules.includes(m.primary_rule))) d.push(issue('MS-V03', 'PRIMARY_NOT_INCLUDED', 'primary_rule is absent from included_rules'));
  if (m.origin === 'editorial-new') {
    if (m.primary_rule !== null || !Array.isArray(m.source_content) || m.source_content.length || !Array.isArray(m.included_rules) || m.included_rules.length) d.push(issue('MS-V03', 'EDITORIAL_NEW_SOURCE', 'editorial-new requires null primary_rule and empty source/included arrays'));
  } else if (!nonempty(m.primary_rule) || !Array.isArray(m.source_content) || !m.source_content.length) {
    d.push(issue('MS-V03', 'DERIVED_SOURCE', 'A source-derived manuscript requires a primary rule and source files'));
  }
  if (!Array.isArray(m.source_content) || m.source_content.some(s => !isMap(s) || !nonempty(s.path) || !isRuleId(s.rule_id))) d.push(issue('MS-V04', 'SOURCE_CONTENT_TYPE', 'source_content must be typed file-level path/RL-ID records'));
  for (const key of ['ms_unresolved', 'notes']) if (m[key] !== undefined && !strings(m[key])) d.push(issue('MS-V01', 'OPTIONAL_FIELD_TYPE', `${key} must be a string array`));
  if (m.optional_rule !== undefined && typeof m.optional_rule !== 'boolean') d.push(issue('MS-V01', 'OPTIONAL_RULE_TYPE', 'optional_rule must be boolean'));
  for (const review of ['reference_review', 'rsb_review', 'publication_review']) {
    const value = isMap(m.editorial) ? m.editorial[review] : null;
    const publication = review === 'publication_review';
    const key = publication ? 'evidence' : 'record';
    if (!isMap(value) || !(publication ? ['not_requested', 'requested', 'approved'] : ['pending', 'done', 'needs_owner']).includes(value.status)
      || !(value[key] === null || nonempty(value[key]))) d.push(issue('MS-V01', 'REVIEW_TYPE', `${review} must have a valid status and ${key}`));
    if (review === 'rsb_review') {
      // 2026-11-16 owner decision: the independent semantic audit is recorded by
      // status, audited_at (UTC) and auditor in Frontmatter; no separate audit file.
      for (const field of ['audited_at', 'auditor']) if (value?.[field] !== undefined && value[field] !== null && !nonempty(value[field]))
        d.push(issue('MS-V01', 'REVIEW_TYPE', `rsb_review.${field} must be null or a non-empty string`));
      if (value?.status === 'done' && !(auditTime(value?.audited_at) && nonempty(value?.auditor)))
        d.push(issue('MS-V20', 'REVIEW_EVIDENCE_MISSING', 'rsb_review done requires audited_at (UTC, YYYY-MM-DDThh:mmZ) and auditor'));
    } else if (value?.status === (publication ? 'approved' : 'done') && !nonempty(value?.[key])) d.push(issue(publication ? 'MS-V11' : 'MS-V20', 'REVIEW_EVIDENCE_MISSING', `${review} requires a real target-version record`));
  }
  return d;
}

function currentIdentity(root, model, report) {
  const d = [], m = model.metadata;
  const prefix = new Map([['rule', 'RUL'], ['spell', 'SPL'], ['monster', 'MON']]).get(m.type);
  if (!prefix || typeof m.id !== 'string' || !new RegExp(`^MS-${prefix}-[0-9]{6}$`).test(m.id)) d.push(issue('MS-V02', 'MANUSCRIPT_ID', 'ID and type do not match a six-digit MS namespace'));
  if (typeof m.language !== 'string' || !prefix || typeof m.id !== 'string' || !manuscriptFileStem(m.id) || model.path !== `manuscripts/${m.language}/${m.type}/${manuscriptFileStem(m.id)}.md`) d.push(issue('MS-V02', 'MANUSCRIPT_LOCATION', 'Manuscript filename or canonical directory does not match its Frontmatter'));
  const base = path.join(root, 'manuscripts');
  function visit(directory) {
    if (!fs.existsSync(directory)) return;
    const resolved = fs.realpathSync(directory);
    const relative = path.relative(fs.realpathSync(root), resolved).split(path.sep).join('/');
    if (!inside(fs.realpathSync(root), resolved) || !(relative === 'manuscripts' || relative.startsWith('manuscripts/'))) {
      d.push(issue('MS-V02', 'MANUSCRIPT_SCAN_LINK', 'A manuscript-directory redirection was not traversed', 1, 'warning')); return;
    }
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isSymbolicLink()) { d.push(issue('MS-V02', 'MANUSCRIPT_SCAN_LINK', 'A manuscript-directory link was not traversed', 1, 'warning')); continue; }
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(full);
      else if (entry.name.endsWith('.md') && path.resolve(full) !== path.resolve(root, model.path)) {
        try {
          const file = readProjectFile(root, full, ['manuscripts'], 'manuscript-collision-check'); addFile(report, file);
          const other = parseDocument(file, 'manuscript');
          if (other.diagnostics.some(x => x.item === 'MS-V01')) d.push(issue('MS-V02', 'MANUSCRIPT_SCAN_UNREADABLE', 'Another current manuscript could not be completely inspected', 1, 'warning'));
          if (nonempty(m.id) && other.metadata.id === m.id) d.push(issue('MS-V02', 'MANUSCRIPT_ID_DUPLICATE', 'Another current manuscript uses this ID'));
        } catch { d.push(issue('MS-V02', 'MANUSCRIPT_SCAN_UNREADABLE', 'Another current manuscript could not be safely read', 1, 'warning')); }
      }
    }
  }
  visit(base);
  return d;
}

export function validateManuscript(root, input, options = {}) {
  return validateFormal(root, input, options);
}

// Physical staging bytes are fingerprinted at their real temporary path.
// The model uses the intended canonical destination for identity/references.
export function validateStagedManuscript(root, staged, destination) {
  const file = readProjectFile(root, staged, ['.cache', 'temp'], 'staged-manuscript');
  return validateFormal(root, destination, {}, file);
}

function validateFormal(root, input, { baseline, baselineFile } = {}, stagedFile) {
  const report = newReport('validate', input);
  if (baselineFile) addFile(report, baselineFile);
  let model;
  try {
    const file = stagedFile || readProjectFile(root, input, ['manuscripts'], 'manuscript'); addFile(report, file);
    model = parseDocument(stagedFile ? { ...file, path: input } : file, 'manuscript'); report.target.path = model.path;
  } catch (error) {
    report.target.path = null;
    report.diagnostics.push(issue('MS-V01', error.code || 'INPUT_UNREADABLE', 'The manuscript input could not be safely read'));
    return finalize(root, report, baseline);
  }
  specs(root, report);
  report.diagnostics.push(...model.diagnostics, ...manuscriptFields(model), ...checkAnchors(model), ...currentIdentity(root, model, report));
  const sources = [], seen = new Set();
  for (const source of Array.isArray(model.metadata.source_content) ? model.metadata.source_content : []) {
    if (!isMap(source) || !nonempty(source.path) || !isRuleId(source.rule_id)) continue;
    if (path.isAbsolute(source.path) || /^[A-Za-z]:|\\|[#?]/.test(source.path) || !/^content\/[^/]+\/rules\/.+\.md$/.test(source.path)) {
      report.diagnostics.push(issue('MS-V04', 'SOURCE_PATH_INVALID', 'A Content source must be a repository-relative Content Markdown path')); continue;
    }
    const key = JSON.stringify([source.path, source.rule_id]);
    if (seen.has(key)) report.diagnostics.push(issue('MS-V04', 'SOURCE_DUPLICATE', 'An identical source path/RL-ID record occurs twice'));
    seen.add(key);
    try {
      const file = readProjectFile(root, source.path, ['content'], 'content'); addFile(report, file);
      const content = parseDocument(file, 'content');
      if (!sources.some(s => s.path === content.path)) { sources.push(content); report.diagnostics.push(...checkContent(content).map(d => ({ ...d, file: content.path }))); }
      if (!content.ownRuleIds.includes(source.rule_id)) report.diagnostics.push(issue('MS-V04', 'SOURCE_RULE_MISMATCH', 'A source file does not declare or define the recorded RL-ID'));
      if (content.metadata.output_language !== model.metadata.language) report.diagnostics.push(issue('MS-V04', 'SOURCE_LANGUAGE', 'Source and manuscript output languages differ'));
    } catch (error) { report.diagnostics.push(issue('MS-V04', error.code || 'SOURCE_MISSING', 'A recorded Content source is missing or cannot be safely read')); }
  }
  const declared = unique(sources.flatMap(s => s.ownRuleIds));
  if (strings(model.metadata.included_rules) && model.metadata.included_rules.some(id => !declared.includes(id))) report.diagnostics.push(issue('MS-V03', 'INCLUDED_SOURCE_MISMATCH', 'An included rule is not declared by any recorded Content source'));
  const refs = references(root, model, report);
  report.reference_candidates = refs;
  const remaining = [...model.tables];
  const unmatched = [];
  for (const source of sources) {
    report.diagnostics.push(...numericalConflicts(source, model.body).map(d => ({ ...d, file: source.path })));
    for (const table of dataTables(source)) {
      const exact = remaining.findIndex(t => tableSignature(t) === tableSignature(table));
      if (exact < 0) unmatched.push({ source, table });
      else remaining.splice(exact, 1);
    }
    for (const label of unique(source.classifications.map(c => c.label))) if (!model.classifications.some(c => c.label === label)) report.diagnostics.push(issue('MS-V09', 'CLASSIFICATION_RETENTION', 'A source classification is not visible in the manuscript', 1, 'warning'));
    for (const unresolved of strings(source.metadata.unresolved_issues) ? source.metadata.unresolved_issues : []) {
      if (!model.body.includes(unresolved) && !(strings(model.metadata.ms_unresolved) && model.metadata.ms_unresolved.includes(unresolved))) report.diagnostics.push({ ...issue('MS-V17', 'UNRESOLVED_RETENTION', 'A source unresolved issue is not present literally; semantic retention needs review', 1, 'warning'), file: source.path });
    }
  }
  // Report header-only differences separately from missing or changed data. Both stay warnings and
  // neither certifies semantic equivalence; exact matches are consumed first for every source.
  const missing = [], headerOnly = [];
  for (const { source, table } of unmatched) {
    const sameRows = remaining.findIndex(t => t.header.length === table.header.length && tableRows(t) === tableRows(table));
    if (sameRows < 0) { missing.push(`${source.path}:${table.line}`); continue; }
    const target = remaining.splice(sameRows, 1)[0];
    const cells = table.header.map((cell, i) => [cell.value, target.header[i].value]).filter(([a, b]) => a !== b)
      .map(([a, b]) => `"${a}" -> "${b}"`).join(', ');
    headerOnly.push({ line: target.line, text: `${source.path}:${table.line} = manuscript line ${target.line}, ${table.rows.length} data row(s), header ${cells}` });
  }
  if (headerOnly.length) report.diagnostics.push(issue('MS-V14', 'TABLE_HEADER_DIFFERS', `${headerOnly.length} source data table(s) match manuscript tables in all data rows; only header cells differ (${headerOnly.map(h => h.text).join('; ')})`, headerOnly[0].line, 'warning'));
  if (missing.length || remaining.length) report.diagnostics.push(issue('MS-V14', 'TABLE_CORRESPONDENCE', `${missing.length} source data table(s) lack an exact or header-only counterpart${missing.length ? ` (${missing.join(', ')})` : ''}; ${remaining.length} manuscript table(s) require separate scope review${remaining.length ? ` (manuscript lines ${remaining.map(t => t.line).join(', ')})` : ''}`, 1, 'warning'));
  for (const node of model.nodes.filter(n => n.type === 'html')) {
    for (const match of node.raw.matchAll(/<!--\s*ms-handoff:\s*([\s\S]*?)-->/g)) {
      if (!['target', 'dice', 'use'].every(key => new RegExp(`${key}="[^"]+"`).test(match[1]))) report.diagnostics.push(issue('MS-V08', 'HANDOFF_ATTRIBUTES', 'A handoff requires nonempty target, dice and use attributes', node.line));
    }
  }
  set(report, 'MS-V01', 'PASS', 'Parsed Frontmatter with YAML 1.2, rejected duplicate keys, checked required fields/types/enumerations.');
  if (model.metadata.type !== 'rule') set(report, 'MS-V01', 'NOT_VERIFIED', 'Checked generic metadata types.', ['Dedicated spell/monster structures are outside stage 1.']);
  set(report, 'MS-V02', 'NOT_VERIFIED', 'Checked ID/type, filename, canonical directory and current-manuscript collisions.', ['Historical allocation/non-reuse and formal issuance are unimplemented.']);
  set(report, 'MS-V03', 'REVIEW_REQUIRED', 'Checked primary/included/source ID shapes and file declarations.', ['Actual included-rule semantic coverage is not independently audited.']);
  set(report, 'MS-V04', 'PASS', 'Read and fingerprinted each recorded Content source; checked path, RL-ID and language.');
  set(report, 'MS-V05', 'PASS', 'Checked required part markers and all used block/table anchors.');
  set(report, 'MS-V07', 'REVIEW_REQUIRED', 'Extracted reader links/RL-ID candidates and checked local target existence without external requests.', ['Existence does not prove valid reader references, fragments or semantic independence.']);
  set(report, 'MS-V08', 'NOT_VERIFIED', 'Checked syntax of handoff attributes when used.', ['Strict locator resolution and handoff semantics are not implemented.']);
  set(report, 'MS-V09', 'REVIEW_REQUIRED', 'Detected labels and possible literal classification loss.', ['Classification scope and mixed paragraphs require independent confirmation.']);
  set(report, 'MS-V12', 'REVIEW_REQUIRED', 'Checked origin metadata and source declarations.', ['Editorial meaning, notes and provenance require target-version independent audit.']);
  set(report, 'MS-V13', 'REVIEW_REQUIRED', 'Checked supported explicit scalar conflicts; extracted table correspondence candidates.', ['All other numeric, formula and conditional equivalence remains unverified.']);
  set(report, 'MS-V14', 'REVIEW_REQUIRED', 'Parsed table cells and compared literal data-table multisets without deduplication.', ['Even literal table matches do not establish scope, notes or restructured-table correctness.']);
  set(report, 'MS-V17', 'REVIEW_REQUIRED', 'Checked possible literal loss of source unresolved issues.', ['Publication scope and semantic preservation remain unverified.']);
  set(report, 'MS-V20', 'NOT_VERIFIED', 'Recorded actual manuscript/source/specification fingerprints.', ['Independent audit records and current-version publication approval have not been verified.']);
  return finalize(root, report, baseline);
}

export function previewMarkdown(preview) {
  if (!preview) return '# Preview unavailable\n';
  const lines = ['<!-- Temporary Preview. See editorial.md and report.json: not issued, audited or publication-approved. -->', '',
    `# ${preview.title}`, '', (preview.reader_rules ?? preview.rules).trimEnd(), ''];
  if (preview.gm_guidance.trim()) lines.push('<!-- GM guidance: separate from mandatory rules -->', '', preview.gm_guidance.trimEnd(), '');
  return lines.join('\n');
}

export function reportMarkdown(report) {
  const clean = value => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
  const lines = ['# Manuscript stage 1 validation', '', `- Mode: ${report.mode}`, `- Target: ${clean(report.target.path || 'unreadable input')}`,
    `- Schema: ${report.manuscript_schema}`, `- Executed: ${report.executed_at}`, `- Conclusion: ${report.summary.conclusion}`,
    '- Independent audit: NOT PERFORMED', '- Publication approval: NOT GRANTED / NOT VERIFIED', '- Formal MS-ID issued: false', '- Generated PASS: false', '',
    '## Input fingerprints', '', '| File | Role | SHA-256 |', '|---|---|---|',
    ...report.fingerprints.map(f => `| ${clean(f.path)} | ${f.role} | ${f.sha256} |`), '',
    '## Checks', '', '| ID | Implementation | Result | Verified scope | Not verified |', '|---|---|---|---|---|'];
  for (const row of [...report.ms_v, ...report.ig_q]) lines.push(`| ${row.id} | ${row.implementation} | ${row.result} | ${clean(row.scope.join('; '))} | ${clean(row.unverified.join('; '))} |`);
  if (report.preview_artifacts) {
    lines.push('', '## Preview artifact fingerprints', '', '| Artifact | Path | SHA-256 | Read back |', '|---|---|---|---|');
    for (const a of report.preview_artifacts) lines.push(`| ${a.kind} | ${clean(a.path || 'in-memory UTF-8 rendering')} | ${a.sha256} | ${a.read_back} |`);
  }
  lines.push('', '## Diagnostics', '', '| File | Item | Severity | Code | Line | Reason |', '|---|---|---|---|---|---|',
    ...report.diagnostics.map(d => `| ${clean(d.file || 'unreadable input')} | ${d.item} | ${d.severity} | ${d.code} | ${d.line} | ${clean(d.reason)} |`), '');
  return lines.join('\n');
}
