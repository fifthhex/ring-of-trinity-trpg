"""Synthetic fixtures only; no old glossary or reference material is used."""
from __future__ import annotations

import csv
import difflib
import io
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))
from generate_glossary import kana_key, render
from lint_glossary import FIELDS, read_rows, validate
from replace_terms import replace_text
import replace_terms


def row(identifier='T0001', en='Example', ja='サンプル', forbidden='旧表記', **kwargs):
    result = dict(zip(FIELDS, [''] * len(FIELDS)))
    result.update(id=identifier, en=en, ja=ja, forbidden=forbidden, category='rule',
                  source='RoT', rationale='Synthetic test fixture.', impact='normal',
                  status='draft', review='false', flag='false', objection='false')
    result.update(kwargs)
    return result


class ReplacementTests(unittest.TestCase):
    def test_code_blocks_inline_and_comments(self):
        text = '旧表記\n```md\n旧表記\n```\n~~~\n旧表記\n~~~\n    旧表記\n`旧表記` ``旧表記 ` old`` <!-- 旧表記 -->'
        output, changes, _ = replace_text(text, [row()])
        self.assertEqual(output, text.replace('旧表記', 'サンプル', 1))
        self.assertEqual(len(changes), 1)

    def test_html_attributes_tags_and_raw_code(self):
        text = '<span title="旧表記 > value" data-term="旧表記">旧表記</span><pre>旧表記</pre>'
        output, _, _ = replace_text(text, [row()])
        self.assertEqual(output, '<span title="旧表記 > value" data-term="旧表記">サンプル</span><pre>旧表記</pre>')

    def test_link_destinations_nested_and_reference(self):
        text = '[旧表記](https://example.test/旧表記_(x) "旧表記")\n[旧表記][旧表記]\n[旧表記]: /旧表記 "旧表記"\n<https://x/旧表記>'
        output, changes, _ = replace_text(text, [row()])
        self.assertEqual(output, text.replace('[旧表記](', '[サンプル](').replace('[旧表記][', '[サンプル]['))
        self.assertEqual(len(changes), 2)

    def test_collapsed_shortcut_and_image_reference_keys_preserved(self):
        text = '[セーヴ][] and [セーヴ] ![セーヴ][] ![セーヴ]\n\n[セーヴ]: /target\n'
        output, changes, _ = replace_text(text, [row(forbidden='セーヴ', ja='セーブ')])
        self.assertEqual(output, text)
        self.assertEqual(changes, [])

    def test_reference_normalization_and_editable_display_labels(self):
        text = ('[OLD   key][] [old key] ![Old Key][]\n'
                '[old key](https://example.test) [old key][other]\n'
                '[old key] missing\n\n[  old key  ]: /target\n[other]: /other\n')
        output, changes, _ = replace_text(text, [row(forbidden='old key | OLD   key | Old Key', ja='新表記')])
        self.assertEqual(output, text.replace('[old key](https:', '[新表記](https:')
                         .replace('[old key][other]', '[新表記][other]'))
        self.assertEqual(len(changes), 2)

    def test_undefined_shortcut_brackets_are_plain_editable_text(self):
        text = '[旧表記] [旧表記][]'
        self.assertEqual(replace_text(text, [row()])[0], '[サンプル] [サンプル][]')

    def test_longest_match_and_canonical_substrings(self):
        rows = [row(ja='新', forbidden='旧'), row('T0002', en='Long', ja='新しい名前', forbidden='旧長名')]
        output, _, _ = replace_text('旧長名 旧 新しい名前', rows)
        self.assertEqual(output, '新しい名前 新 新しい名前')

    def test_ascii_partial_word_skipped(self):
        output, changes, skipped = replace_text('old older folder old_word (old)', [row(forbidden='old')])
        self.assertEqual(output, 'サンプル older folder old_word (サンプル)')
        self.assertEqual(len(changes), 2)
        self.assertEqual(len(skipped), 3)

    def test_unknown_katakana_compound_is_ambiguous(self):
        output, changes, skipped = replace_text('ライト ライトニング', [row(forbidden='ライト', ja='明かり')])
        self.assertEqual(output, '明かり ライトニング')
        self.assertEqual(len(changes), 1)
        self.assertEqual(skipped[0]['reason'], 'possible partial katakana compound')

    def test_polysemy_is_never_guessed(self):
        rows = [row(en='charge', ja='チャージ（突撃）', meaning='rush'),
                row('T0002', en='charge', ja='チャージ（充填）', meaning='stored use', forbidden='旧充填')]
        output, changes, skipped = replace_text('旧表記 旧充填', rows)
        self.assertEqual(output, '旧表記 旧充填')
        self.assertEqual(changes, [])
        self.assertEqual(len(skipped), 2)

    def test_same_variant_different_concepts(self):
        output, changes, skipped = replace_text('旧表記', [row(), row('T0002', en='Other', ja='別名')])
        self.assertEqual(output, '旧表記')
        self.assertEqual(changes, [])
        self.assertIn('multiple', skipped[0]['reason'])

    def test_allowlist_and_review_are_reported(self):
        rows = [row(), row('T0002', en='Other', forbidden='旧別名'),
                row('T0003', en='Review', ja='別名', forbidden='要検討', review='true')]
        output, changes, skipped = replace_text('旧表記 旧別名 要検討', rows,
                                                 {'サンプル': ['T0001', 'T0002']})
        self.assertEqual(output, '旧表記 旧別名 要検討')
        self.assertFalse(changes)
        self.assertEqual(len(skipped), 3)

    def test_single_pass_does_not_replace_generated_text(self):
        rows = [row(ja='生成語', forbidden='最初'),
                row('T0002', en='Other', ja='最終語', forbidden='生成語')]
        output, _, skipped = replace_text('最初 生成語', rows)
        self.assertEqual(output, '生成語 生成語')
        self.assertEqual(len(skipped), 1)
        self.assertEqual(replace_text(output, rows)[0], output)

    def test_spell_markup_and_idempotence(self):
        rows = [row(category='spell')]
        output, _, _ = replace_text('旧表記 <span class="spell-name">旧表記</span>', rows)
        self.assertEqual(output, '<span class="spell-name">サンプル</span> <span class="spell-name">サンプル</span>')
        self.assertEqual(replace_text(output, rows)[0], output)

    def test_unclosed_fence_preserved(self):
        text = '旧表記\n```\n旧表記'
        self.assertEqual(replace_text(text, [row()])[0], 'サンプル\n```\n旧表記')

    def test_flag_and_objection_are_reported(self):
        rows = [row(flag='true'), row('T0002', en='Other', ja='別名', forbidden='旧別名', objection='true')]
        output, changes, skipped = replace_text('旧表記 旧別名', rows)
        self.assertEqual(output, '旧表記 旧別名')
        self.assertFalse(changes)
        self.assertEqual(len(skipped), 2)

    def test_saving_throw_markup_and_numbers_preserved(self):
        text = '<span class="saving-throw">【毒】</span>セーヴを行う（1d6、3ターン）。'
        output, _, _ = replace_text(text, [row(forbidden='セーヴ', ja='セーブ')])
        self.assertEqual(output, text.replace('セーヴ', 'セーブ'))


