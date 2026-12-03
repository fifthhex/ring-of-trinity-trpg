---
spell_id: "remove-quest"
title: "リムーヴ・クエスト"
title_en: "Remove Quest"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 5
reverse_spell: null
reverse_of: "quest"
source_md: "references/bx-source-spell/quest.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名リムーヴ・クエスト（T0720）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] リムーヴ・クエスト

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 30'（9.1m） |
| 効果範囲 | キャラクター1人 |
| セーブ | なし |
| 効果 | 望まない<span class="spell-name">クエスト</span>と、任務に関係する呪いを解く。これらを解くには、この呪文が必要である。 |
| 術者のレベルが低い場合 | 術者のレベルが<span class="spell-name">クエスト</span>の術者に1足りないごとに、成功率は5%ずつ下がる。 |

### [RoT] 持続時間と成功率

| 項目 | 内容 |
| --- | --- |
| 持続時間 | 瞬時 |
| 基本の成功率 | 術者のレベルが、<span class="spell-name">クエスト</span>をかけたクレリックと同じかそれより高ければ100%。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">リムーヴ・クエスト</span>は、<span class="spell-name">クエスト</span>を解く呪文である。望まない任務と、任務を拒んだことによる呪いは、この呪文でしか解けない。

術者のレベルが、<span class="spell-name">クエスト</span>をかけたクレリックと同じかそれより高ければ、必ず成功する。低い場合は、1レベル低いごとに成功率が5%下がる。

この呪文は<span class="spell-name">クエスト</span>の逆呪文である。
