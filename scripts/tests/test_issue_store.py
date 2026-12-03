"""Synthetic tests only: never open the production issue workspace or manuscripts."""
import csv
import importlib.util
import json
import os
import shutil
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

MODULE = Path(__file__).resolve().parents[1] / 'issue_store.py'
spec = importlib.util.spec_from_file_location('issue_store', MODULE)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


class IssueStoreTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix='rot-issue-test-')
        self.root = Path(self.temp.name).resolve()
        assert self.root.parent == Path(tempfile.gettempdir()).resolve()
        for directory in ('issues', 'runs'):
            (self.root / directory).mkdir()
        (self.root / 'registry.csv').write_text(','.join(mod.COLUMNS) + '\n', encoding='utf-8')
        self.stores = []
        self.finding_number = 0

    def tearDown(self):
        for store in self.stores:
            if store.locked:
                try:
                    store.release()
                except mod.IntegrityError:
                    pass
        self.temp.cleanup()  # Resolved target checked within the system temporary directory above.

    def store(self, agent='Codex', operation='review', issues=()):
        store = mod.Store(self.root, agent, operation=operation, issues=issues).acquire()
        self.stores.append(store)
        return store

    def values(self):
        self.finding_number += 1
        return {'Title': 'Synthetic fixture', 'Type': 'bug', 'Priority': 'normal',
                'Category': 'other', 'Issue': 'Synthetic condition', 'Evidence': 'Synthetic fixture',
                'Location': 'Synthetic location ' + str(self.finding_number)}

    def test_normal_and_multiple_creation(self):
        s = self.store()
        s.start(['fixture.md'], ['prose'])
        self.assertEqual(s.create(self.values()), 'ISS-000001')
        self.assertEqual(s.create(self.values()), 'ISS-000002')
        s.finish(coverage=[dict(file='fixture.md', viewpoint='prose', status='一部')])
        self.assertEqual(s.check(), [])
        self.assertEqual(len(s.rows()), 2)
        self.assertEqual(mod.read_record(self.root / 'state.md')['coverage']['fixture.md | prose'], '一部')

    def test_zero_run_and_rebuild(self):
        s = self.store('Claude Code')
        s.start(['fixture.md'], ['prose'])
        s.finish()
        before = (self.root / 'state.md').read_bytes()
        (self.root / 'state.md').unlink()
        s.rebuild_state()
        self.assertEqual(before, (self.root / 'state.md').read_bytes())
        state = mod.read_record(self.root / 'state.md')
        self.assertEqual((state['review_runs'], state['zero_issue_runs']), (1, 1))

    def make_append_target(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish(audited_files=[])
        s.release()
        path = self.root / 'issues' / (identifier + '.md')
        return identifier, path

    def test_owner_append_preserves_history_status_and_comment(self):
        identifier, path = self.make_append_target()
        path.write_bytes(path.read_bytes().replace(b'\n', b'\r\n'))
        before = path.read_bytes()
        history = {p: p.read_bytes() for p in (self.root / 'runs').glob('*.events/*.md')}
        s = self.store(operation='fix', issues=[identifier])
        s.start()
        s.append(identifier, 'Evidence', 'Attack rules remain separate.', owner_authorized=True)
        s.finish(audited_files=[])
        fields = mod.parse(path.read_text(encoding='utf-8'))[1]
        self.assertEqual(fields['Evidence'], 'Synthetic fixture\n\nAttack rules remain separate.')
        self.assertEqual(fields['Status'], 'Open')
        self.assertEqual(mod.user_bytes(before), mod.user_bytes(path.read_bytes()))
        self.assertNotIn(b'\n', path.read_bytes().replace(b'\r\n', b''))
        self.assertTrue(all(p.read_bytes() == data for p, data in history.items()))
        self.assertEqual(s.check(), [])

    def test_append_requires_authorization_and_rejects_field_injection(self):
        identifier, path = self.make_append_target()
        s = self.store(operation='fix', issues=[identifier])
        s.start()
        before = path.read_bytes()
        for field, addition, authorized in [('Evidence', 'Note', False),
                                             ('Status', 'Resolved', True),
                                             ('User comment', 'Note', True),
                                             ('Evidence', 'Note\nStatus:\nResolved', True)]:
            with self.assertRaises(mod.IntegrityError):
                s.append(identifier, field, addition, owner_authorized=authorized)
        with self.assertRaises(mod.IntegrityError):
            s.append('ISS-000002', 'Evidence', 'Note', owner_authorized=True)
        self.assertEqual(path.read_bytes(), before)
        s.finish(audited_files=[])
        s.release()
        review = self.store()
        review.start()
        with self.assertRaises(mod.IntegrityError):
            review.append(identifier, 'Evidence', 'Note', owner_authorized=True)
        review.finish(audited_files=[])

    def test_append_recovery_on_either_side_of_publication(self):
        for published in (False, True):
            with self.subTest(published=published):
                identifier, path = self.make_append_target()
                s = self.store(operation='fix', issues=[identifier])
                s.start()
                original = path.read_bytes()
                with self.assertRaises(OSError):
                    if published:
                        with patch.object(s, 'save_rows', side_effect=OSError('Synthetic interruption')):
                            s.append(identifier, 'Evidence', 'Recovery note', owner_authorized=True)
                    else:
                        original_atomic = mod.atomic
                        with patch.object(mod, 'atomic', wraps=mod.atomic) as write:
                            def interrupt_issue(target, data, **kwargs):
                                if Path(target) == path:
                                    raise OSError('Synthetic interruption')
                                return original_atomic(target, data, **kwargs)
                            write.side_effect = interrupt_issue
                            s.append(identifier, 'Evidence', 'Recovery note', owner_authorized=True)
                s.recover()
                self.assertEqual(s.check(), [])
                if published:
                    self.assertIn('Recovery note', mod.parse(path.read_text(encoding='utf-8'))[1]['Evidence'])
                else:
                    self.assertEqual(path.read_bytes(), original)
                s.release()

    def test_duplicate_id_and_mismatched_filename(self):
        s = self.store()
        s.start()
        s.create(self.values())
        text = (self.root / 'issues/ISS-000001.md').read_text(encoding='utf-8')
        (self.root / 'ISS-000001.md').write_text(text, encoding='utf-8')
        with self.assertRaises(mod.IntegrityError):
            s.create(self.values())

    def test_maximum_id_uses_legacy_path_and_registry(self):
        s = self.store()
        s.start()
        s.create(self.values())
        path = self.root / 'issues/ISS-000001.md'
        text = path.read_text(encoding='utf-8').replace('ISS-000001', 'ISS-000099')
        (self.root / 'ISS-000099.md').write_text(text, encoding='utf-8')
        rows = s.rows()
        rows.append(s.row('ISS-000099', mod.parse(text)[1]))
        s.save_rows(rows)
        mod.record(self.root / 'runs' / (s.run_id + '.events') / 'ISS-000099.md',
                   dict(kind='issue', id='ISS-000099', run_id=s.run_id, text=text))
        self.assertEqual(s.create(self.values()), 'ISS-000100')

    def test_registry_history_cannot_be_removed(self):
        s = self.store()
        s.start()
        s.create(self.values())
        with self.assertRaises(mod.IntegrityError):
            s.save_rows([])
        before = (self.root / 'issues/ISS-000001.md').read_bytes()
        (self.root / 'issues/ISS-000001.md').unlink()
        self.assertTrue(s.check())
        with self.assertRaisesRegex(mod.IntegrityError, 'Previously published'):
            s.recover()
        self.assertEqual(len(s.rows()), 1)
        # A human restores the verified fixture backup; the initial issuance text
        # must not silently replace comments added since publication.
        (self.root / 'issues/ISS-000001.md').write_bytes(before)
        s.recover()
        self.assertEqual((self.root / 'issues/ISS-000001.md').exists(), True)
        # Interrupted run cannot continue; next run allocates a new ID.
        s.release()
        next_run = self.store()
        next_run.start()
        self.assertEqual(next_run.create(self.values()), 'ISS-000002')

    def test_cross_agent_lock_and_nonowner_release(self):
        s = self.store()
        other = mod.Store(self.root, 'Claude Code')
        with self.assertRaises(mod.IntegrityError):
            other.acquire()
        with self.assertRaises(mod.IntegrityError):
            other.release()
        self.assertTrue((self.root / '.lock').exists())
        metadata = mod.read_record(self.root / '.lock/info.md')
        self.assertEqual(metadata['pid'], os.getpid())
        self.assertEqual(metadata['run_id'], s.run_id)
        self.assertTrue(metadata['owner'])

    def test_corrupt_and_stale_locks_remain(self):
        lock = self.root / '.lock'
        lock.mkdir()
        with self.assertRaises(mod.IntegrityError):
            mod.Store(self.root, 'Codex').acquire()
        self.assertTrue(lock.exists())
        mod.record(lock / 'info.md', dict(started_at='2000-01-01T00:00:00+00:00',
                   expected_end_at='2000-01-01T00:15:00+00:00', agent='Codex', model='NOT_VERIFIED',
                   operation='review', run_id='fixture', issues=[], owner='fixture', pid=1))
        with self.assertRaisesRegex(mod.IntegrityError, 'stale'):
            mod.Store(self.root, 'Claude Code').acquire()
        self.assertTrue(lock.exists())

    def test_interruption_between_journal_registry_and_publication(self):
        s = self.store()
        s.start()
        original = mod.atomic
        def fail_issue(path, data, **kwargs):
            if Path(path).parent == self.root / 'issues':
                raise OSError('Simulated publication failure')
            return original(path, data, **kwargs)
        with patch.object(mod, 'atomic', fail_issue):
            with self.assertRaises(OSError):
                s.create(self.values())
        self.assertEqual(len(s.rows()), 1)
        self.assertTrue(s.check())
        s.recover()
        self.assertEqual(s.check(), [])
        self.assertEqual(mod.read_record(self.root / 'runs' / (s.run_id + '.md'))['result'], 'interrupted')

    def test_interruption_before_registry_commit(self):
        s = self.store()
        s.start()
        with patch.object(s, 'save_rows', side_effect=OSError('Synthetic registry failure')):
            with self.assertRaises(OSError):
                s.create(self.values())
        self.assertEqual(len(s.rows()), 0)
        self.assertTrue(s.check())
        s.recover()
        self.assertEqual(len(s.rows()), 1)
        self.assertEqual(s.check(), [])

    def test_actual_process_crash_preserves_saved_issue(self):
        code = '''import importlib.util,os,sys
from pathlib import Path
spec=importlib.util.spec_from_file_location('store',sys.argv[1])
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
s=m.Store(Path(sys.argv[2]),'Claude Code').acquire();s.start()
s.create({'Category':'other','Title':'Synthetic crash'})
os._exit(37)
'''
        result = subprocess.run([sys.executable, '-B', '-c', code, str(MODULE), str(self.root)], capture_output=True)
        self.assertEqual(result.returncode, 37, result.stderr)
        before = (self.root / 'issues/ISS-000001.md').read_bytes()
        with self.assertRaises(mod.IntegrityError):
            mod.Store(self.root, 'Codex').acquire()
        # Fixture simulates explicit human removal after confirming the child exited.
        (self.root / '.lock/info.md').unlink()
        (self.root / '.lock').rmdir()
        s = self.store()
        self.assertTrue(s.check())
        s.recover()
        self.assertEqual(before, (self.root / 'issues/ISS-000001.md').read_bytes())
        s.start()
        self.assertEqual(s.create(self.values()), 'ISS-000002')

    def make_accepted(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish()
        s.release()
        path = self.root / 'issues' / (identifier + '.md')
        data = path.read_bytes().replace(b'Status:\nOpen', b'Status:\nAccepted')
        data = data.replace('<!-- 人間専用。エージェントは変更・削除・要約しない。 -->'.encode(),
                            '  Human fixture\n\n<!-- preserve whitespace -->  '.encode())
        path.write_bytes(data)  # Owner action simulated only in isolated fixtures.
        s = self.store(operation='fix', issues=[identifier])
        s.start()
        return s, identifier, path

    def test_accepted_resolution_preserves_user_comment(self):
        s, identifier, path = self.make_accepted()
        before = mod.user_bytes(path.read_bytes())
        s.resolve(identifier, 'Synthetic verification passed', verified=True)
        self.assertEqual(mod.parse(path.read_text(encoding='utf-8'))[1]['Status'], 'Resolved')
        self.assertEqual(before, mod.user_bytes(path.read_bytes()))
        s.finish()
        self.assertEqual(s.check(), [])

    def test_resolution_requires_verification_and_target(self):
        s, identifier, path = self.make_accepted()
        before = path.read_bytes()
        with self.assertRaises(mod.IntegrityError):
            s.resolve(identifier, 'No verification')
        with self.assertRaises(mod.IntegrityError):
            s.resolve('ISS-000002', 'Wrong target', verified=True)
        self.assertEqual(before, path.read_bytes())

    def test_all_nonaccepted_statuses_rejected(self):
        s, identifier, path = self.make_accepted()
        original = path.read_text(encoding='utf-8')
        for status in mod.STATUSES - {'Accepted'}:
            with self.subTest(status=status):
                path.write_text(original.replace('Status:\nAccepted', 'Status:\n' + status), encoding='utf-8')
                before = path.read_bytes()
                with self.assertRaises(mod.IntegrityError):
                    s.resolve(identifier, 'Synthetic verification', verified=True)
                self.assertEqual(before, path.read_bytes())

    def test_review_cannot_resolve_or_replace_existing_issue(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        path = self.root / 'issues' / (identifier + '.md')
        before = path.read_bytes()
        with self.assertRaises(mod.IntegrityError):
            s.resolve(identifier, 'Forbidden', verified=True)
        with self.assertRaises(FileExistsError):
            mod.atomic(path, 'Forbidden overwrite')
        self.assertEqual(before, path.read_bytes())

    def test_status_parser_does_not_trust_open_in_body(self):
        s, identifier, path = self.make_accepted()
        text = path.read_text(encoding='utf-8').replace('Synthetic condition', 'Open')
        self.assertIn('\nOpen\n', text)
        self.assertEqual(mod.parse(text)[1]['Status'], 'Accepted')

    def test_semantic_duplicate_reference_does_not_create_issue(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        before = (self.root / 'issues' / (identifier + '.md')).read_bytes()
        s.note_existing(identifier)  # Agent has independently confirmed the same cause/location.
        s.finish()
        self.assertEqual(s.run['existing_ids'], [identifier])
        self.assertEqual(len(s.rows()), 1)
        self.assertEqual(before, (self.root / 'issues' / (identifier + '.md')).read_bytes())

    def test_multiple_issue_partial_failure_keeps_first_and_consumes_second(self):
        s = self.store()
        s.start()
        s.create(self.values())
        first = (self.root / 'issues/ISS-000001.md').read_bytes()
        with patch.object(s, 'save_rows', side_effect=OSError('Second Issue interrupted')):
            with self.assertRaises(OSError):
                s.create(self.values())
        s.recover()
        self.assertEqual(first, (self.root / 'issues/ISS-000001.md').read_bytes())
        self.assertEqual(len(s.rows()), 2)
        s.release()
        next_run = self.store()
        next_run.start()
        self.assertEqual(next_run.create(self.values()), 'ISS-000003')

    def test_human_status_sync_preserves_comment_and_other_fields(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish()
        path = self.root / 'issues' / (identifier + '.md')
        path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', b'Status:\nAccepted'))
        before = path.read_bytes()
        self.assertTrue(s.check())
        s.recover()  # Separately authorized maintenance, simulated by fixture.
        self.assertEqual(before, path.read_bytes())
        self.assertEqual(s.rows()[0]['status'], 'Accepted')
        self.assertEqual(s.check(), [])

    def test_crlf_and_literal_resolution_preserve_user_comment(self):
        s, identifier, path = self.make_accepted()
        path.write_bytes(path.read_bytes().replace(b'\n', b'\r\n'))
        before = mod.user_bytes(path.read_bytes())
        s.resolve(identifier, r'Synthetic path C:\fixture\rules; verification passed', verified=True)
        self.assertEqual(before, mod.user_bytes(path.read_bytes()))
        self.assertEqual(mod.parse(path.read_text(encoding='utf-8'))[1]['Status'], 'Resolved')

    def test_grep_candidates_compared_with_status_parser(self):
        grep = shutil.which('grep')
        if not grep:
            candidate = Path(os.environ.get('ProgramFiles', 'C:/Program Files')) / 'Git/usr/bin/grep.exe'
            grep = str(candidate) if candidate.is_file() else None
        if not grep:
            self.skipTest('grep unavailable; parser check is a separate test')
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        path = self.root / 'issues' / (identifier + '.md')
        result = subprocess.run([grep, '-rl', '^Open$', str(self.root / 'issues')], capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn(identifier.encode(), result.stdout)
        self.assertEqual(mod.parse(path.read_text(encoding='utf-8'))[1]['Status'], 'Open')
        text = path.read_text(encoding='utf-8').replace('Status:\nOpen', 'Status:\nAccepted')
        text = text.replace('Synthetic condition', 'Open')
        path.write_text(text, encoding='utf-8', newline='\n')
        result = subprocess.run([grep, '-rl', '^Open$', str(self.root / 'issues')], capture_output=True)
        self.assertEqual(result.returncode, 0)
        self.assertEqual(mod.parse(text)[1]['Status'], 'Accepted')

    def test_resolution_publication_recovers_index_after_failure(self):
        s, identifier, path = self.make_accepted()
        before_comment = mod.user_bytes(path.read_bytes())
        with patch.object(s, 'save_rows', side_effect=OSError('Index update interrupted')):
            with self.assertRaises(OSError):
                s.resolve(identifier, 'Synthetic verification passed', verified=True)
        self.assertEqual(mod.parse(path.read_text(encoding='utf-8'))[1]['Status'], 'Resolved')
        self.assertTrue(s.check())
        s.recover()
        self.assertEqual(s.check(), [])
        self.assertEqual(before_comment, mod.user_bytes(path.read_bytes()))

    def test_blank_lines_and_label_whitespace(self):
        s, identifier, path = self.make_accepted()
        path.write_bytes(path.read_bytes().replace(b'Status:\nAccepted', b'Status: \t\n\n \nAccepted'))
        comment = mod.user_bytes(path.read_bytes())
        s.resolve(identifier, 'Synthetic verification passed', verified=True)
        self.assertEqual(mod.parse(path.read_text(encoding='utf-8'))[1]['Status'], 'Resolved')
        self.assertEqual(comment, mod.user_bytes(path.read_bytes()))

    def test_failed_review_not_zero_success_or_reviewed_coverage(self):
        s = self.store()
        s.start(['fixture.md'], ['prose'])
        s.finish(result='failed', errors=['Synthetic failure'], incomplete=['fixture.md'],
                 coverage=[dict(file='fixture.md', viewpoint='prose', status='レビュー済み')])
        state = mod.read_record(self.root / 'state.md')
        self.assertEqual((state['review_runs'], state['zero_issue_runs']), (1, 0))
        self.assertEqual(state['coverage'], {})

    def test_corrupt_json_lock_stops_without_removal(self):
        (self.root / '.lock').mkdir()
        (self.root / '.lock/info.md').write_text('Corrupt fixture', encoding='utf-8')
        with self.assertRaises(mod.IntegrityError):
            mod.Store(self.root, 'Codex').acquire()
        self.assertTrue((self.root / '.lock/info.md').exists())

    def test_owner_statuses_sync_on_normal_start_without_touching_issue(self):
        s = self.store()
        s.start()
        ids = [s.create(self.values()), s.create(self.values())]
        s.finish()
        s.release()
        snapshots = {}
        for identifier, status in zip(ids, ('Accepted', 'Rejected')):
            path = self.root / 'issues' / (identifier + '.md')
            path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', ('Status:\n' + status).encode()))
            snapshots[identifier] = path.read_bytes()
        s = self.store(operation='fix', issues=[ids[0]])
        s.start()
        self.assertEqual(s.run['synced_status_ids'], ids)
        self.assertEqual([r['status'] for r in s.rows()], ['Accepted', 'Rejected'])
        for identifier in ids:
            self.assertEqual(snapshots[identifier], (self.root / 'issues' / (identifier + '.md')).read_bytes())
        s.resolve(ids[0], 'Synthetic fix verified after owner edit', verified=True)
        with self.assertRaises(mod.IntegrityError):
            s.resolve(ids[1], 'Rejected target', verified=True)

    def test_owner_sync_rejects_unexpected_unindexed_prose_edit_atomically(self):
        s = self.store()
        s.start()
        ids = [s.create(self.values()), s.create(self.values())]
        s.finish()
        s.release()
        first = self.root / 'issues' / (ids[0] + '.md')
        second = self.root / 'issues' / (ids[1] + '.md')
        first.write_bytes(first.read_bytes().replace(b'Status:\nOpen', b'Status:\nAccepted'))
        second.write_bytes(second.read_bytes().replace(b'Synthetic condition', b'Unexpected rule change'))
        before_registry = (self.root / 'registry.csv').read_bytes()
        s = self.store()
        with self.assertRaises(mod.IntegrityError):
            s.start()
        self.assertEqual(before_registry, (self.root / 'registry.csv').read_bytes())

    def test_owner_sync_requires_lock_and_rejects_corrupt_status(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish()
        s.release()
        with self.assertRaises(mod.IntegrityError):
            s.sync_owner_statuses()
        path = self.root / 'issues' / (identifier + '.md')
        path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', b'Status:\nBROKEN'))
        s = self.store()
        with self.assertRaises(mod.IntegrityError):
            s.start()

    def test_status_sync_write_failure_is_retryable(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish()
        s.release()
        path = self.root / 'issues' / (identifier + '.md')
        path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', b'Status:\nAccepted'))
        before = path.read_bytes()
        s = self.store(operation='fix', issues=[identifier])
        with patch.object(s, 'save_rows', side_effect=OSError('Synthetic sync failure')):
            with self.assertRaises(OSError):
                s.start()
        self.assertEqual(before, path.read_bytes())
        self.assertEqual(s.rows()[0]['status'], 'Open')
        s.start()
        self.assertEqual(s.rows()[0]['status'], 'Accepted')

    def test_exact_duplicate_does_not_allocate_id_same_rule_different_issue_does(self):
        s = self.store()
        s.start()
        values = self.values()
        values['Rule ID'] = 'SYNTHETIC-RULE'
        identifier = s.create(values)
        with self.assertRaises(mod.DuplicateIssue) as caught:
            s.create(values)
        self.assertEqual(caught.exception.identifier, identifier)
        self.assertEqual(len(s.rows()), 1)
        values['Issue'] = 'Different synthetic cause and completion condition'
        self.assertEqual(s.create(values), 'ISS-000002')
        self.assertEqual(s.run['existing_ids'], [identifier])

    def test_default_and_custom_budget_match_lock_and_run(self):
        self.assertEqual(mod.Store(self.root, 'Codex').budget_minutes, 10)
        for budget in (10, 45, 0.5):
            with self.subTest(budget=budget):
                s = mod.Store(self.root, 'Codex', budget_minutes=budget).acquire()
                self.stores.append(s)
                start = mod.datetime.fromisoformat(s.info['started_at'])
                end = mod.datetime.fromisoformat(s.info['expected_end_at'])
                self.assertEqual((end-start).total_seconds(), budget * 60)
                s.start()
                self.assertEqual(s.run['budget_minutes'], budget)
                self.assertEqual(s.run['expected_end_at'], s.info['expected_end_at'])
                self.assertEqual(s.run['started_at'], s.info['started_at'])
                self.assertTrue(s.can_start_review())
                s.finish()
                s.release()
        for budget in (0, -1, float('nan'), float('inf'), True, '45'):
            with self.assertRaises(ValueError):
                mod.Store(self.root, 'Codex', budget_minutes=budget)

    def test_recovery_failure_after_issue_publish_is_idempotent(self):
        s = self.store()
        s.start()
        with patch.object(s, 'save_rows', side_effect=OSError('Synthetic issuance failure')):
            with self.assertRaises(OSError):
                s.create(self.values())
        original = mod.record
        def fail_run(path, value, **kwargs):
            if Path(path).parent == self.root / 'runs':
                raise OSError('Synthetic recovery run checkpoint failure')
            return original(path, value, **kwargs)
        with patch.object(mod, 'record', fail_run):
            with self.assertRaises(OSError):
                s.recover()
        published = (self.root / 'issues/ISS-000001.md').read_bytes()
        s.recover()
        s.recover()
        self.assertEqual(published, (self.root / 'issues/ISS-000001.md').read_bytes())
        self.assertEqual(len(s.rows()), 1)
        s.release()
        s = self.store()
        s.start()
        self.assertEqual(s.create(self.values()), 'ISS-000002')

    def test_budget_eighty_percent_boundary(self):
        s = self.store()
        real_datetime = mod.datetime
        started = real_datetime.fromisoformat(s.info['started_at'])
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = started + mod.timedelta(minutes=7.99)
            self.assertTrue(s.can_start_review())
            clock.now.return_value = started + mod.timedelta(minutes=8)
            self.assertFalse(s.can_start_review())
            clock.now.return_value = started + mod.timedelta(minutes=11)
            self.assertFalse(s.can_start_review())

    def test_resolve_rejects_unexpected_edit_after_start(self):
        s, identifier, path = self.make_accepted()
        path.write_bytes(path.read_bytes().replace(b'Synthetic condition', b'Unexpected edit after start'))
        before = path.read_bytes()
        with self.assertRaises(mod.IntegrityError):
            s.resolve(identifier, 'Must not resolve changed issue', verified=True)
        self.assertEqual(before, path.read_bytes())

    def test_state_write_failure_rebuilds_without_duplicating_zero_run(self):
        s = self.store()
        s.start()
        with patch.object(s, 'rebuild_state', side_effect=OSError('Synthetic state write failure')):
            with self.assertRaises(OSError):
                s.finish()
        self.assertEqual(s.check(), [])
        s.recover()
        first = (self.root / 'state.md').read_bytes()
        s.recover()
        self.assertEqual(first, (self.root / 'state.md').read_bytes())
        state = mod.read_record(self.root / 'state.md')
        self.assertEqual((state['review_runs'], state['zero_issue_runs']), (1, 1))

    def test_owner_sync_rejects_unexpected_preamble(self):
        s = self.store()
        s.start()
        identifier = s.create(self.values())
        s.finish()
        s.release()
        path = self.root / 'issues' / (identifier + '.md')
        path.write_bytes(path.read_bytes().replace(b'Created:', b'Unexpected preamble\n\nCreated:', 1))
        before = (self.root / 'registry.csv').read_bytes()
        s = self.store()
        with self.assertRaises(mod.IntegrityError):
            s.start()
        self.assertEqual(before, (self.root / 'registry.csv').read_bytes())


class DailyStatsTests(unittest.TestCase):
    setUp = IssueStoreTests.setUp
    tearDown = IssueStoreTests.tearDown
    store = IssueStoreTests.store
    values = IssueStoreTests.values

    def audit(self, stamp='2026-11-03T01:00:00+00:00', files=(), issues=0, targets=(), result='complete'):
        clock_time = mod.datetime.fromisoformat(stamp)
        real_datetime = mod.datetime
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = clock_time
            s = self.store()
            s.start(targets=targets)
            ids = [s.create(self.values()) for _ in range(issues)]
            s.finish(result=result, audited_files=list(files))
            s.release()
        return s, ids

    def daily_rows(self):
        with (self.root / 'daily-stats.csv').open(encoding='utf-8', newline='') as stream:
            reader = csv.DictReader(stream)
            self.assertEqual(reader.fieldnames, mod.DAILY_COLUMNS)
            return [{k: row[k] if k == 'date' else int(row[k]) for k in row} for row in reader]

    def refresh(self, stamp='2026-11-03T02:00:00+00:00'):
        real_datetime = mod.datetime
        clock_time = real_datetime.fromisoformat(stamp)
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = clock_time
            s = self.store()
            s.update_daily_stats()
            s.release()

    def test_first_audit_creates_fixed_column_csv(self):
        self.audit(files=['content/ja/rules/fixture.md'], issues=1)
        row = self.daily_rows()[0]
        self.assertEqual(row, dict(date='2026-11-03', audit_runs=1, audited_files=1, new_issues=1,
                                  open=1, accepted=0, rejected=0, intentional=0, resolved=0, duplicate=0))

    def test_same_day_three_audits_accumulate_from_runs(self):
        results = []
        for hour, count, issues in ((1, 5, 3), (2, 7, 2), (3, 4, 4)):
            self.audit(stamp=f'2026-11-03T0{hour}:00:00+00:00',
                       files=[f'content/ja/rules/fixture-{i}.md' for i in range(count)], issues=issues)
            row = self.daily_rows()[0]
            results.append((row['audit_runs'], row['audited_files'], row['new_issues']))
        self.assertEqual(results, [(1, 5, 3), (2, 12, 5), (3, 16, 9)])

    def test_reaggregation_and_identical_run_id_do_not_double_count(self):
        run, _ = self.audit(files=['fixture.md'], issues=1)
        before = (self.root / 'daily-stats.csv').read_bytes()
        mod.record(self.root / 'runs/duplicate-fixture.md', run.run)
        self.refresh()
        self.refresh()
        self.assertEqual(before, (self.root / 'daily-stats.csv').read_bytes())

    def test_only_audit_dates_are_emitted_in_ascending_order(self):
        self.audit(stamp='2026-11-01T01:00:00+00:00')
        self.audit(stamp='2026-11-03T01:00:00+00:00')
        self.refresh(stamp='2026-11-05T01:00:00+00:00')
        self.assertEqual([r['date'] for r in self.daily_rows()], ['2026-11-01', '2026-11-03'])

    def test_zero_issues_counts_audit_and_actual_files_only(self):
        self.audit(files=['reviewed.md'], targets=['reviewed.md', 'unreviewed.md'])
        row = self.daily_rows()[0]
        self.assertEqual((row['audit_runs'], row['audited_files'], row['new_issues']), (1, 1, 0))

    def test_same_file_is_counted_once_per_run_and_again_next_run(self):
        for _ in range(3):
            self.audit(files=['reviewed.md', 'reviewed.md'])
        self.assertEqual(self.daily_rows()[0]['audited_files'], 3)

    def test_all_status_counts_come_from_current_registry(self):
        _, ids = self.audit(issues=6)
        # Synthetic owner edits and a synthetic already-verified resolution index.
        # No production Issue or registry is opened by this test.
        s = self.store()
        rows = s.rows()
        for row, status in zip(rows, ('Open', 'Accepted', 'Rejected', 'Intentional', 'Resolved', 'Duplicate')):
            row['status'] = status
        s.save_rows(rows)
        s.release()
        self.refresh()
        self.assertEqual([self.daily_rows()[0][k] for k in mod.DAILY_COLUMNS[4:]], [1]*6)

    def test_next_same_day_audit_refreshes_owner_status_snapshot(self):
        _, ids = self.audit(issues=1)
        path = self.root / 'issues' / (ids[0] + '.md')
        path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', b'Status:\nAccepted'))
        self.audit(stamp='2026-11-03T03:00:00+00:00')
        row = self.daily_rows()[0]
        self.assertEqual((row['audit_runs'], row['open'], row['accepted']), (2, 0, 1))

    def test_past_status_snapshot_is_preserved_on_counter_reaggregation(self):
        _, ids = self.audit(stamp='2026-11-01T01:00:00+00:00', issues=1)
        before = self.daily_rows()[0]
        path = self.root / 'issues' / (ids[0] + '.md')
        path.write_bytes(path.read_bytes().replace(b'Status:\nOpen', b'Status:\nRejected'))
        self.audit(stamp='2026-11-03T01:00:00+00:00')
        self.refresh()
        past, current = self.daily_rows()
        self.assertEqual(past, before)
        self.assertEqual((current['open'], current['rejected']), (0, 1))

    def test_jst_boundary_uses_start_date_even_when_finishing_next_day(self):
        first, _ = self.audit(stamp='2026-11-02T14:59:59+00:00')
        self.assertEqual(self.daily_rows()[0]['date'], '2026-11-02')
        self.audit(stamp='2026-11-02T15:00:00+00:00')
        self.assertEqual([r['date'] for r in self.daily_rows()], ['2026-11-02', '2026-11-03'])
        real_datetime = mod.datetime
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = real_datetime.fromisoformat('2026-11-03T14:59:59+00:00')
            s = self.store()
            s.start()
            clock.now.return_value = real_datetime.fromisoformat('2026-11-03T15:01:00+00:00')
            s.finish(audited_files=['reviewed.md'])
            s.release()
        self.assertEqual([r['date'] for r in self.daily_rows()], ['2026-11-02', '2026-11-03'])
        self.assertEqual(self.daily_rows()[1]['audit_runs'], 2)

    def test_csv_replace_failure_preserves_bytes_and_retry_counts_once(self):
        self.audit(files=['first.md'])
        before = (self.root / 'daily-stats.csv').read_bytes()
        real_datetime = mod.datetime
        original = mod.os.replace
        def fail_csv(source, destination):
            if Path(destination).name == 'daily-stats.csv':
                raise OSError('Synthetic CSV atomic replacement failure')
            return original(source, destination)
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = real_datetime.fromisoformat('2026-11-03T03:00:00+00:00')
            s = self.store()
            s.start()
            with patch.object(mod.os, 'replace', fail_csv):
                with self.assertRaisesRegex(mod.IntegrityError, 'Daily statistics update failed'):
                    s.finish(audited_files=['second.md'])
            self.assertEqual(before, (self.root / 'daily-stats.csv').read_bytes())
            self.assertEqual(mod.read_record(self.root / 'runs' / (s.run_id + '.md'))['result'], 'complete')
            s.update_daily_stats()
            s.update_daily_stats()
            s.release()
        row = self.daily_rows()[0]
        self.assertEqual((row['audit_runs'], row['audited_files']), (2, 2))

    def test_stats_require_shared_lock_and_competing_agent_stops(self):
        self.audit()
        s = self.store()
        before = (self.root / 'daily-stats.csv').read_bytes()
        other = mod.Store(self.root, 'Claude Code')
        with self.assertRaises(mod.IntegrityError):
            other.acquire()
        with self.assertRaises(mod.IntegrityError):
            other.update_daily_stats()
        self.assertEqual(before, (self.root / 'daily-stats.csv').read_bytes())

    def test_failed_interrupted_and_fix_runs_do_not_count(self):
        self.audit(result='failed', files=['partial.md'])
        self.audit(result='interrupted', files=['partial.md'])
        s = self.store(operation='fix')
        s.start()
        s.finish()
        s.release()
        self.assertFalse((self.root / 'daily-stats.csv').exists())
        self.audit()
        self.assertEqual(self.daily_rows()[0]['audit_runs'], 1)

    def test_duplicate_finding_does_not_increment_new_issues(self):
        real_datetime = mod.datetime
        with patch.object(mod, 'datetime', wraps=real_datetime) as clock:
            clock.now.return_value = real_datetime.fromisoformat('2026-11-03T01:00:00+00:00')
            s = self.store()
            s.start()
            values = self.values()
            s.create(values)
            with self.assertRaises(mod.DuplicateIssue):
                s.create(values)
            s.finish()
            s.release()
        self.assertEqual(self.daily_rows()[0]['new_issues'], 1)

    def test_missing_csv_retry_next_day_uses_recorded_end_snapshot(self):
        self.audit(issues=1)
        (self.root / 'daily-stats.csv').unlink()
        s = self.store()
        rows = s.rows()
        rows[0]['status'] = 'Accepted'
        s.save_rows(rows)
        s.release()
        self.refresh(stamp='2026-11-04T01:00:00+00:00')
        self.assertEqual((self.daily_rows()[0]['open'], self.daily_rows()[0]['accepted']), (1, 0))

    def test_past_counter_rebuild_keeps_original_status_snapshot(self):
        run, _ = self.audit(stamp='2026-11-01T01:00:00+00:00', files=['first.md'], issues=1)
        run.run['audited_files'].append('second.md')  # Synthetic corrected actual-work metadata.
        mod.record(self.root / 'runs' / (run.run_id + '.md'), run.run, replace=True)
        s = self.store()
        rows = s.rows()
        rows[0]['status'] = 'Resolved'
        s.save_rows(rows)
        s.release()
        self.refresh(stamp='2026-11-03T01:00:00+00:00')
        row = self.daily_rows()[0]
        self.assertEqual((row['audited_files'], row['open'], row['resolved']), (2, 1, 0))

    def test_partial_temporary_write_failure_keeps_existing_csv(self):
        self.audit()
        before = (self.root / 'daily-stats.csv').read_bytes()
        original_open = Path.open
        class PartialWriter:
            def __init__(self, stream):
                self.stream = stream
            def __enter__(self):
                return self
            def __exit__(self, *args):
                self.stream.close()
            def write(self, data):
                self.stream.write(data[:17])
                self.stream.flush()
                raise OSError('Synthetic partial temporary CSV write')
        def open_with_failure(path, *args, **kwargs):
            stream = original_open(path, *args, **kwargs)
            if path.name.startswith('.daily-stats.csv.') and args and args[0] == 'xb':
                return PartialWriter(stream)
            return stream
        s = self.store()
        with patch.object(Path, 'open', open_with_failure):
            with self.assertRaises(OSError):
                s.update_daily_stats()
        self.assertEqual(before, (self.root / 'daily-stats.csv').read_bytes())

    def test_missing_legacy_snapshot_is_reported_without_fabrication(self):
        run, _ = self.audit()
        del run.run['daily_status_counts']
        mod.record(self.root / 'runs' / (run.run_id + '.md'), run.run, replace=True)
        (self.root / 'daily-stats.csv').unlink()
        with self.assertRaisesRegex(mod.IntegrityError, 'Historical Status snapshot unavailable'):
            self.refresh(stamp='2026-11-04T01:00:00+00:00')
        self.assertFalse((self.root / 'daily-stats.csv').exists())

    def test_corrupt_csv_is_not_overwritten(self):
        self.audit()
        path = self.root / 'daily-stats.csv'
        data = path.read_bytes() + b'2026-11-03,1,0,0,0,0,0,0,0,0\n'
        path.write_bytes(data)
        with self.assertRaises(mod.IntegrityError):
            self.refresh()
        self.assertEqual(data, path.read_bytes())


if __name__ == '__main__':
    unittest.main()
