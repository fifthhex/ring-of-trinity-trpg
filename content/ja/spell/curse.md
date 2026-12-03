---
spell_id: "curse"
title: "カース"
title_en: "Curse"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: "remove-curse"
source_md: "references/bx-source-spell/remove-curse.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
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
terminology_notes: "呪文名カース（T0717）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] カース

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた1体 |
| セーブ | あり（下記[RoT]）。成功すると効果なし。 |
| 効果 | 対象に不運や不利を与える。内容は術者が決める。 |
| 強さの目安 | 命中ロール－4を与える程度。強すぎる呪いはGMが術者に跳ね返してよい。 |
| 重ねがけ | 異なる形で不利を与える呪いなら、何度でも重ねられる。 |

### [RoT] セーブの種別

| 項目 | 内容 |
| --- | --- |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">カース</span>は、相手に呪いをかける呪文である。

術者は相手に触れて呪文をかける。相手は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば呪いを受けない。

呪いの内容は術者が決める。強さの目安は、命中ロールに－4を与える程度である。GMは、強すぎると判断した呪いを術者自身に返してもよい。

同じ相手に何度でも呪いをかけられる。ただし、それぞれ違う形で不利を与えるものでなければならない。

この呪文は<span class="spell-name">リムーヴ・カース</span>の逆呪文である。
