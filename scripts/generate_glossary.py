#!/usr/bin/env python3
"""Generate a deterministic Markdown view of glossary.csv; default is preview only."""
from __future__ import annotations

import argparse
import csv
import difflib
import json
import re
import unicodedata
from pathlib import Path

from lint_glossary import CATEGORIES, ROOT, add_mode, read_allowlist, read_rows, validate

# Exact prescribed paragraph from licenses/SRD-ATTRIBUTION.md; retained verbatim.
ATTRIBUTION = ('This work includes material from the System Reference Document 5.2.1 '
               '(“SRD 5.2.1”) by Wizards of the Coast LLC, available at '
               'https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the '
               'Creative Commons Attribution 4.0 International License, available at '
               'https://creativecommons.org/licenses/by/4.0/legalcode.')


def kana_key(value: str) -> str:
    value = unicodedata.normalize('NFKC', value)
    value = ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in value)
    # Diacritics and small kana share their parent kana's primary position.
    value = ''.join(c for c in unicodedata.normalize('NFD', value)
                    if not unicodedata.combining(c) and c not in '・（） ()')
    value = value.translate(str.maketrans('ぁぃぅぇぉゃゅょっゎ', 'あいうえおやゆよつわ'))
    vowels = dict.fromkeys('あかさたなはまやらわ', 'あ')
    vowels.update(dict.fromkeys('いきしちにひみりゐ', 'い'))
    vowels.update(dict.fromkeys('うくすつぬふむゆる', 'う'))
    vowels.update(dict.fromkeys('えけせてねへめれゑ', 'え'))
    vowels.update(dict.fromkeys('おこそとのほもよろを', 'お'))
    result = ''
    for char in value:
        result += vowels.get(result[-1:], 'ー') if char == 'ー' else char
    return result


def row_reading(row: dict[str, str], readings: dict[str, str]) -> str:
    """Keep the fixed CSV schema: optional 読み：かな。 metadata in rationale."""
    match = re.search(r'読み：[\s]*([ぁ-ゖァ-ヺー・ 　]+)。', row['rationale'])
    return readings.get(row['id'], match[1] if match else row['ja'])


def cell(value: str) -> str:
    return value.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('|', '&#124;').replace('`', '&#96;')


def render(rows: list[dict[str, str]], readings: dict[str, str] | None = None) -> str:
    readings = readings or {}
    out = ['# RoT用語集（草案）', '',
           '正本: `glossary.csv`。CSV全体の一括承認は未実施です。一部の用語には個別承認・限定的決定があります。'
           'CSVへの掲載や作業状態の `status=draft` だけでは正式承認の有無を判定できません。'
           '正式承認は、対象と範囲を確認できる `docs/decisions/` の決定記録に基づきます。', '',
           '印: 要確認 = review、識別性要検討 = flag、異議 = objection。', '',
           'カテゴリ内は仮名を正規化して五十音順に配列します。漢字の読みは rationale の `読み：かな。` または `--readings` のID別仮名を使用し、未指定の漢字語は末尾にID順で掲載します。', '']
    for category in CATEGORIES:
        group = [r for r in rows if r['category'] == category]
        if not group:
            continue
        out.extend([f'## {category}', '', '| ID | 日本語 | English / aliases | 意味の区別 | 印 |',
                    '| --- | --- | --- | --- | --- |'])
        def key(row: dict[str, str]) -> tuple:
            reading = row_reading(row, readings)
            missing = bool(re.search(r'[一-龯々]', reading))
            return (missing, row['id'] if missing else kana_key(reading), row['id'])
        for row in sorted(group, key=key):
            marks = [label for field, label in [('review', '要確認'), ('flag', '識別性要検討'), ('objection', '異議')]
                     if row[field] == 'true']
            if re.search(r'[一-龯々]', row_reading(row, readings)):
                marks.append('読み順未検証')
            english = row['en'] + (' / ' + row['en_alt'] if row['en_alt'] else '')
            out.append('| ' + ' | '.join(cell(s) for s in [row['id'], row['ja'], english,
                                                          row['meaning'], '、'.join(marks)]) + ' |')
        out.append('')
    out.extend(['## 出典と変更', '', ATTRIBUTION, '',
                'SRD 5.2.1の用語を独立して和訳し、選別・分類・再構成しました。'
                '承認の有無と範囲は決定記録で確認してください。説明文の変更は、訳語や承認状態を変更するものではありません。', ''])
    return '\n'.join(out)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--csv', type=Path, default=ROOT / 'docs/glossary.csv')
    parser.add_argument('--output', type=Path, default=ROOT / 'docs/glossary.md')
    parser.add_argument('--allowlist', type=Path)
    parser.add_argument('--readings', type=Path, help='JSON mapping IDs to kana sort readings')
    add_mode(parser)
    args = parser.parse_args()
    try:
        # The output must never overwrite the canonical CSV or another input. samefile()
        # also catches hard links; resolve() covers an output that does not exist yet.
        if any(path and (path.samefile(args.output) if path.exists() and args.output.exists()
                         else path.resolve() == args.output.resolve())
               for path in [args.csv, args.allowlist, args.readings]):
            raise ValueError('the output path must not be an input file')
        rows = read_rows(args.csv)
        errors, _ = validate(rows, read_allowlist(args.allowlist))
        if errors:
            raise ValueError('\n'.join(errors))
        readings = json.loads(args.readings.read_text(encoding='utf-8')) if args.readings else {}
        if not isinstance(readings, dict) or any(
                key not in {r['id'] for r in rows} or not isinstance(value, str)
                or not re.fullmatch(r'[ぁ-ゖァ-ヺー・ 　]+', value) for key, value in readings.items()):
            raise ValueError('readings must map existing IDs to nonempty kana strings')
        output = render(rows, readings)
        # Compare raw text so that a preview reports line-ending drift that --write would change.
        previous = args.output.read_bytes().decode('utf-8') if args.output.exists() else ''
        if args.write:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(output, encoding='utf-8', newline='\n')
            print(f'Generated {args.output}: {len(rows)} rows')
        else:
            print(''.join(difflib.unified_diff(previous.splitlines(True), output.splitlines(True),
                                               fromfile=str(args.output), tofile=str(args.output))), end='')
    except (OSError, ValueError, csv.Error) as exc:
        parser.exit(2, f'{exc}\n')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
