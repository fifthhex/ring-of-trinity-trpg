"""Local issue persistence shared by Codex and Claude Code. No network or Git calls."""
from __future__ import annotations

import argparse
import csv
import io
import json
import math
import os
from pathlib import Path
import re
import uuid
from datetime import datetime, timedelta, timezone

COLUMNS = 'id,title,type,status,priority,created,updated,resolution'.split(',')
DAILY_COLUMNS = 'date,audit_runs,audited_files,new_issues,open,accepted,rejected,intentional,resolved,duplicate'.split(',')
JST = timezone(timedelta(hours=9))
STATUSES = {'Open', 'Accepted', 'Rejected', 'Intentional', 'Resolved', 'Duplicate'}
CATEGORIES = {'mechanical-consistency', 'source-fidelity', 'expression-independence',
              'cross-reference', 'terminology', 'prose', 'markdown-structure',
              'table-consistency', 'numeric-consistency', 'other'}
LABELS = ['Created', 'Agent', 'Model', 'Title', 'Type', 'Priority', 'Updated',
          'File', 'Rule ID', 'Location', 'Category', 'Severity', 'Confidence',
          'Status', 'Source', 'Source location', 'Current', 'Issue', 'Evidence',
          'Suggested direction', 'Agent note', 'User comment', 'Resolution code', 'Resolution']
ID = re.compile(r'ISS-[0-9]{6}\Z')


class IntegrityError(RuntimeError):
    pass


class DuplicateIssue(IntegrityError):
    def __init__(self, identifier):
        self.identifier = identifier
        super().__init__(f'Exact existing finding: {identifier}; no ID allocated')


def now():
    return datetime.now(timezone.utc).isoformat()


def atomic(path, data, *, replace=False):
    """Flush a sibling temporary file, then publish without clobbering new records."""
    path = Path(path)
    temp = path.with_name('.' + path.name + '.' + uuid.uuid4().hex + '.tmp')
    with temp.open('xb') as stream:
        stream.write(data.encode('utf-8') if isinstance(data, str) else data)
        stream.flush()
        os.fsync(stream.fileno())
    if replace:
        os.replace(temp, path)
    else:
        # Hard-link creation is atomic and fails if the destination exists.
        # Both files are siblings on the same filesystem (NTFS/POSIX supported).
        os.link(temp, path)
        temp.unlink()


def record(path, value, *, replace=False):
    atomic(path, '# Local issue operation\n\n```json\n' +
           json.dumps(value, ensure_ascii=False, indent=2) + '\n```\n', replace=replace)


def read_record(path):
    try:
        return json.loads(Path(path).read_text(encoding='utf-8').split('```json\n', 1)[1].split('\n```', 1)[0])
    except (ValueError, IndexError, OSError) as exc:
        raise IntegrityError(f'Invalid record: {Path(path).name}') from exc


def parse(text):
    text = text.replace('\r\n', '\n')
    headings = re.findall(r'^## (ISS-[0-9]{6})$', text, re.M)
    matches = list(re.finditer(r'^(' + '|'.join(map(re.escape, LABELS)) + r'):[ \t]*$', text, re.M))
    if len(headings) != 1 or [m[1] for m in matches] != LABELS:
        raise IntegrityError('Issue ID/labels missing, repeated, or out of order')
    if text[:matches[0].start()].strip() != '## ' + headings[0]:
        raise IntegrityError('Unexpected text before Issue fields')
    fields = {m[1]: text[m.end():matches[i+1].start() if i+1 < len(matches) else len(text)].strip()
              for i, m in enumerate(matches)}
    if fields['Status'] not in STATUSES:
        raise IntegrityError('Invalid Status')
    if fields['Category'] not in CATEGORIES:
        raise IntegrityError('Invalid Category')
    if not re.search(r'^Status:[ \t]*\n(?:[ \t]*\n)*' + re.escape(fields['Status']) + r'\n', text, re.M):
        raise IntegrityError('Status must be a standalone value line')
    return headings[0], fields


