---
spell_id: "sleep"
title: "スリープ"
title_en: "Sleep"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/sleep.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名スリープ（T0655）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] スリープ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 4d4ターン |
| 効果範囲 | 合計HDが2d8の出目以下になるだけの生物か、HD4＋1の生物1体 |
| セーブ | なし |
| 対象のHD | HD4＋1以下の生物だけ。HD4＋1の生物は1体だけ眠る。アンデッドは眠らない。 |
| 眠る順 | HDの低い生物から。HDの端数の＋は無視する。HD1未満はHD1として数える。 |
| 眠った生物 | 力ずくで起こせる。刃のある武器の一撃で、HPにかかわらず殺せる。 |

### [RoT] HD4＋1の生物

| 項目 | 内容 |
| --- | --- |
| 扱い | 術者がHD4＋1の生物を対象に選んだ場合、その1体だけが眠り、他の生物には効かない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">スリープ</span>は、生物を眠らせる呪文である。

術者は、240フィート（73.2m）以内の生物の集団を対象に選ぶ。GMは2d8を振る。出た数がHDの合計の上限になり、HDの低い生物から順に、合計がこの上限を超えない範囲で眠る。HDの端数の＋は無視し、HD1未満の生物はHD1として数える。上限を超える生物は、1体まるごと眠らないままになる。

HD4＋1を超える生物と、アンデッドは眠らない。HD4＋1の生物を対象に選んだ場合は、その1体だけが眠り、他の生物には効かない。

眠りは4d4ターン続く。揺さぶるなど力ずくで起こすことはできる。眠った生物なら、残りHPがいくつでも、刃のついた武器による一撃で殺せる。
