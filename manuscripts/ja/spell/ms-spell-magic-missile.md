---
schema_version: ms-0.5
id: ms-spell-magic-missile
type: spell
title: マジック・ミサイル
language: ja
status: generated
source_content:
  - path: content/ja/spell/magic-missile.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "矢の本数のレベル区分と、矢を呪文をかけたときにすべて放つ扱いはRSBで[RoT]のため、[RoT]の節に分けた。[互換]の本文では「5レベル上がるごとに2本増える」だけを記した。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名マジック・ミサイル（T0651）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T08:48Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">マジック・ミサイル</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 150'（45.7m） |
| 持続時間 | 1ターン |
| 効果範囲 | 見えている目標 |
| セーブ | なし |

<span class="spell-name">マジック・ミサイル</span>は、魔法の光の矢を放つ呪文である。

術者は、150フィート（45.7m）以内の見えている目標に矢を放つ。矢は必ず命中し、1本につき1d6+1点のダメージを与える。

矢の本数は、術者が5レベル上がるごとに2本増える。矢は1体に集めても、何体かに分けてもよい。

## [RoT] 矢の本数と放つとき

矢の本数は、術者レベル1〜5では1本、6〜10では3本、11〜15では5本である。その後も5レベルごとに2本ずつ増える。

矢は呪文をかけたときにすべて放つ。持続時間の間に、追加の矢を放つことはできない。
