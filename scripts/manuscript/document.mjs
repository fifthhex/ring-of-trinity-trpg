import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { TextDecoder } from 'node:util';
import { marked } from 'marked';
import YAML from 'yaml';

export const RULE_ID = /^RL-(?:ADV|CAM|CBT|CHR|CLS|DMG|EQP|GEN|MON|SPL|TRS|WAR)-[0-9]{3}$/;
export const isRuleId = value => typeof value === 'string' && RULE_ID.test(value);
// General rule manuscripts are stored as ms-rule-NNNNNN.md for MS-RUL-NNNNNN
// (owner decision 2026-11-30). The unused MS-SPL/MS-MON numbering keeps the
// lowercase ID so it never collides with ms-spell-<slug>/ms-monster-<slug>.
// Returns null for anything that is not a numbered manuscript ID.
export const manuscriptFileStem = id => {
  const m = typeof id === 'string' && id.match(/^MS-(RUL|SPL|MON)-([0-9]{6})$/);
  if (!m) return null;
  return m[1] === 'RUL' ? `ms-rule-${m[2]}` : id.toLowerCase();
};
export const RULE_IDS = /(?<![A-Za-z0-9-])RL-(?:ADV|CAM|CBT|CHR|CLS|DMG|EQP|GEN|MON|SPL|TRS|WAR)-[0-9]{3}(?![A-Za-z0-9-])/g;
export const STATUSES = ['generated', 'editing', 'in_review', 'audited', 'on_hold', 'retired'];
export const ORIGINS = ['derived', 'editorial-new', 'mixed'];
export const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export const unique = values => [...new Set(values)];
export const isMap = value => value !== null && typeof value === 'object' && !Array.isArray(value);
export const strings = value => Array.isArray(value) && value.every(x => typeof x === 'string');
export const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function issue(item, code, reason, line = 1, severity = 'error') {
  return { item, code, reason, line, severity };
}

export function inside(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

export function readProjectFile(root, requested, roles = ['content', 'manuscripts', 'docs'], role = 'input') {
  const realRoot = fs.realpathSync(root);
  const lexical = path.resolve(realRoot, requested);
  if (!inside(realRoot, lexical)) throw Object.assign(new Error('Repository-relative input required'), { code: 'PATH_OUTSIDE_ROOT' });
  const relative = path.relative(realRoot, lexical).split(path.sep).join('/');
  if (!roles.some(prefix => relative.startsWith(`${prefix}/`))) {
    throw Object.assign(new Error('Input is outside the permitted document directories'), { code: 'INPUT_SCOPE' });
  }
  const real = fs.realpathSync(lexical);
  if (!inside(realRoot, real) || !fs.statSync(real).isFile()) {
    throw Object.assign(new Error('Input must be a regular file inside the repository'), { code: 'UNSAFE_INPUT' });
  }
  // A junction must not turn a permitted Content path into a private reference path.
  const realRelative = path.relative(realRoot, real).split(path.sep).join('/');
  if (!roles.some(prefix => realRelative.startsWith(`${prefix}/`))) {
    throw Object.assign(new Error('Resolved input is outside the permitted document directories'), { code: 'INPUT_SCOPE' });
  }
  const bytes = fs.readFileSync(real);
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  return { path: relative, text, sha256: sha256(bytes), role };
}

// Marked supplies Markdown structure. This lexical guard ONLY checks source row
// widths because GFM parsers may silently pad or truncate malformed table rows.
// It retains source spelling; it is not a replacement Markdown parser.
function sourceCells(line) {
  const spans = [];
  let start = 0;
  let slashes = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '|' && slashes % 2 === 0) {
      spans.push({ raw: line.slice(start, i), start, end: i });
      start = i + 1;
    }
    slashes = ch === '\\' ? slashes + 1 : 0;
  }
  spans.push({ raw: line.slice(start), start, end: line.length });
  if (spans[0]?.raw.trim() === '') spans.shift();
  if (spans.at(-1)?.raw.trim() === '') spans.pop();
  return spans.map((cell, column) => ({ ...cell, column: column + 1, value: cell.raw.trim() }));
}

function inlineWalk(tokens, visit) {
  for (const token of tokens || []) {
    visit(token);
    if (token.type !== 'code' && token.type !== 'codespan') inlineWalk(token.tokens, visit);
    if (token.items) for (const child of token.items) inlineWalk(child.tokens, visit);
    if (token.type === 'table') {
      for (const cell of [...token.header, ...token.rows.flat()]) inlineWalk(cell.tokens, visit);
    }
  }
}

