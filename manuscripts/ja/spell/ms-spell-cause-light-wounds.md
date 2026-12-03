---
schema_version: ms-0.5
id: ms-spell-cause-light-wounds
type: spell
title: コーズ・ライト・ウーンズ
language: ja
status: generated
source_content:
  - path: content/ja/spell/cause-light-wounds.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - ダメージのダイス（1d6＋1）はRSBで[RoT]のため、[RoT]の節に分けた。[互換]の本文には2〜7点の範囲を残した。
  - 射程は、2026-11-26のオーナーの指示により、ほかの呪文と同じ「0'（接触）」にそろえた。
  - 通常呪文キュア・ライト・ウーンズとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - 呪文名コーズ・ライト・ウーンズ（T0711）は用語集でdraftであり、表記の承認を確認していない。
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

## [互換] <span class="spell-name">コーズ・ライト・ウーンズ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた生物1体 |
| セーブ | なし |

<span class="spell-name">コーズ・ライト・ウーンズ</span>は、触れた相手を傷つける呪文である。

術者は、通常の戦闘と同じように命中ロールを行う。命中すれば、相手に2〜7点のダメージを与える。

この呪文は<span class="spell-name">キュア・ライト・ウーンズ</span>の逆呪文である。

## [RoT] ダメージの振り方

ダメージは、対応する回復呪文と同じ振り方で1d6+1点とする。
