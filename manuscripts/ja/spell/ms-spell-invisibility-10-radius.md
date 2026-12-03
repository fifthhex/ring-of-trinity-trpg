---
schema_version: ms-0.5
id: ms-spell-invisibility-10-radius
type: spell
title: インヴィジビリティ・10フィート・レイディアス
language: ja
status: generated
source_content:
  - path: content/ja/spell/invisibility-10-radius.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "持続時間（各生物が攻撃するか呪文を使うまで）と、範囲からの離脱・中心の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "インヴィジビリティとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名インヴィジビリティ・10フィート・レイディアス（T0672）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] <span class="spell-name">インヴィジビリティ・10フィート・レイディアス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 特殊 |
| 効果範囲 | 対象と、かけた時点でその10'（3.0m）以内にいた生物 |
| セーブ | なし |

<span class="spell-name">インヴィジビリティ・10フィート・レイディアス</span>は、まわりの者もまとめて姿を消す呪文である。

術者から120フィート（36.6m）以内の生物1体が中心になる。その生物と、呪文をかけた時点でその生物から10フィート（3.0m）以内にいた生物が、<span class="spell-name">インヴィジビリティ</span>と同じように見えなくなる。

範囲は中心の生物とともに動く。中心の生物から10フィート（3.0m）より離れた生物は、その時点で見えるようになる。

## [RoT] 持続時間

<span class="spell-name">インヴィジビリティ</span>と同じく、それぞれの生物は、攻撃するか呪文を使うまで見えないままでいる。

## [RoT] 範囲からの離脱と中心の扱い

呪文をかけたときに対象だった生物も、範囲の外へ出た時点で見えるようになり、範囲に戻っても再び見えなくなることはない。呪文をかけた後に初めて範囲に入った生物にも効かない。

中心の生物が見えるようになっても、その生物が範囲の中心であり続け、範囲内のほかの対象は見えないままでいる。ほかの対象には、それぞれの終わり方を当てはめる。
