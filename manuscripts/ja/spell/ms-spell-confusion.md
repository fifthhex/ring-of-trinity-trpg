---
schema_version: ms-0.5
id: ms-spell-confusion
type: spell
title: コンフュージョン
language: ja
status: generated
source_content:
  - path: content/ja/spell/confusion.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - 対象の数（最大3d6体）と選び方はRSBで[RoT]のため、[RoT]の節に分けた。表の効果範囲からは「数は下記[RoT]」の注記を除いた。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名コンフュージョン（T0677）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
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

## [互換] <span class="spell-name">コンフュージョン</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 12ラウンド |
| 効果範囲 | 直径60'（18.3m）の範囲の生物 |
| セーブ | HD2+1以上の生物だけ。毎ラウンド<span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">コンフュージョン</span>は、生物の判断を狂わせる呪文である。

術者は、120フィート（36.6m）以内に直径60フィート（18.3m）の範囲を選ぶ。選ばれた生物が、12ラウンドの間対象になる。

HD2+1未満の対象は、セーブなしで混乱する。HD2+1以上の対象は、毎ラウンド<span class="saving-throw">【呪文】</span>セーブを行い、失敗したラウンドだけ混乱する。

混乱した生物は、そのラウンドの行動を2d6で決める。2〜5なら術者の側に攻撃をしかけ、6〜8なら何もせず、9〜12なら自分の側の者がいればそれに攻撃をしかける。

## [RoT] 対象の数

対象は最大3d6体である。発動時に範囲内の候補を確定して3d6を振る。出目と候補数の小さい方の数だけ、術者が候補から選ぶ。余った枠は失われる。セーブの成否で対象は入れ替えない。
