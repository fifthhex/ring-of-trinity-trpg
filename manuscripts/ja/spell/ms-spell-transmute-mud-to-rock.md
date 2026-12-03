---
schema_version: ms-0.5
id: ms-spell-transmute-mud-to-rock
type: spell
title: トランスミュート・マッド・トゥ・ロック
language: ja
status: generated
source_content:
  - path: content/ja/spell/transmute-mud-to-rock.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "岩化するときに泥の中にいる生物の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "通常呪文トランスミュート・ロック・トゥ・マッドとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名トランスミュート・マッド・トゥ・ロック（T0723）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:11Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">トランスミュート・マッド・トゥ・ロック</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続 |
| 効果範囲 | 最大3,000ft2（278.7m2）・深さ10'（3.0m）の泥 |
| セーブ | なし |

<span class="spell-name">トランスミュート・マッド・トゥ・ロック</span>は、泥を岩に変える呪文である。

術者は、120フィート（36.6m）以内の泥を、最大3,000平方フィート（278.7m2）、深さ10フィート（3.0m）まで岩に変える。岩は元に戻らない。

この呪文は<span class="spell-name">トランスミュート・ロック・トゥ・マッド</span>の逆呪文である。

## [RoT] 岩に変わるときに泥の中にいる生物

泥に足を取られた生物がいる場合、GMは岩に変わる前に、その生物を最寄りの空き場所へ移す。移せる空き場所がなければ、生物はその場に残り、体と重なる泥だけが岩に変わらずに残る。生物と重ならない泥は、通常どおり岩になる。

岩に変わることそのもので生物が閉じ込められることはない。追加のダメージや即死も生じない。
