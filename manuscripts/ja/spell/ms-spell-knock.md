---
schema_version: ms-0.5
id: ms-spell-knock
type: spell
title: ノック
language: ja
status: generated
source_content:
  - path: content/ja/spell/knock.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "1回の呪文で開けられる数（1つ）はRSBで[RoT]のため、[RoT]の節に分けた。[互換]の本文からは数を外した。"
  - "ContentのRSBに効果範囲の行がないため、表にも置いていない。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ノック（T0660）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000303（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000419の修正として（オーナーのUser commentによる）、開く対象の例示を、閉ざされ方の種類で示す文に書き直した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000424の修正として（オーナーのUser commentによる）、Content MDのRSBの開けられるものの行を、閉ざされ方の種類による整理に改めた（原稿本文はISS-000419で同じ整理にしてある）。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T15:05Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ノック</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 1ラウンド |
| 効果範囲 | 閉ざされたもの（数は[RoT]の節で定める） |
| セーブ | なし |

<span class="spell-name">ノック</span>は、閉ざされたものを開ける呪文である。

術者から60フィート（18.3m）以内にある、閉ざされたものが開く。鍵や閂がかかっていても、引っかかって動かなくても、<span class="spell-name">ホールド・ポータル</span>や<span class="spell-name">ウィザード・ロック</span>で閉じられていても開く。隠し扉も開けられるが、その存在がわかっている場合に限る。

## [RoT] 開けられる数

1回の呪文で開けられるのは1つである。
