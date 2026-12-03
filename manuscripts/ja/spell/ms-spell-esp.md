---
schema_version: ms-0.5
id: ms-spell-esp
type: spell
title: ESP
language: ja
status: generated
source_content:
  - path: content/ja/spell/esp.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "混線の条件（思考が2つ以上の場合だけ混線し、聞き取れない相手は数えない）はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ESP（T0658）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T12:43Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ESP</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 12ターン |
| 効果範囲 | 術者が向いた方向の射程内の生物 |
| セーブ | なし |

<span class="spell-name">ESP</span>は、他者の考えを聞き取る呪文である。

術者は、ある方向に意識を向けて丸1ターン集中する。すると、その方向の60フィート（18.3m）以内にいる生物の考えが聞こえる。考えは言語にかかわらず理解できる。

複数の生物の考えが混ざって聞き分けられないときは、同じ方向にもう1ターン集中すれば、1体に絞り込める。

厚さ2フィート（0.6m）までの岩なら越えて聞けるが、薄くても鉛があると聞こえない。アンデッドの考えは聞けない。効果は12ターン続く。

## [RoT] 混線の条件

考えが混ざるのは、その方向から聞き取れる思考が2つ以上ある場合だけである。アンデッドや鉛で遮られた相手など、思考を聞き取れない相手は数えない。
