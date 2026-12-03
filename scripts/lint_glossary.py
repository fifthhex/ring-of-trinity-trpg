#!/usr/bin/env python3
"""Validate the draft glossary, without modifying files (Python standard library only)."""
from __future__ import annotations

import argparse
import csv
import io
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIELDS = ['id', 'en', 'en_alt', 'meaning', 'ja', 'category', 'source',
          'rationale', 'forbidden', 'impact', 'status', 'review', 'flag', 'objection']
CATEGORIES = ['rule', 'ability', 'class', 'race', 'condition', 'spell',
              'monster', 'item', 'time', 'other']
BOOLS = ['review', 'flag', 'objection']
# Prohibited spellings in ja and the specified forms. ヴ is the default for the v sound;
# セービング・スロー, セーブ and レベル are owner-approved exceptions (2026-10-26 decision).
V_SOUND_SPELLINGS = {'バンパイア': 'ヴァンパイア', 'ヴァンパイヤ': 'ヴァンパイア',
                     'セーヴ': 'セーブ', 'レヴェル': 'レベル'}


def split_values(value: str) -> list[str]:
    return value.split(' | ') if value else []


def read_rows(path: Path) -> list[dict[str, str]]:
    raw = path.read_bytes()
    if raw.startswith(b'\xef\xbb\xbf'):
        raise ValueError('CSV must be UTF-8 without BOM')
    if b'\r' in raw:
        raise ValueError('CSV must use LF line endings')
    reader = csv.DictReader(io.StringIO(raw.decode('utf-8'), newline=''), strict=True)
    if reader.fieldnames != FIELDS:
        raise ValueError('CSV columns must be exactly: ' + ','.join(FIELDS))
    rows = list(reader)
    if any(None in row or any(value is None for value in row.values()) for row in rows):
        raise ValueError('CSV row has missing or extra columns')
    return rows


def read_allowlist(path: Path | None) -> dict[str, list[str]]:
    """Explicit duplicate-ja exceptions: {Japanese term: [all permitted IDs]}."""
    if path is None:
        return {}
    data = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(data, dict) or any(
        not isinstance(key, str) or not key or not isinstance(ids, list)
        or len(ids) < 2 or any(not isinstance(i, str) or not i for i in ids)
        or len(ids) != len(set(ids)) for key, ids in data.items()
    ):
        raise ValueError('allowlist must map Japanese terms to lists of at least two distinct IDs')
    return data


