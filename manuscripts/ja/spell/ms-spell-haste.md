---
schema_version: ms-0.5
id: ms-spell-haste
type: spell
title: ヘイスト
language: ja
status: generated
source_content:
  - path: content/ja/spell/haste.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "範囲内で24体を術者が選ぶ手順はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ヘイスト（T0670）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:05Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ヘイスト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 3ターン |
| 効果範囲 | 直径60'（18.3m）の円の中の最大24体 |
| セーブ | なし |

<span class="spell-name">ヘイスト</span>は、生物の動きを速める呪文である。

術者は、240フィート（73.2m）以内に直径60フィート（18.3m）の円を選ぶ。その円の中の生物24体までが対象になる。

3ターンの間、対象の移動の速さは2倍になり、飛び道具や近接の攻撃の回数も2倍になる。呪文を唱えることや、ワンドなどの魔法の道具を使うことは速くならない。

同じ生物に重ねてかけても、効果は増えない。

## [RoT] 範囲内での対象の選び方

術者は範囲を先に指定し、その中の対象にできる生物から24体まで選ぶ。
