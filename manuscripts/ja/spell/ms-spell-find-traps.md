---
schema_version: ms-0.5
id: ms-spell-find-traps
type: spell
title: ファインド・トラップス
language: ja
status: generated
source_content:
  - path: content/ja/spell/find-traps.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "ContentのRSBに効果範囲の行がないため、表にも置いていない。"
  - "呪文名ファインド・トラップス（T0623）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000295（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000415の修正として（オーナーのUser commentによる）、罠の場所が放つ光の色と様子の描写を除いた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T13:53Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ファインド・トラップス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 2ターン |
| 効果範囲 | 術者から30'（9.1m）以内の罠 |
| セーブ | なし |

<span class="spell-name">ファインド・トラップス</span>は、罠の場所を知る呪文である。

2ターンの間、クレリックから30フィート（9.1m）以内にある罠の場所が光って見える。機械的な罠も魔法の罠も光る。

わかるのは場所だけである。罠の種類や解除の方法はわからない。