class SchemaAndGenerationTests(unittest.TestCase):
    def test_schema_and_duplicate_english_meaning(self):
        self.assertEqual(validate([row()])[0], [])
        rows = [row(), row('T0002', ja='別名')]
        self.assertTrue(any('meaning' in e for e in validate(rows)[0]))
        rows[0]['meaning'], rows[1]['meaning'] = 'first', 'second'
        self.assertEqual(validate(rows)[0], [])

    def test_duplicate_ja_allowlist_must_match_exactly(self):
        rows = [row(), row('T0002', en='Second', forbidden='旧別名')]
        self.assertTrue(validate(rows)[0])
        self.assertEqual(validate(rows, {'サンプル': ['T0001', 'T0002']})[0], [])
        self.assertTrue(validate(rows, {'サンプル': ['T0001', 'T9999']})[0])

    def test_machine_rules(self):
        for changes in [dict(en='Hydra', ja='ヒドラ'), dict(en='Attack Roll', ja='攻撃判定'),
                        dict(ja='<b>サンプル</b>'), dict(status='approved'),
                        dict(source='SRD5.2.1:Rules p. 9'), dict(review='yes'),
                        dict(en_alt='One|Two'), dict(rationale='')]:
            with self.subTest(changes=changes):
                self.assertTrue(validate([row(**changes)])[0])

    def test_v_sound_spellings_and_exceptions(self):
        for ja in ['セービング・スロー', 'セーブ', '【毒】セーブ', '死亡セービング・スロー', 'レベル',
                   'ヴァンパイア', 'ヴィジョン', 'ブレス']:
            with self.subTest(ja=ja):
                self.assertEqual(validate([row(ja=ja)])[0], [])
        for ja in ['セーヴィング・スロー', 'セーヴ', '【毒】セーヴ', 'セーヴ参照', 'レヴェル',
                   'バンパイア', 'ヴァンパイヤ']:
            with self.subTest(ja=ja):
                self.assertTrue(any('v-sound' in e for e in validate([row(ja=ja)])[0]))
        # Old spellings recorded as forbidden variants are not canonical and remain valid data.
        self.assertEqual(validate([row(ja='セービング・スロー',
                                       forbidden='セーヴィング・スロー | セーヴィングスロー')])[0], [])

    def test_substrings_are_listed(self):
        _, notes = validate([row(ja='サンプル'), row('T0002', en='Other', ja='サンプル・ロング')])
        self.assertEqual(notes, ['SUBSTRING: サンプル < サンプル・ロング'])

    def test_generation_stable_and_readings(self):
        rows = [row('T0002', en='Second', ja='命中判定', review='true'),
                row('T0001', ja='アーマー', flag='true')]
        output = render(rows, {'T0002': 'メイチュウハンテイ'})
        self.assertEqual(output, render(list(reversed(rows)), {'T0002': 'メイチュウハンテイ'}))
        self.assertLess(output.index('| T0001'), output.index('| T0002'))
        self.assertIn('要確認', output)
        self.assertIn('識別性要検討', output)
        self.assertNotIn('読み順未検証', output)
        self.assertIn('読み順未検証', render(rows))

    def test_rationale_readings_and_long_vowels(self):
        rows = [row('T0001', ja='命中判定', rationale='読み：めいちゅうはんてい。理由。'),
                row('T0002', en='Other', ja='アイテム')]
        output = render(rows)
        self.assertNotIn('読み順未検証', output)
        self.assertLess(output.index('| T0002'), output.index('| T0001'))
        self.assertEqual(kana_key('アーマー'), 'ああまあ')
        self.assertEqual(kana_key('ヴァ'), 'うあ')

    def test_cli_dry_run_write_and_saved_diff(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, manuscript, generated = root / 'g.csv', root / 'm.md', root / 'g.md'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row())
            manuscript.write_text('旧表記\n', encoding='utf-8', newline='\n')
            self.assertEqual(len(read_rows(csv_path)), 1)
            def run(script, *args):
                return subprocess.run([sys.executable, str(SCRIPTS / script), '--csv', str(csv_path), *map(str, args)],
                                      capture_output=True, encoding='utf-8', env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(run('replace_terms.py', manuscript).returncode, 0)
            self.assertEqual(manuscript.read_text(encoding='utf-8'), '旧表記\n')
            self.assertFalse(Path(str(manuscript) + '.terms.diff').exists())
            original_csv, original_text = csv_path.read_bytes(), manuscript.read_bytes()
            for _ in range(2):
                result = run('replace_terms.py', manuscript, '--write')
                self.assertEqual(result.returncode, 2)
                self.assertIn('--write is temporarily disabled', result.stderr)
                self.assertEqual(result.stdout, '')
                self.assertEqual(manuscript.read_bytes(), original_text)
                self.assertEqual(csv_path.read_bytes(), original_csv)
                self.assertFalse(Path(str(manuscript) + '.terms.diff').exists())
                self.assertFalse(Path(str(manuscript) + '.terms.json').exists())
            self.assertEqual(run('generate_glossary.py', '--output', generated).returncode, 0)
            self.assertFalse(generated.exists())
            self.assertEqual(run('generate_glossary.py', '--output', generated, '--write').returncode, 0)
            first = generated.read_bytes()
            self.assertEqual(run('generate_glossary.py', '--output', generated, '--write').returncode, 0)
            self.assertEqual(generated.read_bytes(), first)

    def test_cli_dry_run_preserves_reference_links(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, manuscript = root / 'g.csv', root / 'm.md'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row(forbidden='セーヴ', ja='セーブ'))
            text = '[セーヴ][] and [セーヴ]\n\n[セーヴ]: /target\n\nセーヴ\n'
            manuscript.write_text(text, encoding='utf-8', newline='\n')
            result = subprocess.run([sys.executable, str(SCRIPTS / 'replace_terms.py'),
                                     '--csv', str(csv_path), str(manuscript)],
                                    capture_output=True, encoding='utf-8',
                                    env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(manuscript.read_bytes(), text.encode('utf-8'))
            report_line, diff = result.stdout.split('\n', 1)
            report = json.loads(report_line)
            self.assertEqual(len(report['changes']), 1)
            self.assertEqual(report['changes'][0]['line'], 5)
            expected = text.rsplit('セーヴ', 1)[0] + 'セーブ\n'
            self.assertEqual(diff, ''.join(difflib.unified_diff(
                text.splitlines(True), expected.splitlines(True),
                fromfile=str(manuscript), tofile=str(manuscript))))
            self.assertFalse(Path(str(manuscript) + '.terms.json').exists())
            self.assertFalse(Path(str(manuscript) + '.terms.diff').exists())

    def test_cli_replace_checks_every_file_before_writing(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, first, second, skipped = root / 'g.csv', root / 'a.md', root / 'b.md', root / 's.md'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row())
                writer.writerow(row('T0002', en='Other', ja='別名', forbidden='旧別名', review='true'))
            first.write_text('旧表記\n', encoding='utf-8', newline='\n')
            second.write_bytes(b'\xff\xfe')
            skipped.write_text('旧別名\n', encoding='utf-8', newline='\n')
            def run(*args):
                return subprocess.run([sys.executable, str(SCRIPTS / 'replace_terms.py'), '--csv', str(csv_path),
                                       *map(str, args)], capture_output=True, encoding='utf-8',
                                      env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(run('--write', first, second).returncode, 2)
            self.assertEqual(first.read_text(encoding='utf-8'), '旧表記\n')
            self.assertEqual(run('--write', csv_path).returncode, 2)
            # Preserve the input-validation checks in dry-run, beyond the write gate.
            self.assertEqual(run(first, second).returncode, 2)
            self.assertEqual(first.read_bytes(), '旧表記\n'.encode('utf-8'))
            self.assertEqual(run(csv_path).returncode, 2)
            self.assertEqual(run(skipped).returncode, 0)
            self.assertEqual(sorted(p.name for p in root.iterdir()), ['a.md', 'b.md', 'g.csv', 's.md'])

    def test_cli_write_rejected_before_input_reads_or_replacement(self):
        with patch.object(sys, 'argv', ['replace_terms.py', '--write', 'missing.md']), \
                patch.object(replace_terms, 'read_rows') as read_csv, \
                patch.object(replace_terms, 'read_allowlist') as read_allowlist, \
                patch.object(replace_terms, 'replace_text') as replace, \
                patch.object(Path, 'read_bytes') as read_bytes, \
                patch.object(sys, 'stderr', new_callable=io.StringIO) as stderr:
            with self.assertRaises(SystemExit) as stopped:
                replace_terms.main()
            self.assertEqual(stopped.exception.code, 2)
            self.assertEqual(stderr.getvalue(),
                             "--write is temporarily disabled by the project owner's decision; "
                             "use dry-run for inspection.\n")
            for operation in [read_csv, read_allowlist, replace, read_bytes]:
                operation.assert_not_called()

    def test_cli_write_preserves_existing_sidecars_and_multiple_files(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, allowlist = root / 'g.csv', root / 'allowlist.json'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row())
                writer.writerow(row('T0002', en='Other', ja='別名', forbidden='要確認', review='true'))
            allowlist.write_bytes(b'{}\n')
            manuscripts = [root / 'a.md', root / 'b.md']
            for manuscript in manuscripts:
                manuscript.write_bytes('旧表記 要確認\n'.encode('utf-8'))
                Path(str(manuscript) + '.terms.json').write_bytes(b'{"previous": true}\r\n')
                Path(str(manuscript) + '.terms.diff').write_bytes(b'previous diff\r\n')
            before = {p.name: p.read_bytes() for p in root.iterdir()}
            for files in [manuscripts[:1], manuscripts]:
                with self.subTest(files=len(files)):
                    result = subprocess.run(
                        [sys.executable, str(SCRIPTS / 'replace_terms.py'), '--csv', str(csv_path),
                         '--allowlist', str(allowlist), '--write', *map(str, files)],
                        capture_output=True, encoding='utf-8',
                        env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
                    self.assertEqual(result.returncode, 2)
                    self.assertIn('--write is temporarily disabled', result.stderr)
                    self.assertEqual(result.stdout, '')
                    self.assertEqual({p.name: p.read_bytes() for p in root.iterdir()}, before)
            # Both default and explicit dry-run retain the report and unified diff format.
            for mode in [[], ['--dry-run']]:
                result = subprocess.run(
                    [sys.executable, str(SCRIPTS / 'replace_terms.py'), '--csv', str(csv_path),
                     '--allowlist', str(allowlist), *mode, str(manuscripts[0])],
                    capture_output=True, encoding='utf-8',
                    env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
                self.assertEqual(result.returncode, 0, result.stderr)
                report_line, diff = result.stdout.split('\n', 1)
                report = json.loads(report_line)
                self.assertEqual(report['changes'][0]['replacement'], 'サンプル')
                self.assertEqual(report['skipped'][0]['reason'],
                                 'review, flag, or objection requires review')
                expected = ''.join(difflib.unified_diff(
                    ['旧表記 要確認\n'], ['サンプル 要確認\n'],
                    fromfile=str(manuscripts[0]), tofile=str(manuscripts[0])))
                self.assertEqual(diff, expected)
                self.assertEqual({p.name: p.read_bytes() for p in root.iterdir()}, before)

    def test_cli_write_missing_inputs_does_not_create_directory(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            missing = root / 'missing'
            result = subprocess.run(
                [sys.executable, str(SCRIPTS / 'replace_terms.py'), '--write',
                 '--csv', str(missing / 'g.csv'), '--allowlist', str(missing / 'allowlist.json'),
                 str(missing / 'm.md')], capture_output=True, encoding='utf-8',
                env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(result.returncode, 2)
            self.assertIn('--write is temporarily disabled', result.stderr)
            self.assertEqual(result.stdout, '')
            self.assertEqual(list(root.iterdir()), [])

    def test_cli_generate_protects_inputs_and_reports_line_endings(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, allowlist, generated = root / 'g.csv', root / 'a.json', root / 'g.md'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row())
            allowlist.write_text('{}\n', encoding='utf-8', newline='\n')
            inputs = {path: path.read_bytes() for path in [csv_path, allowlist]}
            def run(script, *args):
                return subprocess.run([sys.executable, str(SCRIPTS / script), '--csv', str(csv_path), *map(str, args)],
                                      capture_output=True, encoding='utf-8', env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(run('lint_glossary.py', '--allowlist', allowlist).returncode, 0)
            for target in [csv_path, allowlist]:
                with self.subTest(target=target.name):
                    self.assertEqual(run('generate_glossary.py', '--allowlist', allowlist,
                                         '--output', target, '--write').returncode, 2)
            self.assertEqual({path: path.read_bytes() for path in inputs}, inputs)
            self.assertEqual(run('generate_glossary.py', '--output', generated, '--write').returncode, 0)
            self.assertEqual(run('generate_glossary.py', '--output', generated).stdout, '')
            generated.write_bytes(generated.read_bytes().replace(b'\n', b'\r\n'))
            self.assertTrue(run('generate_glossary.py', '--output', generated).stdout)

    def test_cli_generate_rejects_hard_link_to_input(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            root = Path(directory)
            csv_path, link, generated = root / 'g.csv', root / 'link.md', root / 'g.md'
            with csv_path.open('w', encoding='utf-8', newline='') as stream:
                writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator='\n')
                writer.writeheader()
                writer.writerow(row())
            original = csv_path.read_bytes()
            try:
                __import__('os').link(csv_path, link)
            except (OSError, NotImplementedError) as exc:
                self.skipTest(f'hard links are unavailable here: {exc}')
            self.assertTrue(link.samefile(csv_path))
            def run(*args):
                return subprocess.run([sys.executable, str(SCRIPTS / 'generate_glossary.py'), '--csv', str(csv_path),
                                       *map(str, args)], capture_output=True, encoding='utf-8',
                                      env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
            self.assertEqual(run('--output', link, '--write').returncode, 2)
            self.assertEqual(csv_path.read_bytes(), original)
            self.assertEqual(link.read_bytes(), original)
            self.assertEqual(run('--output', generated, '--write').returncode, 0)
            self.assertTrue(generated.read_text(encoding='utf-8').startswith('# RoT用語集'))

    def test_reject_bom_and_crlf(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parent) as directory:
            path = Path(directory) / 'g.csv'
            for prefix, ending in [(b'\xef\xbb\xbf', b'\n'), (b'', b'\r\n')]:
                path.write_bytes(prefix + ','.join(FIELDS).encode() + ending)
                with self.assertRaises(ValueError):
                    read_rows(path)


if __name__ == '__main__':
    unittest.main()
