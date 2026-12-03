---
schema_version: ms-0.5
id: ms-spell-cure-blindness
type: spell
title: キュア・ブラインドネス
language: ja
status: generated
source_content:
  - path: content/ja/spell/cure-blindness.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - RoT独自の呪文（docs/decisions/2026-11-20-cure-blindness.md）。ContentのRSBのとおり、見出しを[RoT]とした。
  - 呪文名はオーナー承認済み。用語集への登録は新規IDの採番方式が定まるまで保留する。
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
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

## [RoT] <span class="spell-name">キュア・ブラインドネス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 接触 |
| 持続時間 | 永続 |
| 効果範囲 | 生きているクリーチャー1体 |
| セーブ | なし |

術者は、盲目になった生きているクリーチャー1体に触れ、その視力を回復させる。スピッティング・コブラの毒液で視力を失ったクリーチャーにも使える。呪いが原因の盲目には効かない。

<span class="spell-name">ライト</span>、<span class="spell-name">ダークネス</span>、<span class="spell-name">コンティニュアル・ライト</span>、<span class="spell-name">コンティニュアル・ダークネス</span>で盲目になった場合は、元の呪文の持続時間が残っていても視力が回復する。
