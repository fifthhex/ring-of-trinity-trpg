---
spell_id: "wall-of-ice"
title: "ウォール・オヴ・アイス"
title_en: "Wall of Ice"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/wall-of-ice.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ウォール・オヴ・アイス（T0685）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ウォール・オヴ・アイス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 12ターン |
| 効果範囲 | 高さ20'（6.1m）・長さ60'（18.3m）の壁、または術者が望む形 |
| セーブ | なし |
| 突破 | HD4未満は突破できない。HD4以上が突破した場合、1d6点のダメージを受ける。突破した生物が火を使う生物なら、代わりに2d6点。 |
| 制限 | 地面などの支えの上に置く。他の物体がある場所には作れない。 |

### [RoT] 大きさの補足

| 項目 | 内容 |
| --- | --- |
| 他の形の上限 | 高さ20'（6.1m）・長さ60'（18.3m）と同じ1,200ft2（111.5m2）まで |
| 厚さ | 定めない。壁の突破は上記の条件だけで判定する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ウォール・オヴ・アイス</span>は、氷の壁を作る呪文である。

術者は、120フィート（36.6m）以内に、高さ20フィート（6.1m）・長さ60フィート（18.3m）の半透明の氷の壁を作る。同じ1,200平方フィート（111.5m2）までなら、ほかの形にもできる。壁は地面などの上に立てる必要があり、他の物がある場所には作れない。効果は12ターン続く。

HD4未満の生物は、壁を破れない。HD4以上の生物は破って通れるが、1d6点のダメージを受ける。このとき、通り抜けた生物が火を使うなら、1d6点に代えて2d6点のダメージを受ける。
