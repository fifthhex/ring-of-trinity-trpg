---
schema_version: ms-0.5
id: ms-spell-shield
type: spell
title: シールド
language: ja
status: generated
source_content:
  - path: content/ja/spell/shield.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの[互換]のACの行にある「B/XのAC：飛び道具に対して2、その他の攻撃に対して4」は本文に載せず、[RoT]の上昇型AC（17、15）だけを示した。アニメイト・デッド、ファンタズマル・フォースと同じ扱い（2026-11-25にオーナーが了承）。Contentの本文も上昇型ACだけを示している。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名シールド（T0654）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-30T01:27:13Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">シールド</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 2ターン |
| 効果範囲 | 術者 |
| セーブ | なし |

<span class="spell-name">シールド</span>は、術者の身を守る障壁を作る呪文である。障壁は術者自身にしか張れず、術者が動けば一緒に動く。2ターンの間、術者のACは、飛び道具に対してとその他の攻撃に対してで別々の値になる。

## [RoT] ACの扱い

障壁がある間、術者の上昇型ACは、飛び道具に対しては17、その他の攻撃に対しては15になる。術者のもとのACがこれよりよければ、もとのACを使う。
