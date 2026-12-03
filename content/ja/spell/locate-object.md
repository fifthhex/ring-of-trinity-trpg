---
spell_id: "locate-object"
title: "ロケイト・オブジェクト"
title_en: "Locate Object"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/locate-object.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X12
    pdf: 14
  - book: Basic
    printed: B17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ロケイト・オブジェクト（T0633）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ロケイト・オブジェクト（クレリック）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン |
| 効果範囲 | 射程内で最も近い目的の物体 |
| セーブ | なし |

### [互換] ロケイト・オブジェクト（マジック・ユーザー）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 60'（18.3m）＋術者レベル1につき10'（3.0m） |
| 持続時間 | 2ターン |
| 効果範囲 | 射程内で最も近い目的の物体 |
| セーブ | なし |

### [互換] 探し方

| 項目 | 内容 |
| --- | --- |
| 条件 | 探す物体を正確に知っている必要がある。クレリック版で探すには、物の大きさ、形、色といった外見を正確に知っている必要がある。 |
| 探せるもの | 特定の物体のほか、一般的な種類の物体。生物は探せない。 |
| 結果 | 最も近い目的の物体の方向がわかる。距離はわからない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ロケイト・オブジェクト</span>は、探している物のある方角を知る呪文である。

術者は、探したい物を思い浮かべる。特定の品でも、ある種類の物でもよい。ただし、どんな物かを正確に知っていなければ効果はない。クレリックの場合は、大きさ、形、色などの見た目まで正確に知っている必要がある。生物は探せない。

射程内に目的の物があれば、いちばん近いものの方角がわかる。距離はわからない。

射程と持続時間はクラスによって違う。クレリックの場合は射程120フィート（36.6m）・6ターンである。マジック・ユーザーの場合は2ターンで、射程は60フィート（18.3m）に術者レベル1につき10フィート（3.0m）を足したものになる。たとえば6レベルなら120フィート（36.6m）である。
