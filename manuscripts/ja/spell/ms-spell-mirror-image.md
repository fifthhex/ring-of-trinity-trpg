---
schema_version: ms-0.5
id: ms-spell-mirror-image
type: spell
title: ミラー・イメージ
language: ja
status: generated
source_content:
  - path: content/ja/spell/mirror-image.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "範囲効果を受けた場合の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ミラー・イメージ（T0662）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] <span class="spell-name">ミラー・イメージ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 6ターン |
| 効果範囲 | 術者 |
| セーブ | なし |

<span class="spell-name">ミラー・イメージ</span>は、術者の分身を作る呪文である。

術者のまわりに、術者と同じ姿で同じ動きをする像が1d4体現れ、6ターンの間残る。

術者を狙った個別の攻撃は、代わりに像に当たる。攻撃を受けた像は、命中したかどうかに関係なく1体消え、二度と戻らない。

## [RoT] 範囲効果

術者が範囲効果を受けた場合は、術者自身がその効果を受け、必要なセーブを通常どおり行う。その効果で像は消えない。
