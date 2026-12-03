#!/usr/bin/env python3
"""Replace explicit forbidden variants in Markdown using one longest-match scan.

Only caller-specified manuscripts are read. Default: print a diff and ambiguity
report. --write is temporarily disabled by the project owner's decision;
use dry-run for inspection. Dry-run does not write manuscripts or sidecars.
This deliberately conservative lexer is not a complete Markdown renderer.
"""
from __future__ import annotations

import argparse
import csv
import difflib
import json
import re
from collections import defaultdict
from pathlib import Path

from lint_glossary import ROOT, add_mode, read_allowlist, read_rows, split_values, validate


def protected_ranges(text: str) -> list[tuple[int, int]]:
    """Protect code, HTML syntax, raw HTML code, comments, and link destinations."""
    spans: list[tuple[int, int]] = []
    reference_labels: set[str] = set()
    def normalize_label(value: str) -> str:
        return ' '.join(value.split()).casefold()

    offset, fence, fence_length, fence_start = 0, None, 0, 0
    for line in text.splitlines(keepends=True):
        match = re.match(r' {0,3}(`{3,}|~{3,})(.*)', line)
        if fence:
            if match and match[1][0] == fence and len(match[1]) >= fence_length and not match[2].strip():
                spans.append((fence_start, offset + len(line)))
                fence = None
        elif match:
            fence, fence_length, fence_start = match[1][0], len(match[1]), offset
        elif line.startswith(('    ', '\t')):
            spans.append((offset, offset + len(line)))
        elif re.match(r' {0,3}\[[^\]\n]+\]:', line):
            # Conservatively preserve the whole reference definition, including titles.
            spans.append((offset, offset + len(line)))
            definition = re.match(r' {0,3}\[([^\]\n]+)\]:', line)
            reference_labels.add(normalize_label(definition[1]))
        offset += len(line)
    if fence:
        spans.append((fence_start, len(text)))
    for pattern, flags in [
        (r'<!--[\s\S]*?(?:-->|\Z)', 0),
        (r'<(pre|code|script|style)\b[^>]*>[\s\S]*?</\1\s*>', re.I),
        (r'<(?:[^>"\']|"[^"]*"|\'[^\']*\')*>', 0),
        (r'(?<!\\)`+[^`]*?(?:`+)', 0),
        (r'(?:https?://|mailto:)[^\s<>\)\]]+', re.I),
    ]:
        for match in re.finditer(pattern, text, flags):
            spans.append(match.span())
    # Backtick spans can contain shorter runs; only an equally sized run closes.
    position = 0
    while position < len(text):
        match = re.search(r'(?<!\\)`+', text[position:])
        if not match:
            break
        start, end = position + match.start(), position + match.end()
        closing = re.search(r'(?<!`)' + re.escape(text[start:end]) + r'(?!`)', text[end:])
        if closing:
            finish = end + closing.end()
            spans.append((start, finish))
            position = finish
        else:
            position = end
    # Inline link destinations: parentheses nest, escapes and quoted titles are preserved.
    for match in re.finditer(r'(?<!\\)\]\(', text):
        start, position, depth, quote = match.end() - 1, match.end(), 1, None
        while position < len(text) and depth:
            char = text[position]
            if char == '\\':
                position += 2
                continue
            if quote:
                if char == quote:
                    quote = None
            elif char in '\"\'':
                quote = char
            elif char == '(':
                depth += 1
            elif char == ')':
                depth -= 1
            position += 1
        # An incomplete destination is uncertain; preserve through end of line.
        if depth:
            newline = text.find('\n', start)
            position = newline if newline >= 0 else len(text)
        spans.append((start, position))
    # Reference IDs are lookup keys, not display text.
    for match in re.finditer(r'(?<!\\)\]\[([^\]\n]*)\]', text):
        spans.append((match.start() + 1, match.end()))
    # In collapsed [label][] and shortcut [label] references, display text is also
    # the lookup key. Preserve that key when a corresponding definition exists.
    # The same rule covers image references ![label][]. Explicit inline links
    # and full references [display][key] keep their freely editable display text.
    for match in re.finditer(r'(?<!\\)\[((?:\\.|[^\[\]\\]){1,999})\](\[\])?', text):
        if normalize_label(match[1]) not in reference_labels:
            continue
        following = text[match.end():match.end() + 1]
        if match[2] or following not in ('(', '['):
            spans.append(match.span())
    merged: list[tuple[int, int]] = []
    for start, end in sorted(spans):
        if merged and start <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(merged[-1][1], end))
        else:
            merged.append((start, end))
    return merged


def ascii_word(char: str) -> bool:
    return bool(char and re.fullmatch(r'[A-Za-z0-9_]', char))


