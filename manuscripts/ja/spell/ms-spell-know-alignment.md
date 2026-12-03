---
schema_version: ms-0.5
id: ms-spell-know-alignment
type: spell
title: ノウ・アラインメント
language: ja
status: generated
source_content:
  - path: content/ja/spell/know-alignment.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "1回の詠唱で調べる対象の選び方と、アラインメントがない場合もわかることはRSBで[RoT]のため、[RoT]の節に分けた。[互換]の本文はRSBの効果の行から作った。"
  - "ContentのRSBに効果範囲の行がないため、表にも置いていない。"
  - "呪文名ノウ・アラインメント（T0624）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000303（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求める効果範囲の行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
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

## [互換] <span class="spell-name">ノウ・アラインメント</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 1ラウンド |
| 効果範囲 | 生物1体、魔法の品、魔法がかけられた場所（選び方は[RoT]の節で定める） |
| セーブ | なし |

<span class="spell-name">ノウ・アラインメント</span>は、アラインメントを見抜く呪文である。

術者から10フィート（3.0m）以内の生物1体のアラインメントが、秩序、中立、混沌のどれかわかる。魔法の品や場所にアラインメントがあれば、それもわかる。

## [RoT] 一度に調べる対象

1回の詠唱で、術者は射程内の生物1体、魔法の品1つ、魔法がかけられた場所1か所のどれかを選ぶ。選んだ対象のアラインメントがわかる。アラインメントがない場合は、そのこともわかる。
