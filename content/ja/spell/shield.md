---
spell_id: "shield"
title: "シールド"
title_en: "Shield"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/shield.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/decisions/2026-11-06-ascending-ac.md（上昇型AC）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名シールド（T0654）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] シールド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 2ターン |
| 効果範囲 | 術者 |
| セーブ | なし |
| 効果 | 術者を囲む魔法の障壁。術者とともに移動する。 |
| AC | B/XのAC：飛び道具に対して2、その他の攻撃に対して4 |

### [RoT] ACの扱い

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 飛び道具に対して17、その他の攻撃に対して15 |
| 元のACのほうがよい場合 | よいほうのACを使う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">シールド</span>は、術者の身を守る障壁を作る呪文である。障壁は術者自身にしか張れず、術者が動けば一緒に動く。

2ターンの間、術者の上昇型ACは、飛び道具に対しては17、その他の攻撃に対しては15になる。術者のもとのACがこれよりよければ、もとのACを使う。
