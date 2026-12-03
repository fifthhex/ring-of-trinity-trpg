---
schema_version: ms-0.5
id: ms-spell-sleep
type: spell
title: スリープ
language: ja
status: generated
source_content:
  - path: content/ja/spell/sleep.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "HD4＋1の生物を選んだ場合に他の生物に効かない扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名スリープ（T0655）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "2026-11-26のオーナーの決定（日本語記述ガイド§7.1に追記）により、記号として使う全角の＋（ダメージと効果の併記、財宝タイプの組み合わせ、記号そのものを指す文）を半角の+にした。Issueは起票していない。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000422の修正として（オーナーのUser commentによる）、眠る数の計算例を除いた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">スリープ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 4d4ターン |
| 効果範囲 | 合計HDが2d8の出目以下になるだけの生物か、HD4+1の生物1体 |
| セーブ | なし |

<span class="spell-name">スリープ</span>は、生物を眠らせる呪文である。

術者は、240フィート（73.2m）以内の生物の集団を対象に選ぶ。GMは2d8を振る。出た数がHDの合計の上限になり、HDの低い生物から順に、合計がこの上限を超えない範囲で眠る。HDの端数の+は無視し、HD1未満の生物はHD1として数える。上限を超える生物は、1体まるごと眠らないままになる。

HD4+1を超える生物と、アンデッドは眠らない。HD4+1の生物は、1体だけが眠る。

眠りは4d4ターン続く。揺さぶるなど力ずくで起こすことはできる。眠った生物なら、残りHPがいくつでも、刃のついた武器による一撃で殺せる。

## [RoT] HD4+1の生物

術者がHD4+1の生物を対象に選んだ場合は、その1体だけが眠り、他の生物には効かない。
