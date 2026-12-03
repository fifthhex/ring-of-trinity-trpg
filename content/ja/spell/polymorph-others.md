---
spell_id: "polymorph-others"
title: "ポリモーフ・アザーズ"
title_en: "Polymorph Others"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/polymorph-others.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ポリモーフ・アザーズ（T0682）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ポリモーフ・アザーズ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 解除されるか、対象が死ぬまで |
| 効果範囲 | 生きている生物1体 |
| セーブ | 望まない対象だけ（種別は下記[RoT]）。成功すると効果なし。 |
| 変身の条件 | 新しい姿のHDは元のHDの2倍以下。超える場合は失敗する。HPは変わらない。 |
| 変身後 | 新しい生物そのものになる。特殊能力をすべて得て、その性質と行動も身につける。 |
| 制限 | 特定の個人の複製は作れない。 |

### [RoT] セーブの種別と変身後の値

| 項目 | 内容 |
| --- | --- |
| セーブ | <span class="saving-throw">【石化】</span>セーブ |
| 変身後の値 | AC、移動、通常攻撃の命中とダメージ、セーブは変身先の値を使う。HPは変わらない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ポリモーフ・アザーズ</span>は、他の生物を別の生物に作り変える呪文である。

術者から60フィート（18.3m）以内の、生きている生物1体が対象になる。望まない対象は<span class="saving-throw">【石化】</span>セーブを行い、成功すれば変わらない。

変える先の生物のHDは、もとのHDの2倍までである。それを超える生物を選ぶと、呪文は失敗する。特定の個人そっくりに変えることもできない。

対象は、新しい生物そのものになる。その生物の特殊能力をすべて持ち、考え方やふるまいもその生物のものになる。HPは変わらない。AC、移動、通常攻撃の命中とダメージ、セーブは、変身先の生物の値を使う。<span class="spell-name">ポリモーフ・セルフ</span>と違い、姿だけを借りるのではない点に注意する。

効果は、解除されるか、対象が死ぬまで続く。
