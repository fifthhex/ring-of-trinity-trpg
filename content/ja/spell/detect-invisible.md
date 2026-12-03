---
spell_id: "detect-invisible"
title: "ディテクト・インヴィジブル"
title_en: "Detect Invisible"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "ROT"
classes:
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
adoption_basis: "B/Xの2レベル呪文表に名前があり、個別の本文がないため、呪文全体を[RoT]とする。2026-11-20のオーナー承認に基づき、射程・持続時間・術者だけに見える効果をBECMIのDetect Invisibleに合わせる。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/decisions/2026-11-20-detect-invisible.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ディテクト・インヴィジブル（T0657）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [RoT] ディテクト・インヴィジブル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 術者レベルにつき10'（3.0m） |
| 持続時間 | 6ターン |
| 対象 | 術者自身 |
| セーブ | なし |
| 効果 | 術者に、射程内の不可視の生物や物体が見える。 |
| 制限 | 不可視そのものは解除されない。 |

<!-- section: rules -->

## 基本ルール

6ターンの間、術者は射程内の不可視の生物や物体を見ることができる。射程は術者レベルにつき10フィート（3.0m）である。4レベルの術者なら、射程は40フィート（12.2m）になる。

この呪文によって見えるのは術者だけであり、不可視そのものは解除されない。
