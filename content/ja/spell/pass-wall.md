---
spell_id: "pass-wall"
title: "パス・ウォール"
title_en: "Pass-Wall"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/pass-wall.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名パス・ウォール（T0694）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] パス・ウォール

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 3ターン |
| 効果範囲 | 直径5'（1.5m）・深さ10'（3.0m）までの穴 |
| セーブ | なし |
| 効果 | 固い岩や石に穴を開ける。岩盤などを貫通しなくても穴はできる。呪文が終わると穴は閉じる。 |

### [RoT] 穴が閉じるとき

| 項目 | 内容 |
| --- | --- |
| 中にいる生物 | 害を受けず、最も近い出口の外へ押し出される。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">パス・ウォール</span>は、固い岩や石に穴を開ける呪文である。

術者から30フィート（9.1m）以内の固い岩や石に、直径5フィート（1.5m）、奥行き10フィート（3.0m）までの穴が開く。岩盤にも使える。奥行きが足りず反対側まで貫通しない場合も、穴は開く。穴は3ターンたつと閉じる。

穴が閉じるときに中にいた生物は、傷つかずに近いほうの出口から外へ押し出される。
