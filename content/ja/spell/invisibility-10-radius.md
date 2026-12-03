---
spell_id: "invisibility-10-radius"
title: "インヴィジビリティ・10フィート・レイディアス"
title_en: "Invisibility 10' Radius"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/invisibility-10-radius.md"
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
terminology_notes: "呪文名インヴィジビリティ・10フィート・レイディアス（T0672）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] インヴィジビリティ・10フィート・レイディアス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 特殊 |
| 効果範囲 | 対象と、かけた時点でその10'（3.0m）以内にいた生物 |
| セーブ | なし |
| 効果 | <span class="spell-name">インヴィジビリティ</span>と同じように見えなくなる。範囲は対象とともに移動する。 |
| 範囲から離れた場合 | 対象から10'（3.0m）より離れた生物は見えるようになる。 |

### [RoT] 持続時間

| 項目 | 内容 |
| --- | --- |
| 持続時間 | <span class="spell-name">インヴィジビリティ</span>と同じく、それぞれの生物が攻撃するか呪文を使うまで。 |

### [RoT] 離脱と中心の扱い

| 項目 | 内容 |
| --- | --- |
| 範囲への出入り | 発動時に対象だった生物も、範囲外へ出た時点でその個体の不可視が終わり、戻っても再び見えなくなることはない。発動後に初めて範囲に入る生物にも効かない。 |
| 中心 | 中心の生物が不可視を失っても、その生物が範囲の中心であり続け、範囲内のほかの対象の不可視は続く。ほかの対象にはそれぞれの終了条件を適用する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">インヴィジビリティ・10フィート・レイディアス</span>は、まわりの者もまとめて姿を消す呪文である。

術者から120フィート（36.6m）以内の生物1体が中心になる。その生物と、呪文をかけた時点でその生物から10フィート（3.0m）以内にいた生物が、すべて見えなくなる。

効果は<span class="spell-name">インヴィジビリティ</span>と同じで、それぞれの生物は、攻撃するか呪文を使うまで見えないままでいる。ただし、中心の生物から10フィート（3.0m）より離れた生物は、その時点で見えるようになる。範囲は中心の生物とともに動く。

発動時に対象だった生物も、範囲外へ出た時点でその個体の不可視が終わり、戻っても再び見えなくなることはない。発動後に初めて範囲に入る生物にも効かない。中心の生物が不可視を失っても、その生物が範囲の中心であり続け、範囲内のほかの対象の不可視は続く。ほかの対象にはそれぞれの終了条件を適用する。
