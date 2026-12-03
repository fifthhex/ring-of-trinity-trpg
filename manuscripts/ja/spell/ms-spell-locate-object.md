---
schema_version: ms-0.5
id: ms-spell-locate-object
type: spell
title: ロケイト・オブジェクト
language: ja
status: generated
source_content:
  - path: content/ja/spell/locate-object.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBのクレリック版とマジック・ユーザー版の2表を、クラスごとの列を持つ1つの表にまとめた。値は変えていない。探し方の表の内容は本文に書いた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ロケイト・オブジェクト（T0633）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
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

## [互換] <span class="spell-name">ロケイト・オブジェクト</span>

| 項目 | クレリック | マジック・ユーザー |
| --- | --- | --- |
| クラス・レベル | クレリック3レベル | マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） | 60'（18.3m）+術者レベル1につき10'（3.0m） |
| 持続時間 | 6ターン | 2ターン |
| 効果範囲 | 射程内で最も近い目的の物体 | 射程内で最も近い目的の物体 |
| セーブ | なし | なし |

<span class="spell-name">ロケイト・オブジェクト</span>は、探している物のある方角を知る呪文である。

術者は、探したい物を思い浮かべる。特定の品でも、ある種類の物でもよい。ただし、どんな物かを正確に知っていなければ効果はない。クレリックの場合は、大きさ、形、色などの見た目まで正確に知っている必要がある。生物は探せない。

射程内に目的の物があれば、いちばん近いものの方角がわかる。距離はわからない。

射程と持続時間はクラスによって違う。クレリックの場合は射程120フィート（36.6m）・6ターンである。マジック・ユーザーの場合は2ターンで、射程は60フィート（18.3m）に術者レベル1につき10フィート（3.0m）を足したものになる。たとえば6レベルなら120フィート（36.6m）である。
