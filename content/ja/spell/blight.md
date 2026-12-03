---
spell_id: "blight"
title: "ブライト"
title_en: "Blight"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 2
reverse_spell: null
reverse_of: "bless"
source_md: "references/bx-source-spell/bless.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名ブライト（T0714）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ブライト

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 6ターン |
| 効果範囲 | 20'×20'（6.1m×6.1m）の範囲 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |
| 効果 | セーブに失敗した敵は、モラールに－1、命中ロールとダメージに－1。 |

### [RoT] かけられる相手

| 項目 | 内容 |
| --- | --- |
| 条件 | <span class="spell-name">ブレス</span>と同じく、まだ近接戦闘に入っていない敵にだけかけられる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ブライト</span>は、敵の力をそぐ呪文である。

術者は、射程60フィート（18.3m）以内に20×20フィート（6.1m×6.1m）の範囲を選ぶ。その時点で範囲内にいる敵のうち、まだ近接戦闘に入っていない者が対象になる。

対象は<span class="saving-throw">【呪文】</span>セーブを行う。失敗した敵は6ターンの間、モラールに－1、命中ロールとダメージに－1の修正を受ける。

この呪文は<span class="spell-name">ブレス</span>の逆呪文である。
