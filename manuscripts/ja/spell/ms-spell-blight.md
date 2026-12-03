---
schema_version: ms-0.5
id: ms-spell-blight
type: spell
title: ブライト
language: ja
status: generated
source_content:
  - path: content/ja/spell/blight.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - かけられる相手の条件はRSBで[RoT]のため、対象の説明を[RoT]の節にまとめた（ブレスの試作と同じ扱い）。
  - 通常呪文ブレスとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - 呪文名ブライト（T0714）は用語集でdraftであり、表記の承認を確認していない。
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

## [互換] <span class="spell-name">ブライト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 6ターン |
| 効果範囲 | 20'×20'（6.1m×6.1m）の範囲 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">ブライト</span>は、敵の力をそぐ呪文である。

術者は、射程60フィート（18.3m）以内に20×20フィート（6.1m×6.1m）の範囲を選ぶ。

対象は<span class="saving-throw">【呪文】</span>セーブを行う。失敗した敵は6ターンの間、モラールに-1、命中ロールとダメージに-1の修正を受ける。

この呪文は<span class="spell-name">ブレス</span>の逆呪文である。

## [RoT] 対象

その時点で範囲内にいる敵のうち、まだ近接戦闘に入っていない者が対象になる。<span class="spell-name">ブレス</span>と同じく、近接戦闘に入っている敵にはかけられない。
