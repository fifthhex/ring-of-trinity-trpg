---
spell_id: "polymorph-self"
title: "ポリモーフ・セルフ"
title_en: "Polymorph Self"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/polymorph-self.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ポリモーフ・セルフ（T0683）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ポリモーフ・セルフ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 6ターン＋術者レベル1につき1ターン |
| 効果範囲 | 術者 |
| セーブ | なし |
| 変身の上限 | HDが術者以下の生きている生物 |
| 変わらないもの | HP、命中ロール、セーブ |
| 得るもの | 新しい姿の肉体的な能力。特殊能力と特殊な耐性は得ない。 |
| 制限 | 変身中は自分の呪文を使えない。特定の個人の姿にはなれない。 |
| 終了 | 持続時間が終わるか、解除されるか、術者が殺される。 |

### [RoT] HDの比較と変身後の値

| 項目 | 内容 |
| --- | --- |
| 比較の方法 | 変身先のHDを、[HD・固定HPの成長表（RL-CLS-007）](../rules/cls/rl-cls-007.md)で求めた術者の累積HDと比べる。10レベル以降に得る固定HPはHDに数えない。 |
| 変身後の値 | AC、移動、噛みつきなどの通常攻撃のダメージは変身先の値を使う。特殊能力による修正や追加ダメージは適用しない。HP、命中ロール、セーブは術者の値を使う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ポリモーフ・セルフ</span>は、術者が別の生物の体を借りる呪文である。

術者は、自分の累積HD以下のHDを持つ、生きている生物の姿になれる。10レベル以降に得る固定HPはHDに数えない。特定の個人そっくりにはなれない。

新しい姿の体が持つ力（力の強さ、翼で飛ぶこと、泳ぐことなど）は使えるが、その生物の特殊能力や特別な耐性は得られない。AC、移動、噛みつきなどの通常攻撃のダメージは変身先の値を使う。特殊能力による修正や追加ダメージは適用しない。HP、命中ロール、セーブはもとのままである。変身している間、術者は自分の呪文を使えない。

効果は、6ターンに術者レベルと同じターン数を足した時間続く。それより前に解除されるか、術者が殺されると終わる。