def replace_text(text: str, rows: list[dict[str, str]],
                 allowlist: dict[str, list[str]] | None = None
                 ) -> tuple[str, list[dict[str, object]], list[dict[str, object]]]:
    allowlist = allowlist or {}
    variants: dict[str, list[dict[str, str]]] = defaultdict(list)
    canonical = {r['ja'] for r in rows}
    english: dict[str, set[str]] = defaultdict(set)
    for row in rows:
        for term in [row['en'], *split_values(row['en_alt'])]:
            english[term.casefold()].add(row['id'])
        for variant in split_values(row['forbidden']):
            variants[variant].append(row)
    tokens = sorted(canonical | set(variants), key=lambda value: (-len(value), value))
    if not tokens:
        return text, [], []
    pattern = re.compile('|'.join(re.escape(token) for token in tokens))
    ranges = protected_ranges(text)
    changes: list[dict[str, object]] = []
    skipped: list[dict[str, object]] = []
    out, position, protected_index = [], 0, 0
    for match in pattern.finditer(text):
        start, end = match.span()
        while protected_index < len(ranges) and ranges[protected_index][1] <= start:
            protected_index += 1
        if protected_index < len(ranges) and ranges[protected_index][0] < end:
            continue
        term = match[0]
        if term not in variants:
            continue
        candidates = variants[term]
        reason = None
        if term in canonical:
            reason = 'canonical term also used as a forbidden variant'
        elif len({r['id'] for r in candidates}) != 1:
            reason = 'multiple target concepts'
        row = candidates[0]
        if not reason and row['ja'] in allowlist:
            reason = 'duplicate-ja allowlist'
        if not reason and any(row[f] == 'true' for f in ['review', 'flag', 'objection']):
            reason = 'review, flag, or objection requires review'
        if not reason and any(len(english[t.casefold()]) > 1 for t in [row['en'], *split_values(row['en_alt'])]):
            reason = 'polysemous English form requires context'
        if not reason and ((start > 0 and ascii_word(term[0]) and ascii_word(text[start - 1]))
                           or (end < len(text) and ascii_word(term[-1]) and ascii_word(text[end]))):
            reason = 'partial English word'
        if not reason and re.fullmatch(r'[ァ-ヺー・]+', term) and (
                (start > 0 and re.fullmatch(r'[ァ-ヺー・]', text[start - 1]))
                or (end < len(text) and re.fullmatch(r'[ァ-ヺー・]', text[end]))):
            reason = 'possible partial katakana compound'
        if not reason and start > 0 and text[start - 1] == '\\':
            reason = 'escaped Markdown text'
        location = {'line': text.count('\n', 0, start) + 1,
                    'column': start - text.rfind('\n', 0, start),
                    'term': term, 'ids': sorted({r['id'] for r in candidates})}
        if reason:
            skipped.append({**location, 'reason': reason})
            continue
        replacement = row['ja']
        if row['category'] == 'spell':
            # Do not insert nested spans into an existing spell-name wrapper.
            preceding = text[:start]
            opening = list(re.finditer(r'<span\b[^>]*class=[\"\'][^\"\']*\bspell-name\b[^\"\']*[\"\'][^>]*>', preceding, re.I))
            last_close = preceding.lower().rfind('</span>')
            if not opening or opening[-1].start() < last_close:
                replacement = f'<span class="spell-name">{replacement}</span>'
        out.extend([text[position:start], replacement])
        position = end
        changes.append({**location, 'replacement': replacement})
    out.append(text[position:])
    return ''.join(out), changes, skipped


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('files', type=Path, nargs='+', help='explicit manuscript paths')
    parser.add_argument('--csv', type=Path, default=ROOT / 'docs/glossary.csv')
    parser.add_argument('--allowlist', type=Path)
    add_mode(parser)
    args = parser.parse_args()
    if args.write:
        parser.exit(2, "--write is temporarily disabled by the project owner's decision; "
                       "use dry-run for inspection.\n")
    try:
        rows, allowlist = read_rows(args.csv), read_allowlist(args.allowlist)
        errors, _ = validate(rows, allowlist)
        if errors:
            raise ValueError('\n'.join(errors))
        plans = []
        for path in args.files:
            if path.resolve() == args.csv.resolve():
                raise ValueError('the glossary CSV is not a manuscript')
            original = path.read_bytes().decode('utf-8')
            revised, changes, skipped = replace_text(original, rows, allowlist)
            # Verify stable output before any writes, rather than guessing about unusual overlaps.
            again, _, _ = replace_text(revised, rows, allowlist)
            if again != revised:
                raise ValueError(f'{path}: replacement would not be idempotent; no files written')
            diff = ''.join(difflib.unified_diff(original.splitlines(True), revised.splitlines(True),
                                               fromfile=str(path), tofile=str(path)))
            plans.append((path, revised, diff, changes, skipped))
        # Validate every manuscript before mutating any of them.
        for path, revised, diff, changes, skipped in plans:
            report = {'file': str(path), 'changes': changes, 'skipped': skipped}
            print(json.dumps(report, ensure_ascii=False, sort_keys=True))
            if args.write and changes:
                Path(str(path) + '.terms.diff').write_text(diff, encoding='utf-8', newline='\n')
                Path(str(path) + '.terms.json').write_text(json.dumps(report, ensure_ascii=False,
                                                                    sort_keys=True, indent=2) + '\n',
                                                         encoding='utf-8', newline='\n')
                path.write_bytes(revised.encode('utf-8'))
            elif args.write and skipped:
                Path(str(path) + '.terms.json').write_text(json.dumps(report, ensure_ascii=False,
                                                                    sort_keys=True, indent=2) + '\n',
                                                         encoding='utf-8', newline='\n')
            elif not args.write:
                print(diff, end='')
    except (OSError, UnicodeError, ValueError, csv.Error) as exc:
        parser.exit(2, f'{exc}\n')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
