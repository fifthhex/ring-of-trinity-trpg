---
schema_version: ms-0.5
id: ms-spell-quest
type: spell
title: クエスト
language: ja
status: generated
source_content:
  - path: content/ja/spell/quest.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "逆呪文リムーヴ・クエストとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "呪文名クエスト（T0646）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:09Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">クエスト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 任務を果たすまで |
| 効果範囲 | キャラクター1人 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし |

<span class="spell-name">クエスト</span>は、相手に任務を課す呪文である。

術者から30フィート（9.1m）以内のキャラクター1人が対象になる。術者は呪文をかけるときに、果たすべき任務を告げる。対象は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば任務に縛られない。

失敗した対象は、その任務を果たさなければならない。自殺に等しい任務は課せない。任務を果たすと呪文は終わる。

対象が任務への着手を拒んだ場合は取りかかるまで、途中で拒んだ場合は再開するまで呪いを受ける。呪いの種類はGMが決める。

この呪文の逆呪文は<span class="spell-name">リムーヴ・クエスト</span>である。
