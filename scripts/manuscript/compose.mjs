// Conservative method C operations. Exact structural context is required;
// vocabulary, numeric sets and paraphrases never establish semantic equivalence.
const title = raw => raw.replace(/^#+\s*/, '').trim();
const uncertain = text => /未確定|未承認|未確認|要確認|承認待ち|NOT VERIFIED|REVIEW_REQUIRED/.test(text);
const sentences = text => text.match(/[^。]+。/g) || [];

export function composePreview(model, candidates, tables, blocked = false) {
  const core = model.sections.find(s => s.name === 'rules');
  const body = core?.raw || '';
  const nodes = model.nodes.filter(n => n.section === 'rules');
  const edits = [];
  const sameRule = model.ownRuleIds.length === 1;
  const contexts = model.nodes.filter(n => n.section === 'stat-block' && n.type === 'heading')
    .map(n => ({ heading: title(n.raw), classification: n.classification, line: n.line }));
  const unclassified = nodes.filter(n => ['paragraph', 'list', 'table', 'blockquote'].includes(n.type) && !n.classification)
    .map(n => ({ line: n.line, text: n.raw, result: 'REVIEW_REQUIRED',
      reason: '本文の分類区画が明示されていない。RSBの単一分類や語句の類似から推定しない。' }));

  // Only an exact, unique, explicitly classified heading is a placement target.
  function target(heading, classification) {
    if (blocked || !sameRule || !classification) return null;
    if (contexts.filter(c => c.heading === heading && c.classification === classification).length !== 1) return null;
    const matches = nodes.filter(n => n.type === 'heading' && title(n.raw) === heading && n.classification === classification);
    if (matches.length !== 1) return null;
    const head = matches[0], depth = head.raw.match(/^#+/)[0].length;
    const end = nodes.find(n => n.start > head.start && n.type === 'heading' && n.raw.match(/^#+/)[0].length <= depth)?.start ?? core.end;
    return { head, end, nodes: nodes.filter(n => n.start > head.start && n.start < end) };
  }

  for (const candidate of candidates) {
    candidate.result = 'REVIEW_REQUIRED';
    candidate.reason = '分類付きの一意な同名本文区画と、逐字で対応する文章を特定できない。意味対応・重複・条件を編集確認する。';
    // Literal presence is still not semantic proof or proof of classification.
    if (body.includes(candidate.text)) {
      candidate.state = 'literal-present-not-semantically-audited';
      candidate.reason = '本文に同じ字句があるため追加しない。適用範囲と意味の一致は未確認。';
      continue;
    }
    if (uncertain(candidate.text) || /\[(互換|RoT)\]/.test(candidate.text)
      || /出典|検証|制作|編集|採用根拠|承認記録/.test(candidate.key)) {
      candidate.reason = '未確認・未承認等の留保を含むため、自動で必須ルールへ移さない。';
      continue;
    }
    const scope = target(candidate.heading, candidate.classification);
    if (!scope) continue;
    // Other prose or neighboring item values may qualify or contradict the
    // continuation. Without semantic comparison, decline that broader merge.
    if (nodes.filter(n => ['paragraph', 'list', 'blockquote', 'table'].includes(n.type)).length !== 1
      || candidates.filter(c => c.heading === candidate.heading && c.classification === candidate.classification).length !== 1) {
      candidate.reason = '他の本文・同区画のRSB項目との条件や矛盾を機械確認できないため、追加せず編集確認する。';
      continue;
    }
    // A core paragraph that is an entire sentence-prefix of one RSB value
    // establishes a narrow continuation, not a keyword-based equivalence.
    const matches = scope.nodes.filter(n => n.type === 'paragraph' && n.classification === candidate.classification
      && n.raw.trim().endsWith('。') && candidate.text.startsWith(n.raw.trim()) && n.raw.trim() !== candidate.text);
    if (matches.length !== 1 || !candidate.text.endsWith('。')) continue;
    const node = matches[0], suffix = candidate.text.slice(node.raw.trim().length);
    if (!suffix || sentences(suffix).join('') !== suffix) continue;
    const elsewhere = body.slice(0, node.start - core.start) + body.slice(node.end - core.start);
    if (sentences(suffix).some(s => elsewhere.includes(s))) {
      candidate.reason = '追加部分と同じ文が別区画にあるため、重複と分類を編集確認する。';
      continue;
    }
    // Competing values or overlapping edits are ambiguous, even if one is a prefix.
    if (candidates.filter(c => c.heading === candidate.heading && c.text.startsWith(node.raw.trim())).length !== 1
      || edits.some(e => e.start < node.end && e.end > node.start)) continue;
    edits.push({ start: node.start, end: node.end, text: candidate.text + node.raw.slice(node.raw.trimEnd().length) });
    candidate.state = 'literal-continuation-integrated-review-required';
    candidate.reason = '同一分類・同名区画の逐字一致する文末へ、RSBの残りの文を無改変で接続した。独立した意味照合は未実施。';
  }

  const imported = tables.map(t => ({ heading: t.headings, classification: t.classification, line: t.line,
    raw: t.raw, notes: t.notes, rows: t.rows.length, columns: t.header.length,
    placement: { result: 'REVIEW_REQUIRED', placed: false,
      reason: '一意な同名・同分類の本文見出しがないため未配置。原表と注記は編集確認用に保持する。' } }));
  // Retain source order globally. If even one target is ambiguous, do not move
  // a subset ahead of its preceding/following tables and silently change order.
  const targets = tables.map(t => target(t.headings.at(-1), t.classification));
  const ordered = targets.every(Boolean) && targets.every((s, i) => !i || s.end >= targets[i - 1].end);
  const unattachedNotes = model.nodes.some(n => n.section === 'stat-block' && ['paragraph', 'list', 'blockquote'].includes(n.type)
    && !tables.some(t => t.notes.some(note => note.line === n.line)));
  const reasons = tables.map((t, i) => {
    const scope = targets[i];
    if (!scope) return '出典・本文の一意な同名・同分類区画を確認できない。または入力・RL-ID対応に未確認事項がある。';
    if (unattachedNotes) return '表に付属すると確認できないRSB表外注記があり、条件の適用範囲を確認できない。';
    if (uncertain(t.raw + t.notes.map(n => n.raw).join(''))) return '表または注記に未確認の留保があり、本文への配置は編集確認が必要。';
    if (/\[(互換|RoT)\]/.test(t.raw)) return 'セル内の分類目印と区画の適用範囲を個別に確認する必要がある。';
    if (scope.nodes.some(n => n.type === 'table')) return '本文の既存表との対応・重複を確認できない。';
    if (t.notes.some(note => body.includes(note.raw.trim()))) return '注記の本文との重複・適用範囲を確認できない。';
    if (candidates.some(c => c.heading === t.headings.at(-1)
      && !scope.nodes.some(n => n.classification === c.classification && n.raw.includes(c.text)))) return '同区画のRSB項目の条件が本文区画に保持されるか未確認。';
    return null;
  });
  const safe = ordered && reasons.every(r => !r);
  if (!safe) for (let i = 0; i < imported.length; i++) imported[i].placement.reason = reasons[i]
    || '他の表の配置・条件が未確認、または原表の順序を保てないため、表群を自動配置しない。';
  if (safe) {
    for (let i = 0; i < tables.length; i++) {
      const t = tables[i], scope = targets[i];
      edits.push({ start: scope.end, end: scope.end,
        text: `\n${t.raw.trimEnd()}\n\n${t.notes.map(n => n.raw.trimEnd()).join('\n\n')}\n\n` });
      imported[i].placement = { result: 'REVIEW_REQUIRED', placed: true, line: scope.head.line,
        reason: '一意な同名・同分類の本文区画の末尾へ、原表・注記を原順で配置。意味と参照の独立確認は未実施。' };
    }
  }
  // Stable order at shared insertion offsets preserves identical repeated tables.
  edits.sort((a, b) => a.start - b.start);
  let cursor = core?.start || 0, rendered = '';
  for (const edit of edits) {
    rendered += model.text.slice(cursor, edit.start) + edit.text;
    cursor = edit.end;
  }
  rendered += model.text.slice(cursor, core?.end || cursor);
  return { reader_rules: rendered, imported_tables: imported,
    classification_contexts: contexts, unclassified_prose: unclassified,
    integrated_items: candidates.filter(c => c.state === 'literal-continuation-integrated-review-required').length };
}

export function editorialMarkdown(preview) {
  const lines = ['# Previewの編集確認', '',
    'このファイルは制作・確認用です。原稿本文はpreview.mdです。正式MS-ID未発行、Generated PASS未確定、独立監査未実施、出版未承認です。', '',
    '## 出典', '', ...preview.source_content.map(s => `- ${s.path} (${s.rule_id})`), '',
    '## 未確定事項', '', ...preview.unresolved.map(s => `- ${s}`), '',
    '## 編集上の留保', '', ...preview.editorial_reservations.map(s => `- ${s}`), '',
    '## 分類の適用範囲', ''];
  for (const c of preview.classification_contexts) lines.push(`- 出典${c.line}行: ${c.heading} (${c.classification || '分類未確認'})`);
  for (const n of preview.unclassified_prose) lines.push(`- 本文の出典${n.line}行: ${n.result} — ${n.reason}`, '', n.text.trimEnd(), '');
  lines.push('', '## RSBの対応・統合確認', '');
  for (const c of preview.candidates) lines.push(`### ${c.key} — [${c.classification || '分類未確認'}]`, '',
    c.text, '', `${c.result}: ${c.reason} (出典${c.line}行 / ${c.state})`, '');
  lines.push('## データ表の配置確認', '');
  for (const table of preview.imported_tables) lines.push(`### ${table.heading.join(' / ')}`, '',
    `${table.placement.placed ? '本文へ配置' : '未配置'} / ${table.placement.result}: ${table.placement.reason} (出典${table.line}行)`, '',
    table.raw.trimEnd(), '', ...table.notes.map(n => n.raw.trimEnd()), '');
  lines.push('## RSB表外注記の確認', '', ...preview.rsb_notes.map(n => `[${n.classification || '分類未確認'}] 出典${n.line}行\n\n${n.text.trimEnd()}\n`), '');
  return lines.join('\n');
}
