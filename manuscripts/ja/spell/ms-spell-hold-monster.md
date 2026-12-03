---
schema_version: ms-0.5
id: ms-spell-hold-monster
type: spell
title: ホールド・モンスター
language: ja
status: generated
source_content:
  - path: content/ja/spell/hold-monster.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "集団を狙う場合の対象の選び方はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "RSBに効果範囲とは別にある対象の行（アンデッド以外のすべての生物）と、1体・集団ごとのセーブの行は、表のセーブの行と本文にまとめた。値は変えていない。"
  - "ホールド・パーソンとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ホールド・モンスター（T0692）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] <span class="spell-name">ホールド・モンスター</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン+術者レベル1につき1ターン |
| 効果範囲 | モンスター1体、または集団の1d4体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。1体に向けた場合は-2。成功すると効果なし |

<span class="spell-name">ホールド・モンスター</span>は、どんな生物でも麻痺させる呪文である。働きは<span class="spell-name">ホールド・パーソン</span>と同じだが、アンデッド以外のあらゆる生物が対象になる。

術者は、120フィート（36.6m）以内のモンスター1体を狙うか、集団を狙うかを選ぶ。1体を狙った場合、その相手は<span class="saving-throw">【呪文】</span>セーブに-2の修正を受ける。集団を狙った場合は、そのうち1d4体に効き、セーブに修正はない。セーブに失敗した対象は麻痺する。

効果は、6ターンに術者レベルと同じターン数を足した時間続く。

## [RoT] 集団を狙う場合の対象の選び方

術者は集団を先に指定し、対象にできない個体を除く。1d4を振り、出目と候補の数の小さい方の数だけ、集団の候補から術者が選ぶ。選ばれた個体だけがセーブを行い、成功した個体の代わりは選ばない。
