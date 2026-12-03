---
spell_id: "magic-missile"
title: "マジック・ミサイル"
title_en: "Magic Missile"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/magic-missile.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名マジック・ミサイル（T0651）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] マジック・ミサイル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 150'（45.7m） |
| 持続時間 | 1ターン |
| 効果範囲 | 見えている目標 |
| セーブ | なし |
| ダメージ | 矢1本につき1d6＋1点。見えている目標に自動的に命中する。 |
| 矢の本数 | 術者が5レベル上がるごとに2本増える（下記[RoT]）。 |
| 目標 | 1体にまとめても、別々の目標に分けてもよい。 |

### [RoT] 矢の本数と持続時間

| 項目 | 内容 |
| --- | --- |
| 矢の本数 | 術者レベル1〜5は1本、6〜10は3本、11〜15は5本。以後、5レベルごとに2本増える。 |
| 持続時間の扱い | 矢は呪文をかけたときにすべて放つ。持続時間の間に追加の矢は放てない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">マジック・ミサイル</span>は、魔法の光の矢を放つ呪文である。

術者は、150フィート（45.7m）以内の見えている目標に矢を放つ。矢は必ず命中し、1本につき1d6＋1点のダメージを与える。

矢の本数は術者レベルで決まる。1〜5レベルでは1本、6〜10レベルでは3本、11〜15レベルでは5本で、その後も5レベルごとに2本ずつ増える。矢は呪文をかけたときにすべて放ち、1体に集めても、何体かに分けてもよい。
