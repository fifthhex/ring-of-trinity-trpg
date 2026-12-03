---
schema_version: ms-0.5
id: ms-spell-remove-curse
type: spell
title: リムーヴ・カース
language: ja
status: generated
source_content:
  - path: content/ja/spell/remove-curse.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの表はクレリックとマジック・ユーザーの値が同じ1表のため、クラス・レベルの行に両クラスを並べた形のまま残した。"
  - "逆呪文カースとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名リムーヴ・カース（T0634）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T11:26Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">リムーヴ・カース</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた1体 |
| セーブ | なし |

<span class="spell-name">リムーヴ・カース</span>は、呪いを解く呪文である。

術者はキャラクターに触れて呪文をかける。そのキャラクターにかかっている呪いを1つ取り除くか、そのキャラクターを呪われた魔法の品から解放する。

1回で解ける呪いは1つだけである。

この呪文の逆呪文は<span class="spell-name">カース</span>である。
