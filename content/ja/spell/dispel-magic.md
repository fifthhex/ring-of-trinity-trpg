---
spell_id: "dispel-magic"
title: "ディスペル・マジック"
title_en: "Dispel Magic"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/dispel-magic.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Basic
    printed: B43
    pdf: 45
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ディスペル・マジック（T0667）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ディスペル・マジック

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続 |
| 効果範囲 | 20'×20'×20'（6.1m×6.1m×6.1m）の立方体 |
| セーブ | なし |
| 通常の解除対象 | 効果範囲内にある、マジック・ユーザー（エルフを含む）とクレリックの呪文の効果。魔法の品には影響しない。 |
| 元の術者のレベルが高い場合 | 通常の解除対象は、レベル差1につき5%の確率で取り除けない。 |

### [RoT] タランテラの踊りの解除

| 項目 | 内容 |
| --- | --- |
| 効果 | 効果範囲内にいる者のタランテラの踊りは、レベルを比べずに止まる。噛みつきで失ったHPは回復しない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ディスペル・マジック</span>は、呪文の効果を打ち消す呪文である。

術者は、120フィート（36.6m）以内に20×20×20フィート（6.1m×6.1m×6.1m）の立方体の範囲を選ぶ。範囲内では、マジック・ユーザー（エルフを含む）やクレリックがかけた呪文の効果を取り除ける。魔法の品の力は消えない。

通常の呪文の解除では、ディスペル・マジックの術者と元の術者のレベルを比べる。術者と同じかそれより低いレベルの者がかけた効果は、必ず消える。術者より高いレベルの者がかけた効果は、レベル差1につき5%の確率で消えずに残る。たとえば6レベルの術者が9レベルの者の効果を消そうとすると、15%の確率で残る。

効果範囲内にいる者のタランテラの踊りは、レベルを比べずに止まる。噛みつきで失ったHPは回復しない。
