---
schema_version: ms-0.5
id: ms-spell-levitate
type: spell
title: レヴィテイト
language: ja
status: generated
source_content:
  - path: content/ja/spell/levitate.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名レヴィテイト（T0661）は用語集でdraftであり、表記の承認を確認していない。Levitation（レヴィテーション）の表記決定は品名の決定であり、本呪文名には及ばない。"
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

## [互換] <span class="spell-name">レヴィテイト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 6ターン+術者レベル1につき1ターン |
| 効果範囲 | 術者 |
| セーブ | なし |

<span class="spell-name">レヴィテイト</span>は、宙に浮かぶ呪文である。術者自身にしかかけられない。

術者は、支えなしに真上や真下へ、1ラウンドに20フィート（6.1m）の速さで動ける。横へは進めない。ただし、天井や壁などに手をかけて、それを伝って横に移ることはできる。

浮かんでいる間も、術者はふだんどおりの重さの荷物を運べる。ほかの人を運べることもある。

効果は、6ターンに術者レベルと同じターン数を足した時間続く。
