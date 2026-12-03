---
schema_version: ms-0.5
id: ms-spell-purify-food-and-water
type: spell
title: ピュリファイ・フード・アンド・ウォーター
language: ja
status: generated
source_content:
  - path: content/ja/spell/purify-food-and-water.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "携帯食1食分を1人の1週間分として扱うことはRSBで[RoT]のため、[RoT]の節に分けた。RSBの行にあった装備表（RL-EQP-002）へのリンクと「購入単位」の語を除き、「1人の1週間分」だけを書いた。"
  - "ContentのRSBに効果範囲の行がないため、表にも置いていない。"
  - "呪文名ピュリファイ・フード・アンド・ウォーター（T0619）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000307（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - "効果範囲の欄の携帯食1食分に、2026-11-26のオーナーのレビューにより「（量は[RoT]の節で定める）」を加えた。実際の量（1人の1週間分）は[RoT]の節「携帯食の量」にある。"
  - "ISS-000318（2026-11-26、オーナーが採用）により、[RoT]の携帯食の量に、Content MDのとおり装備表の購入単位1つとの対応を加えた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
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

## [互換] <span class="spell-name">ピュリファイ・フード・アンド・ウォーター</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 無期限 |
| 効果範囲 | 携帯食1食分（量は[RoT]の節で定める）、水袋6つ分の水、通常の食料12人分のどれか1つ |
| セーブ | なし |

<span class="spell-name">ピュリファイ・フード・アンド・ウォーター</span>は、食料や水を口にできる状態に戻す呪文である。

術者から10フィート（3.0m）以内にある、腐った食料や水、毒の入った食料や水が対象になる。1回で浄化できるのは、次のどれか1つである。

- 携帯食1食分（保存食でも通常の携帯食でもよい）
- 水袋6つ分の水
- 通常の食料12人分

## [RoT] 携帯食の量

携帯食1食分は、装備表の購入単位1つ（1人の1週間分）として扱う。保存食でも通常の携帯食でも同じである。
