---
spell_id: "cure-serious-wounds"
title: "キュア・シリアス・ウーンズ"
title_en: "Cure Serious Wounds"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 4
reverse_spell: "cause-serious-wounds"
reverse_of: null
source_md: "references/bx-source-spell/cure-serious-wounds.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名キュア・シリアス・ウーンズ（T0637）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] キュア・シリアス・ウーンズ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた生きている生物1体 |
| セーブ | なし |
| 回復 | 2d6＋2点のダメージを回復する。 |

### [RoT] 回復の上限

| 項目 | 内容 |
| --- | --- |
| 上限 | <span class="spell-name">キュア・ライト・ウーンズ</span>と同じく、最大HPは超えない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">キュア・シリアス・ウーンズ</span>は、深い傷を癒やす呪文である。

術者は、生きている生物1体に触れて呪文をかける。対象は2d6＋2点のダメージを回復する。最大HPを超える分は失われる。

この呪文の逆呪文は<span class="spell-name">コーズ・シリアス・ウーンズ</span>である。
