---
spell_id: "remove-geas"
title: "リムーヴ・ギアス"
title_en: "Remove Geas"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: null
reverse_of: "geas"
source_md: "references/bx-source-spell/geas.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名リムーヴ・ギアス（T0724）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] リムーヴ・ギアス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 30'（9.1m） |
| 効果範囲 | キャラクター1人 |
| セーブ | なし |
| 効果 | 望まない<span class="spell-name">ギアス</span>とその効果を取り除く。 |
| 術者のレベルが低い場合 | <span class="spell-name">ギアス</span>の術者よりレベルが低ければ、その差1レベルにつき5%の確率で失敗する。 |

### [RoT] 持続時間

| 項目 | 内容 |
| --- | --- |
| 持続時間 | 瞬時 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">リムーヴ・ギアス</span>は、<span class="spell-name">ギアス</span>の縛りを解く呪文である。

術者から30フィート（9.1m）以内のキャラクター1人から、望まない<span class="spell-name">ギアス</span>と、それによる罰を取り除く。

術者のレベルが、<span class="spell-name">ギアス</span>をかけた者と同じかそれより高ければ、必ず成功する。低い場合は、1レベル低いごとに5%の確率で失敗する。

この呪文は<span class="spell-name">ギアス</span>の逆呪文である。