export function parseDocument(file, kind = 'content') {
  const diagnostics = [];
  const text = file.text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (/\r/.test(text)) diagnostics.push(issue('MS-V01', 'LONE_CR', 'Unsupported lone carriage return'));
  const front = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  let metadata = {};
  if (!front) diagnostics.push(issue('MS-V01', 'FRONTMATTER_MISSING', 'A delimited YAML Frontmatter is required'));
  else {
    try {
      const document = YAML.parseDocument(front[1], { version: '1.2', uniqueKeys: true });
      for (const error of document.errors) diagnostics.push(issue('MS-V01', 'YAML_ERROR', error.code || 'Invalid YAML', (error.linePos?.[0]?.line || 1) + 1));
      for (const warning of document.warnings) diagnostics.push(issue('MS-V01', 'YAML_WARNING', warning.code || 'Unsupported YAML feature', 1, 'warning'));
      if (!document.errors.length) {
        const value = document.toJS({ maxAliasCount: 100 });
        if (isMap(value)) metadata = value;
        else diagnostics.push(issue('MS-V01', 'FRONTMATTER_TYPE', 'Frontmatter must be a mapping'));
      }
    } catch {
      diagnostics.push(issue('MS-V01', 'YAML_ERROR', 'YAML could not be decoded within the supported limits'));
    }
  }
  const bodyOffset = front?.[0].length || 0;
  const body = text.slice(bodyOffset);
  const lineAt = offset => text.slice(0, offset).split('\n').length;
  let tokens;
  try { tokens = marked.lexer(body, { gfm: true, breaks: false }); }
  catch { tokens = []; diagnostics.push(issue('MS-V05', 'MARKDOWN_ERROR', 'Markdown could not be parsed')); }
  const nodes = [], tables = [], references = [], markers = [], classifications = [], sections = [];
  let offset = bodyOffset, active = null, headings = [], activeClass = null;
  for (const token of tokens) {
    const start = offset;
    offset += token.raw.length;
    const line = lineAt(start);
    if (token.type === 'html') {
      let localOffset = 0;
      for (const rawLine of token.raw.split('\n')) {
        const match = rawLine.match(/^<!-- (section|ms-part): ([a-z-]+) -->$/);
        if (match) {
          if (active) active.end = start + localOffset;
          active = { family: match[1], name: match[2], line: lineAt(start + localOffset), start: start + localOffset + rawLine.length + 1, end: text.length };
          sections.push(active); markers.push({ family: match[1], name: match[2], line: active.line });
          headings = []; activeClass = null;
        }
        localOffset += rawLine.length + 1;
      }
      if (/<table\b/i.test(token.raw)) diagnostics.push(issue('MS-V14', 'HTML_TABLE_UNSUPPORTED', 'HTML tables require a separate parser and independent review', line, 'warning'));
    }
    if (token.type === 'heading') {
      headings = headings.filter(h => h.depth < token.depth);
      const label = token.text.match(/^\[([^\]]+)\]/);
      const headingClass = label ? (['互換', 'RoT'].includes(label[1]) ? label[1] : null)
        : active?.name === 'stat-block' && token.depth === 3 ? null : undefined;
      headings.push({ depth: token.depth, text: token.text, classification: headingClass });
      activeClass = [...headings].reverse().find(h => h.classification !== undefined)?.classification ?? null;
      if (label) {
        if (headingClass === null) diagnostics.push(issue('MS-V09', 'UNKNOWN_CLASSIFICATION', 'An unrecognized classification label needs review', line, 'warning'));
      }
      if (active?.name === 'stat-block' && token.depth === 3 && !label) {
        diagnostics.push(issue('MS-V09', 'CLASSIFICATION_MISSING', 'An RSB heading has no explicit classification', line, 'warning'));
      }
    }
    const node = { type: token.type, raw: token.raw, line, start, end: offset, section: active?.name || null,
      headings: headings.map(h => h.text), classification: activeClass };
    nodes.push(node);
    if (token.type === 'table') {
      const lines = token.raw.trimEnd().split('\n');
      const rawHeader = sourceCells(lines[0]);
      const rows = lines.slice(2).map((rawLine, i) => {
        const rawCells = sourceCells(rawLine);
        if (rawCells.length !== token.header.length) diagnostics.push(issue('MS-V14', 'TABLE_WIDTH', `Table row has ${rawCells.length} cells; expected ${token.header.length}`, line + i + 2));
        return rawCells.map(cell => ({ ...cell, text: token.rows[i]?.[cell.column - 1]?.text ?? null, line: line + i + 2 }));
      });
      const header = rawHeader.map((cell, i) => ({ ...cell, text: token.header[i]?.text ?? null, line }));
      const table = { ...node, ordinal: tables.filter(t => t.section === node.section && JSON.stringify(t.headings) === JSON.stringify(node.headings)).length + 1,
        header, rows, align: token.align, notes: [] };
      tables.push(table);
    }
    if (token.type === 'paragraph' && /\|/.test(token.raw) && /(?:^|\n)\s*\|?\s*:?-{3,}/.test(token.raw)) {
      diagnostics.push(issue('MS-V14', 'TABLE_UNPARSED', 'A table-like block was not parsed as a Markdown table', line));
    }
    if (token.type !== 'code') {
      inlineWalk([token], inline => {
        if (inline.type === 'table' && token.type !== 'table') diagnostics.push(issue('MS-V14', 'NESTED_TABLE_UNSUPPORTED', 'A nested Markdown table requires a separate structure review', line, 'warning'));
        if (inline.type === 'link' || inline.type === 'image') references.push({ kind: inline.type, target: inline.href, text: inline.text, line, section: node.section });
        // Only reader-visible token text: code, comments and YAML are excluded.
        if (inline.type === 'text' && typeof inline.text === 'string') {
          for (const id of inline.text.match(RULE_IDS) || []) references.push({ kind: 'rule-id', target: id, line, section: node.section });
        }
      });
      for (const [index, rawLine] of token.raw.split('\n').entries()) {
        for (const label of rawLine.matchAll(/\[(互換|RoT)\]/g)) classifications.push({ label: label[1], line: line + index, column: label.index + 1, section: node.section, nodeType: token.type });
      }
    }
  }
  for (const section of sections) section.raw = text.slice(section.start, section.end);
  for (const table of tables) {
    const index = nodes.findIndex(n => n.start === table.start);
    for (let next = index + 1; next < nodes.length; next++) {
      const node = nodes[next];
      if (node.section !== table.section || ['table', 'heading'].includes(node.type)) break;
      if (['paragraph', 'list', 'blockquote'].includes(node.type)) table.notes.push({ raw: node.raw, line: node.line });
    }
  }
  const markerNames = markers.map(m => `${m.family}:${m.name}`);
  const expected = kind === 'content' ? ['section:stat-block', 'section:rules'] : ['ms-part:rules'];
  const optional = kind === 'content' ? 'section:gm-guidance' : 'ms-part:gm-guidance';
  if (JSON.stringify(markerNames) !== JSON.stringify(expected) && JSON.stringify(markerNames) !== JSON.stringify([...expected, optional])) {
    diagnostics.push(issue('MS-V05', 'SECTION_MARKERS', 'Required section markers must occur once, in the specified order'));
  }
  const definitions = nodes.filter(n => n.type === 'heading' && n.section === 'stat-block')
    .flatMap(n => n.raw.replace(/^#+\s+/, '').replace(/^\[(互換|RoT)\]\s*/, '').match(/^(RL-[A-Z]{3}-[0-9]{3})(?=\s|[:：]|$)/)?.[1] || []).filter(isRuleId);
  const ownRuleIds = unique([...(isRuleId(metadata.rule_id) ? [metadata.rule_id] : []), ...definitions]);
  // Lexical candidates retain their source context. They are never semantic
  // proof, an adopted rule, or a numeric-set equality test.
  const mechanics = { numbers: [], formulae: [], conditions: [], exceptions: [] };
  for (const node of nodes.filter(n => !['code', 'html', 'space'].includes(n.type))) {
    for (const [index, rawLine] of node.raw.split('\n').entries()) {
      const context = { line: node.line + index, section: node.section, classification: node.classification };
      for (const value of rawLine.matchAll(/[+-]?\d+(?:,\d{3})*(?:\.\d+)?(?:d\d+(?:[+-]\d+)?)?(?:[〜–-]\d+)?%?/g)) mechanics.numbers.push({ ...context, column: value.index + 1, text: value[0] });
      for (const value of rawLine.matchAll(/`([^`\n]*(?:=|>=|<=)[^`\n]*)`/g)) mechanics.formulae.push({ ...context, column: value.index + 1, text: value[1] });
      if (/条件|場合|以内|以上|のみ|なら/.test(rawLine)) mechanics.conditions.push({ ...context, text: rawLine });
      if (/ただし|例外|除く|場合だけ/.test(rawLine)) mechanics.exceptions.push({ ...context, text: rawLine });
    }
  }
  return { path: file.path, sha256: file.sha256, kind, metadata, text, body, sections, markers, nodes, tables, references,
    classifications, ownRuleIds, mechanics, diagnostics };
}

export function checkContent(model) {
  const d = [...model.diagnostics], m = model.metadata;
  for (const key of ['rule_id', 'title', 'category', 'output_language']) {
    if (!nonempty(m[key])) d.push(issue('MS-V01', 'CONTENT_FIELD', `Content requires a nonempty ${key}`));
  }
  if (!isRuleId(m.rule_id)) d.push(issue('MS-V03', 'RULE_ID_INVALID', 'Content rule_id is not a supported RL-ID'));
  if (typeof m.optional_rule !== 'boolean') d.push(issue('MS-V01', 'CONTENT_FIELD_TYPE', 'optional_rule must be a boolean'));
  if (m.unresolved_issues !== undefined && !strings(m.unresolved_issues)) d.push(issue('MS-V17', 'UNRESOLVED_TYPE', 'unresolved_issues must be a string array'));
  if (m.editorial_decisions !== undefined && !strings(m.editorial_decisions)) d.push(issue('MS-V01', 'EDITORIAL_TYPE', 'editorial_decisions must be a string array'));
  if (isRuleId(m.rule_id) && m.category !== m.rule_id.split('-')[1]) d.push(issue('MS-V03', 'CONTENT_CATEGORY', 'Content category does not match its declared Rule ID'));
  if (m.source_md !== undefined || model.classifications.some(c => c.label === '互換')) {
    for (const key of ['source_md', 'source_language', 'adoption_basis']) if (!nonempty(m[key])) d.push(issue('MS-V01', 'CONTENT_SOURCE_FIELD', `B/X-derived Content requires ${key}`));
    if (!Array.isArray(m.bx_pages) || !m.bx_pages.length || m.bx_pages.some(p => !isMap(p) || !nonempty(p.book) || !nonempty(p.printed) || !Number.isInteger(p.pdf) || p.pdf < 1)) d.push(issue('MS-V01', 'CONTENT_PAGES', 'bx_pages must contain typed printed/PDF page records'));
  }
  if (!model.sections.find(s => s.name === 'stat-block')?.raw.trim()) d.push(issue('MS-V05', 'RSB_MISSING', 'The Content RSB section is empty'));
  return d;
}

export function checkAnchors(model) {
  const d = [], blocks = new Set(), tables = new Set();
  let open = null;
  for (const node of model.nodes.filter(n => n.type === 'html')) {
    for (const match of node.raw.matchAll(/<!--\s*(ms-block-start|ms-block-end|ms-table|ms-block):\s*([^\n]*?)\s*-->/g)) {
      const [type, value] = [match[1], match[2].trim()];
      if (type === 'ms-block-start') {
        if (open || blocks.has(value) || !/^[A-Za-z0-9_-]+$/.test(value)) d.push(issue('MS-V05', 'ANCHOR_START', 'Duplicate, nested or invalid block start', node.line));
        blocks.add(value); open = value;
      } else if (type === 'ms-block-end') {
        if (!open || value !== open) d.push(issue('MS-V05', 'ANCHOR_END', 'Block end does not match its start', node.line));
        open = null;
      } else if (type === 'ms-table') {
        const parsed = value.match(/^([A-Za-z0-9_-]+)\s+src=([A-Za-z0-9_-]+)$/);
        if (!parsed || tables.has(parsed[1]) || parsed[2] !== open) d.push(issue('MS-V05', 'TABLE_ANCHOR', 'Table anchor must be unique and belong to its open block', node.line));
        if (parsed) tables.add(parsed[1]);
        const next = model.nodes.find(n => n.start >= node.end && n.type !== 'space');
        if (next?.type !== 'table') d.push(issue('MS-V05', 'TABLE_ANCHOR_POSITION', 'A table anchor must immediately precede its table', node.line));
      } else d.push(issue('MS-V05', 'ANCHOR_LEGACY', 'Start-only ms-block anchors are not supported', node.line));
    }
  }
  if (open) d.push(issue('MS-V05', 'ANCHOR_UNCLOSED', 'A block has no end marker'));
  return d;
}

export function numericalConflicts(source, targetText) {
  const d = [];
  const tables = source.tables.filter(t => t.section === 'stat-block' && t.header.length === 2 && t.header[0].value === '項目');
  const keys = tables.flatMap(t => t.rows.filter(r => r.length === 2).map(r => r[0].value));
  for (const table of tables) {
    for (const row of table.rows) {
      if (row.length !== 2 || !/^[+-]?\d+(?:\.\d+)?$/.test(row[1].value)) continue;
      if (keys.filter(key => key === row[0].value).length !== 1 || source.ownRuleIds.length !== 1) continue;
      const key = row[0].value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const expression = new RegExp(`${key}\\s*(?:は|[:：=])\\s*([+-]?\\d+(?:\\.\\d+)?)(?![0-9.])`, 'g');
      const matches = [...targetText.matchAll(expression)];
      if (matches.length !== 1) continue;
      for (const match of matches) if (match[1] !== row[1].value) {
        d.push(issue('MS-V13', 'SCALAR_CONFLICT', 'A scalar under the same explicit item name differs from its RSB value', row[1].line));
      }
    }
  }
  return d;
}
