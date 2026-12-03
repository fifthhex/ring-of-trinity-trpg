---
schema_version: ms-0.5
id: ms-spell-create-food
type: spell
title: クリエイト・フード
language: ja
status: generated
source_content:
  - path: content/ja/spell/create-food.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - ContentのRSBに効果範囲の行がないため、表にも置いていない。
  - 呪文名クリエイト・フード（T0643）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000294（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - "効果範囲の欄の増分を、2026-11-26のオーナーのレビューにより、本文にある数値（8を超えた1レベルごとに12人とその乗騎の1日分）で書いた。"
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

## [互換] <span class="spell-name">クリエイト・フード</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 0' |
| 持続時間 | 永続 |
| 効果範囲 | 12人とその乗騎の1日分の食料（9レベル以上では、8を超えた1レベルにつき12人とその乗騎の1日分を追加） |
| セーブ | なし |

<span class="spell-name">クリエイト・フード</span>は、食料を作り出す呪文である。

作れるのは、12人とその乗騎の1日分の食料である。術者が9レベル以上なら、8を超えた分の1レベルにつき、12人とその乗騎の1日分を追加で作れる。たとえば9レベルなら24人分である。
