---
schema_version: ms-0.5
id: ms-spell-create-water
type: spell
title: クリエイト・ウォーター
language: ja
status: generated
source_content:
  - path: content/ja/spell/create-water.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - "[RoT]の水の供給が表の「水の量」を指すため、RSBの水の量の行を原稿の表に加えた。ContentのRSBに効果範囲の行がないため、表にも置いていない。"
  - 水の供給はRSBで[RoT]のため、[RoT]の節に分けた。
  - 呪文名クリエイト・ウォーター（T0636）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000295（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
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

## [互換] <span class="spell-name">クリエイト・ウォーター</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 0' |
| 持続時間 | 永続 |
| 効果範囲 | 地面か壁から湧く魔法の泉1つ |
| セーブ | なし |
| 水の量 | 12人とその乗騎の1日分（約50gal（189.3L））。9レベル以上では、8を超えた1レベルにつき12人とその乗騎の1日分を追加する。 |

<span class="spell-name">クリエイト・ウォーター</span>は、水を湧き出させる呪文である。

術者が地面か壁を選ぶと、そこから魔法の泉が湧く。泉の水は、12人とその乗騎の1日分（約50ガロン（189.3L））である。

術者が9レベル以上なら、8を超えた分の1レベルにつき、12人とその乗騎の1日分の水が増える。

## [RoT] 水の供給

1回の詠唱で湧く水の総量は、表の「水の量」までである。その量に達すると泉は水を供給しなくなる。汲んだ水は普通の水として残る。
