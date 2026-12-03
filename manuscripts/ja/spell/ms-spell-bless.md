---
schema_version: ms-0.5
id: ms-spell-bless
type: spell
title: ブレス
language: ja
status: generated
source_content:
  - path: content/ja/spell/bless.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 試作（2026-11-25、Claude Code、prompts/content-to-manuscript-spell-monster.md）。この試作をもとに、個別呪文の原稿形式（IMP-08）を2026-11-25にオーナーが承認した。
  - ContentのRSB「[RoT] 効果範囲と対象条件」にある、Expert X12の記載を採るという採用の経緯を本文から除いた。採用の根拠はContentのadoption_basisにある。範囲・対象の条件と、遠隔戦闘にだけ参加している味方を含むことは[RoT]の節に残した。
  - 逆呪文ブライトとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - 呪文名ブレス（T0622）は用語集でdraftであり、表記の承認を確認していない。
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

## [互換] <span class="spell-name">ブレス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 6ターン |
| 効果範囲 | 20'×20'（6.1m×6.1m）の範囲 |
| セーブ | なし |

<span class="spell-name">ブレス</span>は、味方を力づける呪文である。

術者は、射程60フィート（18.3m）以内に20×20フィート（6.1m×6.1m）の範囲を選ぶ。

対象は6ターンの間、モラールに+1、命中ロールとダメージに+1を得る。

GMが認めれば、祝福や清めの儀式の一部として使ってもよい。

この呪文の逆呪文は<span class="spell-name">ブライト</span>である。

## [RoT] 対象

発動時に範囲内にいる味方のうち、まだ近接戦闘に入っていない者すべてが対象になる。遠隔戦闘にだけ参加している味方も対象にできる。