def user_bytes(data):
    return data.split(b'\nUser comment:', 1)[1].split(b'\nResolution code:', 1)[0]


class Store:
    def __init__(self, root, agent, model='NOT_VERIFIED', operation='review', issues=(), budget_minutes=10):
        if operation not in ('review', 'fix') or agent not in ('Codex', 'Claude Code'):
            raise ValueError('Invalid operation or agent')
        if isinstance(budget_minutes, bool) or not isinstance(budget_minutes, (int, float)) or not math.isfinite(budget_minutes) or budget_minutes <= 0:
            raise ValueError('budget_minutes must be a positive finite number')
        try:
            datetime.now(timezone.utc) + timedelta(minutes=budget_minutes)
        except OverflowError as exc:
            raise ValueError('budget_minutes exceeds the supported clock range') from exc
        self.budget_minutes = budget_minutes
        self.root = Path(root).resolve()
        self.agent, self.model, self.operation = agent, model, operation
        self.run_id = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S') + '-' + uuid.uuid4().hex
        self.owner = uuid.uuid4().hex  # Opaque execution identity, never a login name.
        self.pid = os.getpid()
        self.targets = list(issues)
        self.locked = False
        self.run = None

    def acquire(self):
        # Parent must already exist. Never use exist_ok, -Force, or check-then-create.
        try:
            (self.root / '.lock').mkdir()
        except FileExistsError as exc:
            info = self.root / '.lock/info.md'
            metadata = read_record(info)
            try:
                required = ('started_at', 'expected_end_at', 'agent', 'model', 'operation',
                            'run_id', 'issues', 'owner', 'pid')
                if any(k not in metadata for k in required):
                    raise ValueError()
                end = datetime.fromisoformat(metadata['expected_end_at'])
                if end.utcoffset() != timedelta(0):
                    raise ValueError()
                stale = datetime.now(timezone.utc) >= end + timedelta(minutes=30)
            except (ValueError, TypeError):
                raise IntegrityError('Corrupt lock; human intervention required') from exc
            raise IntegrityError('Existing lock' + ('; suspected stale; human intervention required' if stale else '')) from exc
        self.locked = True
        started = datetime.now(timezone.utc)
        self.info = dict(started_at=started.isoformat(), expected_end_at=(started + timedelta(minutes=self.budget_minutes)).isoformat(),
                         agent=self.agent, model=self.model, operation=self.operation, run_id=self.run_id,
                         issues=self.targets, owner=self.owner, pid=self.pid)
        record(self.root / '.lock/info.md', self.info)
        return self

    def owned(self):
        if not self.locked or os.getpid() != self.pid or read_record(self.root / '.lock/info.md') != self.info:
            raise IntegrityError('Lock ownership not established')

    def can_start_review(self):
        """Reserve the last 20% of the configured budget for persistence/cleanup."""
        self.owned()
        start = datetime.fromisoformat(self.info['started_at'])
        return datetime.now(timezone.utc) < start + timedelta(minutes=self.budget_minutes * 0.8)

    def release(self):
        self.owned()
        (self.root / '.lock/info.md').unlink()
        (self.root / '.lock').rmdir()  # Unexpected extra files cause failure, never recursive deletion.
        self.locked = False

    def rows(self):
        path = self.root / 'registry.csv'
        with path.open(encoding='utf-8-sig', newline='') as stream:
            reader = csv.DictReader(stream)
            if reader.fieldnames != COLUMNS:
                raise IntegrityError('Registry columns differ')
            rows = list(reader)
        ids = [r['id'] for r in rows]
        if any(not ID.fullmatch(i) for i in ids) or len(ids) != len(set(ids)):
            raise IntegrityError('Invalid or duplicate registry ID')
        return rows

    def save_rows(self, rows):
        self.owned()
        old = {r['id'] for r in self.rows()}
        if not old.issubset({r['id'] for r in rows}):
            raise IntegrityError('Issued ID history cannot be removed')
        buffer = io.StringIO(newline='')
        writer = csv.DictWriter(buffer, COLUMNS, lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)
        atomic(self.root / 'registry.csv', buffer.getvalue(), replace=True)

    def issue_files(self):
        result = {}
        for p in self.root.rglob('ISS-*.md'):
            if 'runs' in p.relative_to(self.root).parts or '.lock' in p.relative_to(self.root).parts:
                continue
            identifier, fields = parse(p.read_text(encoding='utf-8'))
            if p.name != identifier + '.md' or identifier in result:
                raise IntegrityError('Duplicate or mismatched Issue ID')
            result[identifier] = (p, fields)
        return result

    def journals(self):
        result = [read_record(p) for p in sorted((self.root / 'runs').glob('*.events/*.md'))]
        for item in result:
            if item.get('kind') not in ('issue', 'resolve', 'append') or not ID.fullmatch(item.get('id', '')) or not item.get('run_id'):
                raise IntegrityError('Invalid journal metadata')
        return result

    def check(self):
        rows = {r['id']: r for r in self.rows()}
        files = self.issue_files()
        errors = []
        journals = self.journals()
        issued = [j['id'] for j in journals if j['kind'] == 'issue']
        if len(issued) != len(set(issued)):
            errors.append('Duplicate issuance journal')
        for identifier in set(rows) | set(files) | set(issued):
            if identifier not in rows or identifier not in files:
                errors.append(f'{identifier}: missing registry row or Issue (never reuse ID)')
            elif rows[identifier] != self.row(identifier, files[identifier][1]):
                errors.append(f'{identifier}: registry/Issue mismatch')
            if identifier in files and not self.trusted_content(identifier, files[identifier][1], journals):
                errors.append(f'{identifier}: unexpected Issue content or missing provenance journal')
        for path in (self.root / 'runs').glob('*.md'):
            if read_record(path)['result'] == 'running':
                errors.append(f'{path.stem}: unfinished run')
        return errors

    @staticmethod
    def trusted_content(identifier, fields, journals):
        """Status and User comment are owner-editable; every other field needs evidence."""
        protected = {k: v for k, v in fields.items() if k not in ('Status', 'User comment')}
        for entry in journals:
            if entry['id'] != identifier:
                continue
            for text in ([entry['text']] if entry['kind'] == 'issue' else [entry['before'], entry['after']]):
                saved_id, saved = parse(text)
                if saved_id != identifier:
                    raise IntegrityError('Journal/Issue ID mismatch')
                if protected == {k: v for k, v in saved.items() if k not in ('Status', 'User comment')}:
                    return True
        return False

    def sync_owner_statuses(self):
        """Preflight the whole ledger, then update status cells only under the lock."""
        self.owned()
        rows = self.rows()
        files = self.issue_files()
        journals = self.journals()
        issued = [j['id'] for j in journals if j['kind'] == 'issue']
        if len(issued) != len(set(issued)) or set(files) != {r['id'] for r in rows} or set(issued) != set(files):
            raise IntegrityError('Incomplete or duplicate issuance; explicit recovery required')
        snapshots = {identifier: path.read_bytes() for identifier, (path, _) in files.items()}
        changed = []
        for row in rows:
            identifier = row['id']
            fields = files[identifier][1]
            actual = self.row(identifier, fields)
            if (any(row[k] != actual[k] for k in COLUMNS if k != 'status')
                    or not self.trusted_content(identifier, fields, journals)):
                raise IntegrityError('Unexpected Issue/index edit; status synchronization refused')
            if row['status'] not in STATUSES:
                raise IntegrityError('Invalid indexed Status')
            if row['status'] != actual['status']:
                if actual['status'] == 'Resolved':
                    raise IntegrityError('Resolved transition requires verified fix/recovery')
                row['status'] = actual['status']
                changed.append(identifier)
        if any(files[i][0].read_bytes() != data for i, data in snapshots.items()):
            raise IntegrityError('Issue changed during status synchronization; retry after owner editing ends')
        if changed:
            self.save_rows(rows)
        return changed

    @staticmethod
    def row(identifier, fields):
        return dict(zip(COLUMNS, [identifier, fields['Title'], fields['Type'], fields['Status'],
                    fields['Priority'], fields['Created'], fields['Updated'], fields['Resolution code']]))

    def start(self, targets=(), viewpoints=()):
        self.owned()
        synced = self.sync_owner_statuses()
        errors = self.check()
        if errors:
            raise IntegrityError('; '.join(errors))
        self.run = dict(run_id=self.run_id, started_at=self.info['started_at'], ended_at=None, agent=self.agent,
                        model=self.model, operation=self.operation, targets=list(targets),
                        viewpoints=list(viewpoints), result='running', issue_ids=[], existing_ids=[],
                        coverage=[], errors=[], incomplete=list(targets), synced_status_ids=synced,
                        budget_minutes=self.budget_minutes, expected_end_at=self.info['expected_end_at'])
        record(self.root / 'runs' / (self.run_id + '.md'), self.run)

    def create(self, values):
        self.owned()
        if self.operation != 'review' or self.run is None or self.run['result'] != 'running':
            raise IntegrityError('New Open issues require an active review run')
        # Check duplicate IDs and partial previous writes before each allocation.
        errors = [e for e in self.check() if e != self.run_id + ': unfinished run']
        if errors:
            raise IntegrityError('; '.join(errors))
        # This catches exact repeated findings only. Semantic deduplication still
        # requires the audit's cause/impact/completion-condition comparison.
        keys = ('File', 'Rule ID', 'Location', 'Category', 'Issue')
        candidate = tuple(values.get(key, 'N/A').strip() for key in keys)
        for identifier, (_, fields) in self.issue_files().items():
            if candidate == tuple(fields[key] for key in keys):
                self.note_existing(identifier)
                raise DuplicateIssue(identifier)
        rows = self.rows()
        all_ids = {r['id'] for r in rows} | set(self.issue_files()) | {j['id'] for j in self.journals()}
        number = max([int(i[4:]) for i in all_ids] or [0]) + 1
        if number > 999999:
            raise IntegrityError('Six-digit ID space exhausted; owner decision required')
        identifier = f'ISS-{number:06d}'
        fields = {key: values.get(key, 'N/A') for key in LABELS}
        stamp = now()
        fields.update(Created=stamp, Updated=stamp, Agent=self.agent, Model=self.model,
                      Status='Open', **{'User comment': '<!-- 人間専用。エージェントは変更・削除・要約しない。 -->',
                                       'Resolution code': '', 'Resolution': ''})
        text = '## ' + identifier + '\n\n' + ''.join(k + ':\n' + fields[k] + '\n\n' for k in LABELS)
        parse(text)
        event_dir = self.root / 'runs' / (self.run_id + '.events')
        event_dir.mkdir(exist_ok=True)
        # Durable issuance precedes the registry and Issue. Even an interrupted reservation is consumed.
        record(event_dir / (identifier + '.md'), dict(kind='issue', id=identifier, run_id=self.run_id, text=text))
        rows.append(self.row(identifier, fields))
        self.save_rows(rows)
        atomic(self.root / 'issues' / (identifier + '.md'), text)
        self.run['issue_ids'].append(identifier)
        record(self.root / 'runs' / (self.run_id + '.md'), self.run, replace=True)
        return identifier

    def append(self, identifier, field, addition, *, owner_authorized=False):
        """Append an owner-requested clarification, preserving prior journals and human fields."""
        self.owned()
        if (self.operation != 'fix' or self.run is None or self.run['result'] != 'running'
                or identifier not in self.targets or owner_authorized is not True):
            raise IntegrityError('Explicit owner authorization, target, and active fix run required')
        if (field not in ('Issue', 'Evidence', 'Suggested direction', 'Agent note')
                or not isinstance(addition, str) or not addition.strip()):
            raise IntegrityError('Nonempty clarification in an appendable field required')
        errors = [e for e in self.check() if e != self.run_id + ': unfinished run']
        if errors:
            raise IntegrityError('; '.join(errors))
        if any(j['kind'] == 'append' and j['id'] == identifier and j['run_id'] == self.run_id
               for j in self.journals()):
            raise IntegrityError('Combine clarification in one append per Issue per run')
        path, fields = self.issue_files()[identifier]
        before = path.read_bytes()
        text = before.decode('utf-8')
        newline = '\r\n' if '\r\n' in text else '\n'
        addition = addition.replace('\r\n', '\n').replace('\r', '\n').strip()
        label = LABELS[LABELS.index(field) + 1]
        pattern = r'(?ms)^' + re.escape(field) + r':[ \t]*\r?\n(.*?)(?=^' + re.escape(label) + r':[ \t]*\r?\n)'
        text = re.sub(pattern, lambda m: field + ':' + newline + m[1].rstrip('\r\n')
                      + newline * 2 + addition.replace('\n', newline) + newline * 2, text, count=1)
        text = re.sub(r'(?m)^(Updated:[ \t]*\r?\n)[^\r\n]*',
                      lambda m: m[1] + now(), text, count=1)
        after_fields = parse(text)[1]
        expected = dict(fields)
        expected[field] = (fields[field] + '\n\n' + addition).strip()
        expected['Updated'] = after_fields['Updated']
        if after_fields != expected or user_bytes(before) != user_bytes(text.encode('utf-8')):
            raise IntegrityError('Append changed an unrelated field or User comment')
        event_dir = self.root / 'runs' / (self.run_id + '.events')
        event_dir.mkdir(exist_ok=True)
        record(event_dir / (identifier + '-append.md'),
               dict(kind='append', id=identifier, run_id=self.run_id, field=field,
                    before=before.decode('utf-8'), after=text))
        if path.read_bytes() != before:
            raise IntegrityError('Issue changed during append')
        atomic(path, text, replace=True)
        rows = self.rows()
        for row in rows:
            if row['id'] == identifier:
                row.update(self.row(identifier, after_fields))
        self.save_rows(rows)

    def resolve(self, identifier, resolution, *, verified=False):
        self.owned()
        if (self.operation != 'fix' or self.run is None or self.run['result'] != 'running'
                or identifier not in self.targets or not verified or not resolution.strip()):
            raise IntegrityError('Explicit target, fix operation, and successful verification required')
        errors = [e for e in self.check() if e != self.run_id + ': unfinished run']
        if errors:
            raise IntegrityError('; '.join(errors))
        files = self.issue_files()
        if identifier not in files or files[identifier][1]['Status'] != 'Accepted':
            raise IntegrityError('Only Accepted issues may be resolved')
        path, fields = files[identifier]
        before = path.read_bytes()
        text = before.decode('utf-8')
        newline = '\r\n' if '\r\n' in text else '\n'
        text = re.sub(r'(?m)^(Status:[ \t]*\r?\n(?:[ \t]*\r?\n)*)Accepted(?=\r?\n)',
                      lambda match: match[1] + 'Resolved', text, count=1)
        text = re.sub(r'(?ms)^Resolution:[ \t]*\r?\n.*\Z',
                      lambda match: 'Resolution:' + newline + resolution + newline, text)
        if user_bytes(before) != user_bytes(text.encode('utf-8')):
            raise IntegrityError('User comment changed')
        if parse(text)[1]['Status'] != 'Resolved':
            raise IntegrityError('Status transition failed')
        event_dir = self.root / 'runs' / (self.run_id + '.events')
        event_dir.mkdir(exist_ok=True)
        record(event_dir / (identifier + '-resolve.md'), dict(kind='resolve', id=identifier, run_id=self.run_id,
               before=before.decode('utf-8'), after=text))
        if path.read_bytes() != before:
            raise IntegrityError('Issue changed during resolution')
        atomic(path, text, replace=True)
        rows = self.rows()
        for row in rows:
            if row['id'] == identifier:
                row.update(self.row(identifier, parse(text)[1]))
        self.save_rows(rows)

    def note_existing(self, identifier):
        """Record a semantically confirmed duplicate without changing the existing Issue."""
        self.owned()
        if self.run is None or self.run['result'] != 'running' or identifier not in self.issue_files():
            raise IntegrityError('Existing Issue and active run required')
        if identifier not in self.run['existing_ids']:
            self.run['existing_ids'].append(identifier)
        record(self.root / 'runs' / (self.run_id + '.md'), self.run, replace=True)

    def finish(self, *, result='complete', coverage=(), errors=(), incomplete=(), audited_files=None):
        self.owned()
        if self.run is None or result not in ('complete', 'failed', 'interrupted'):
            raise IntegrityError('Invalid run completion')
        coverage = list(coverage)
        # Targets alone are not evidence of review. Older callers may report actual
        # work through coverage; new audit callers should pass the explicit list.
        if audited_files is None:
            audited_files = [item['file'] for item in coverage if item['status'] in ('一部', 'レビュー済み')]
        if (not isinstance(audited_files, (list, tuple))
                or any(not isinstance(p, str) or not p.strip() or not p.endswith('.md') for p in audited_files)):
            raise IntegrityError('audited_files must list actually reviewed Markdown files')
        if result == 'complete':
            errors_found = [e for e in self.check() if e != self.run_id + ': unfinished run']
            if errors_found:
                raise IntegrityError('Cannot complete inconsistent run: ' + '; '.join(errors_found))
        self.run.update(ended_at=now(), result=result, coverage=list(coverage), errors=list(errors),
                        incomplete=list(incomplete), audited_files=sorted(set(audited_files)))
        if self.operation == 'review' and result == 'complete':
            self.run['daily_status_counts'] = self.status_counts()
        record(self.root / 'runs' / (self.run_id + '.md'), self.run, replace=True)
        self.rebuild_state()
        if self.operation == 'review' and result == 'complete':
            try:
                self.update_daily_stats()
            except (OSError, IntegrityError, ValueError, KeyError, TypeError) as exc:
                raise IntegrityError('Daily statistics update failed; completed run is preserved. '
                                     'Report the failure and retry update_daily_stats() under the lock.') from exc

    def status_counts(self):
        counts = {key: 0 for key in DAILY_COLUMNS[4:]}
        for row in self.rows():
            if row['status'] not in STATUSES:
                raise IntegrityError('Invalid registry Status for statistics')
            counts[row['status'].lower()] += 1
        return counts

    def update_daily_stats(self):
        """Reaggregate completed review runs; retain historical status snapshots."""
        self.owned()
        today = datetime.now(timezone.utc).astimezone(JST).date().isoformat()
        path = self.root / 'daily-stats.csv'
        previous = {}
        if path.exists():
            with path.open(encoding='utf-8-sig', newline='') as stream:
                reader = csv.DictReader(stream)
                if reader.fieldnames != DAILY_COLUMNS:
                    raise IntegrityError('Daily statistics columns differ')
                for row in reader:
                    if set(row) != set(DAILY_COLUMNS) or not isinstance(row['date'], str):
                        raise IntegrityError('Invalid daily statistics row')
                    day = row['date']
                    if day in previous or datetime.fromisoformat(day).date().isoformat() != day:
                        raise IntegrityError('Invalid or duplicate daily statistics date')
                    if any(not isinstance(row[k], str) or not re.fullmatch(r'[0-9]+', row[k]) for k in DAILY_COLUMNS[1:]):
                        raise IntegrityError('Invalid daily statistics count')
                    previous[day] = {k: int(row[k]) if k != 'date' else day for k in DAILY_COLUMNS}
        runs = {}
        for run_path in sorted((self.root / 'runs').glob('*.md')):
            run = read_record(run_path)
            identifier = run['run_id']
            if identifier in runs and runs[identifier] != run:
                raise IntegrityError('Conflicting duplicate run ID')
            runs[identifier] = run
        totals = {}
        published = None
        for run in runs.values():
            if run['operation'] != 'review' or run['result'] != 'complete':
                continue
            started = datetime.fromisoformat(run['started_at'])
            if started.tzinfo is None:
                raise IntegrityError('Run start must include timezone')
            day = started.astimezone(JST).date().isoformat()
            files = run.get('audited_files')
            if files is None:
                files = [item['file'] for item in run.get('coverage', []) if item['status'] in ('一部', 'レビュー済み')]
            if not isinstance(files, list) or any(not isinstance(p, str) or not p.endswith('.md') for p in files):
                raise IntegrityError('Invalid audited_files in run')
            identifiers = run['issue_ids']
            if not isinstance(identifiers, list) or any(not isinstance(i, str) or not ID.fullmatch(i) for i in identifiers):
                raise IntegrityError('Invalid Issue IDs in run')
            if published is None:
                published = set(self.issue_files())
            if not set(identifiers).issubset(published):
                raise IntegrityError('Completed run references unpublished Issues')
            total = totals.setdefault(day, dict(audit_runs=0, audited_files=0, ids=set(), latest=None))
            total['audit_runs'] += 1
            total['audited_files'] += len(set(files))
            total['ids'].update(identifiers)
            ended = datetime.fromisoformat(run['ended_at'])
            if ended.tzinfo is None:
                raise IntegrityError('Run end must include timezone')
            key = (ended, run['run_id'])
            if total['latest'] is None or key > total['latest'][0]:
                total['latest'] = (key, run.get('daily_status_counts'))
        if set(previous) - set(totals):
            raise IntegrityError('Daily statistics references missing completed run history')
        output = []
        for day, total in sorted(totals.items()):
            if day == today:
                counts = self.status_counts()
            elif day in previous:
                counts = {k: previous[day][k] for k in DAILY_COLUMNS[4:]}
            else:
                counts = total['latest'][1]
                if counts is None:
                    raise IntegrityError('Historical Status snapshot unavailable; do not substitute current counts')
            if (set(counts) != set(DAILY_COLUMNS[4:])
                    or any(type(v) is not int or v < 0 for v in counts.values())):
                raise IntegrityError('Invalid recorded Status snapshot')
            output.append(dict(date=day, audit_runs=total['audit_runs'], audited_files=total['audited_files'],
                               new_issues=len(total['ids']), **counts))
        if not output and not path.exists():
            return
        buffer = io.StringIO(newline='')
        writer = csv.DictWriter(buffer, DAILY_COLUMNS, lineterminator='\n')
        writer.writeheader()
        writer.writerows(output)
        atomic(path, buffer.getvalue(), replace=True)

    def rebuild_state(self):
        self.owned()
        runs = [read_record(p) for p in sorted((self.root / 'runs').glob('*.md'))]
        reviews = [r for r in runs if r['operation'] == 'review']
        coverage = {}
        for run in reviews:
            if run['result'] == 'complete':
                for item in run['coverage']:
                    if item['status'] not in ('未着手', '一部', 'レビュー済み'):
                        raise IntegrityError('Invalid coverage status')
                    coverage[item['file'] + ' | ' + item['viewpoint']] = item['status']
        state = dict(review_runs=len(reviews), zero_issue_runs=sum(r['result'] == 'complete' and not r['issue_ids'] for r in reviews),
                     coverage=coverage, default_coverage='未着手', recent=runs[-20:])
        record(self.root / 'state.md', state, replace=True)

    def recover(self):
        """Explicit owner-authorized maintenance only; never delete or edit an existing Issue."""
        self.owned()
        rows = self.rows()
        known = {r['id'] for r in rows}
        files = self.issue_files()
        journals = self.journals()
        issued = [j['id'] for j in journals if j['kind'] == 'issue']
        if len(issued) != len(set(issued)):
            raise IntegrityError('Duplicate issuance journal')
        if any(not self.trusted_content(i, entry[1], journals) for i, entry in files.items()):
            raise IntegrityError('Unexpected Issue edit; recovery refused')
        for j in journals:
            if j['kind'] != 'issue':
                continue
            identifier, fields = parse(j['text'])
            if identifier != j['id'] or fields['Status'] != 'Open':
                raise IntegrityError('Invalid issuance journal')
            if identifier not in known:
                rows.append(self.row(identifier, files[identifier][1] if identifier in files else fields))
                self.save_rows(rows)
                known.add(identifier)
            if identifier not in files:
                run_path = self.root / 'runs' / (j['run_id'] + '.md')
                prior_run = read_record(run_path)
                if identifier in prior_run['issue_ids'] or prior_run['result'] == 'complete':
                    raise IntegrityError('Previously published Issue is missing; restore verified backup, never initial draft')
                atomic(self.root / 'issues' / (identifier + '.md'), j['text'])
                files = self.issue_files()
        # Reconcile published resolutions/clarifications; never apply an unpublished edit.
        for j in journals:
            if j['kind'] in ('resolve', 'append'):
                path = files.get(j['id'], (None,))[0]
                if path is None:
                    raise IntegrityError('Missing resolved Issue')
                prior_run = read_record(self.root / 'runs' / (j['run_id'] + '.md'))
                if prior_run['result'] != 'running':
                    continue
                current_fields = parse(path.read_text(encoding='utf-8'))[1]
                after_fields = parse(j['after'])[1]
                before_fields = parse(j['before'])[1]
                protected = lambda f: {k: v for k, v in f.items() if k not in ('Status', 'User comment')}
                if (protected(current_fields) == protected(after_fields)
                        and (j['kind'] == 'append' or current_fields['Status'] == 'Resolved')):
                    for row in rows:
                        if row['id'] == j['id']:
                            row.update(self.row(j['id'], current_fields))
                elif protected(current_fields) != protected(before_fields):
                    raise IntegrityError('Issue edit journal needs human reconciliation')
        # Human edits to Status/User comment are normal. Maintenance may refresh only
        # the status index; unexplained changes to other indexed fields still stop.
        for row in rows:
            if row['id'] in files:
                actual = self.row(row['id'], files[row['id']][1])
                if any(row[k] != actual[k] for k in COLUMNS if k != 'status'):
                    raise IntegrityError('Non-status registry mismatch requires human reconciliation')
                row['status'] = actual['status']
        self.save_rows(rows)
        for path in (self.root / 'runs').glob('*.md'):
            run = read_record(path)
            if run['result'] == 'running':
                run.update(result='interrupted', ended_at=now(), coverage=[],
                           issue_ids=[j['id'] for j in journals if j['kind'] == 'issue' and j['run_id'] == run['run_id']],
                           errors=run['errors'] + ['Recovered interrupted run; original end time unknown'])
                record(path, run, replace=True)
        errors = self.check()
        if errors:
            raise IntegrityError('; '.join(errors))
        self.rebuild_state()
        self.update_daily_stats()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=['check', 'recover', 'rebuild-state'])
    parser.add_argument('--root', required=True, type=Path)
    parser.add_argument('--agent', required=True, choices=['Codex', 'Claude Code'])
    parser.add_argument('--owner-authorized-maintenance', action='store_true')
    parser.add_argument('--budget-minutes', type=float, default=10)
    args = parser.parse_args()
    store = Store(args.root, args.agent, budget_minutes=args.budget_minutes)
    if args.command == 'check':
        errors = store.check()
        print('\n'.join(errors) if errors else 'OK')
        return bool(errors)
    if not args.owner_authorized_maintenance:
        parser.error('Maintenance requires explicit owner authorization')
    store.acquire()
    try:
        store.recover() if args.command == 'recover' else store.rebuild_state()
    finally:
        store.release()
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
