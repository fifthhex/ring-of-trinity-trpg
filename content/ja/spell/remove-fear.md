---
spell_id: "remove-fear"
title: "リムーヴ・フィアー"
title_en: "Remove Fear"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 1
reverse_spell: "cause-fear"
reverse_of: null
source_md: "references/bx-source-spell/remove-fear.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B16
    pdf: 18
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
terminology_notes: "呪文名リムーヴ・フィアー（T0620）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] リムーヴ・フィアー

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 0'（接触） |
| 持続時間 | 2ターン |
| 効果範囲 | 触れた生物1体 |
| 効果 | 対象を落ち着かせ、恐怖をすべて取り除く。 |
| 魔法の恐怖 | 魔法の恐怖で逃げている対象は<span class="saving-throw">【呪文】</span>セーブを行う。クレリックのレベルに等しいボーナスを加える。 |

### [RoT] 接触だけで取り除ける恐怖

| 項目 | 内容 |
| --- | --- |
| 魔法によらない恐怖 | 接触で取り除く。セーブは不要。 |
| 魔法の恐怖で逃げていない対象 | 接触で取り除く。セーブは不要。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">リムーヴ・フィアー</span>は、恐怖を取り除く呪文である。

術者が生物1体に触れて呪文をかけると、その生物は落ち着きを取り戻す。魔法によらない恐怖は、それだけで消える。魔法による恐怖も、対象が逃げていなければ、触れたときに消える。

魔法による恐怖で逃げている生物は、<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば恐怖が消える。このセーブには、クレリックのレベルと同じ値のボーナスが付く。

この呪文の逆呪文は<span class="spell-name">コーズ・フィアー</span>である。
