---
schema_version: ms-0.5
id: ms-spell-ventriloquism
type: spell
title: ヴェントリロクイズム
language: ja
status: generated
source_content:
  - path: content/ja/spell/ventriloquism.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "声の発生源の選び方と、発生源が動いた場合の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ヴェントリロクイズム（T0656）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000313（2026-11-26、オーナーが案1を採用）により、射程60フィートを、声の出どころを選ぶ時点にだけかかるように書き直した。呪文をかけた後の位置と射程外の扱いは[RoT]の節にある。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T03:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ヴェントリロクイズム</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 2ターン |
| 効果範囲 | 射程内の1か所 |
| セーブ | なし |

<span class="spell-name">ヴェントリロクイズム</span>は、自分の声を別の場所から聞こえさせる呪文である。

術者は60フィート（18.3m）以内の場所を1つ選ぶ。2ターンの間、術者の声はその場所から発せられたように聞こえる。

## [RoT] 声の出どころと移動

術者は呪文をかけるときに、射程内の決まった地点、物体、動物のどれか1つを声の出どころに選ぶ。

選んだ物体や動物が動けば、声はその時点での位置から聞こえる。呪文をかけた後に射程の外へ出ても、持続時間の間は効果が続く。
