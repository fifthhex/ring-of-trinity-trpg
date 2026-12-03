---
spell_id: "knock"
title: "ノック"
title_en: "Knock"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/knock.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ノック（T0660）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ノック

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 1ラウンド |
| セーブ | なし |
| 開けられるもの | 鍵・閂・引っかかりで閉ざされたもの、<span class="spell-name">ホールド・ポータル</span>や<span class="spell-name">ウィザード・ロック</span>で閉じられたもの。隠し扉は、存在がわかっている場合に限る。 |

### [RoT] 開けられる数

| 項目 | 内容 |
| --- | --- |
| 数 | 1回の呪文で1つ |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ノック</span>は、閉ざされたものを開ける呪文である。

術者から60フィート（18.3m）以内にある、閉ざされたもの1つが開く。鍵や閂がかかっていても、引っかかって動かなくても、<span class="spell-name">ホールド・ポータル</span>や<span class="spell-name">ウィザード・ロック</span>で閉じられていても開く。隠し扉も開けられるが、その存在がわかっている場合に限る。