def validate(rows: list[dict[str, str]], allowlist: dict[str, list[str]] | None = None
             ) -> tuple[list[str], list[str]]:
    errors, notes = [], []
    allowlist = allowlist or {}
    ids, japanese, english = defaultdict(list), defaultdict(list), defaultdict(list)
    for number, row in enumerate(rows, 2):
        label = row.get('id') or f'line {number}'
        if set(row) != set(FIELDS):
            errors.append(f'{label}: invalid columns')
            continue
        if any(not isinstance(v, str) for v in row.values()):
            errors.append(f'{label}: every value must be a string')
            continue
        for key in FIELDS:
            value = row[key]
            if value != value.strip() or '\n' in value or '\r' in value:
                errors.append(f'{label}: {key} must be one line without edge whitespace')
        for key in ['id', 'en', 'ja', 'source', 'rationale', 'impact']:
            if not row[key]:
                errors.append(f'{label}: missing {key}')
        if row['id'] and not re.fullmatch(r'[A-Za-z][A-Za-z0-9_.-]*', row['id']):
            errors.append(f'{label}: invalid string ID')
        if row['category'] not in CATEGORIES:
            errors.append(f'{label}: invalid category')
        if row['impact'] not in ('high', 'normal'):
            errors.append(f'{label}: invalid impact')
        if row['status'] != 'draft':
            errors.append(f'{label}: status must be draft')
        for key in BOOLS:
            if row[key] not in ('true', 'false'):
                errors.append(f'{label}: {key} must be true or false')
        if not re.fullmatch(r'(?:SRD5\.2\.1:[^\r\n]+|B/X-Basic|B/X-Expert|RoT|general)', row['source']):
            errors.append(f'{label}: invalid source')
        if re.search(r'(?:\bp(?:age)?\.?\s*\d|\d+\s*(?:頁|ページ))', row['source'], re.I):
            errors.append(f'{label}: source must not contain page numbers')
        for key in ['en_alt', 'forbidden']:
            values = split_values(row[key])
            if any(not v or v != v.strip() or '|' in v for v in values) or len(values) != len(set(values)):
                errors.append(f'{label}: {key} must use unique values separated by " | "')
        ja = row['ja']
        if re.search(r'[<>]', ja):
            errors.append(f'{label}: ja must not contain HTML')
        if re.search(r'[ｦ-ﾟ]', ja):
            errors.append(f'{label}: half-width katakana is prohibited')
        if re.search(r'[０-９Ａ-Ｚａ-ｚ]', ja):
            errors.append(f'{label}: use ASCII alphanumeric characters')
        if '(' in ja or ')' in ja:
            errors.append(f'{label}: Japanese qualifiers must use full-width parentheses')
        for wrong, right in V_SOUND_SPELLINGS.items():
            if wrong in ja:
                errors.append(f'{label}: use the specified v-sound spelling {right}, not {wrong}')
        terms = [row['en'], *split_values(row['en_alt'])]
        lowered = [term.casefold() for term in terms]
        if 'hydra' in lowered and ja != 'ヒュドラ':
            errors.append(f'{label}: Hydra must be ヒュドラ')
        if any('turn' in term and ('undead' in term or 'undead' in row['meaning'].casefold()) for term in lowered) and ja == 'ターン':
            errors.append(f'{label}: turning undead must not be ターン')
        if 'turn' in lowered and ja != 'ターン' and row['category'] == 'time':
            errors.append(f'{label}: the time unit turn must be ターン')
        if 'charge' in lowered and ja not in ['チャージ（突撃）', 'チャージ（充填）']:
            errors.append(f'{label}: charge needs its specified contextual qualifier')
        if 'light' in lowered and row['category'] == 'spell' and ja != 'ライト':
            errors.append(f'{label}: the Light spell must be ライト')
        if any('cure' in t and 'light' in t for t in lowered) and ja == 'ライト':
            errors.append(f'{label}: a cure spell must not be abbreviated ライト')
        if 'attack roll' in lowered and ja != '命中判定':
            errors.append(f'{label}: attack roll must be 命中判定')
        # Phonetic and semantic decisions require human review; only clear all-kana cases are checked.
        if (len(re.findall(r'[A-Za-z]+', row['en'])) > 1
                and re.fullmatch(r'[ァ-ヺー]+', ja) and row['review'] != 'true'):
            errors.append(f'{label}: multiword kana needs ・ or review=true')
        if row['category'] in ['ability', 'class', 'race', 'time'] and row['impact'] != 'high':
            errors.append(f'{label}: this category requires impact=high')
        ids[row['id']].append(label)
        japanese[ja].append(row)
        for term in terms:
            english[term.casefold()].append(row)
        if row['en'] in split_values(row['en_alt']):
            errors.append(f'{label}: en_alt repeats en')
        if ja in split_values(row['forbidden']):
            errors.append(f'{label}: canonical ja is also forbidden')
    for key, group in ids.items():
        if len(group) > 1:
            errors.append(f'{key}: duplicate ID')
    for ja, group in japanese.items():
        actual = {r['id'] for r in group}
        if len(group) > 1 and set(allowlist.get(ja, [])) != actual:
            errors.append(f'{ja}: duplicate ja: ' + ', '.join(sorted(actual)))
    for ja, allowed in allowlist.items():
        if {r['id'] for r in japanese.get(ja, [])} != set(allowed):
            errors.append(f'{ja}: allowlist IDs do not match the duplicate-ja group')
    for term, group in english.items():
        unique = {r['id']: r for r in group}
        if len(unique) > 1:
            meanings = [r['meaning'] for r in unique.values()]
            if not all(meanings) or len(meanings) != len(set(meanings)):
                errors.append(f'{term}: shared English form needs distinct nonempty meanings on all IDs')
    terms = sorted(t for t in japanese if t)
    for short in terms:
        for long in terms:
            if short != long and short in long:
                notes.append(f'SUBSTRING: {short} < {long}')
    return errors, notes


def add_mode(parser: argparse.ArgumentParser) -> None:
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--dry-run', action='store_true', help='preview only (default)')
    mode.add_argument('--write', action='store_true', help='explicitly write output files')


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--csv', type=Path, default=ROOT / 'docs/glossary.csv')
    parser.add_argument('--allowlist', type=Path)
    add_mode(parser)
    args = parser.parse_args()
    try:
        rows = read_rows(args.csv)
        errors, notes = validate(rows, read_allowlist(args.allowlist))
    except (OSError, ValueError, csv.Error) as exc:
        parser.exit(2, f'{exc}\n')
    for message in notes:
        print(message)
    for message in errors:
        print('ERROR: ' + message)
    print(f'Rows: {len(rows)}; errors: {len(errors)}; substring pairs: {len(notes)}')
    return 1 if errors else 0


if __name__ == '__main__':
    raise SystemExit(main())
