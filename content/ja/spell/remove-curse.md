---
spell_id: "remove-curse"
title: "リムーヴ・カース"
title_en: "Remove Curse"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: "curse"
reverse_of: null
source_md: "references/bx-source-spell/remove-curse.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名リムーヴ・カース（T0634）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] リムーヴ・カース

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた1体 |
| セーブ | なし |
| 効果 | キャラクターにかけられた呪いを1つ取り除く。または、呪われた魔法の品からキャラクターを解放する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">リムーヴ・カース</span>は、呪いを解く呪文である。

術者はキャラクターに触れて呪文をかける。そのキャラクターにかかっている呪いを1つ取り除くか、そのキャラクターを呪われた魔法の品から解放する。

1回で解ける呪いは1つだけである。

この呪文の逆呪文は<span class="spell-name">カース</span>である。
