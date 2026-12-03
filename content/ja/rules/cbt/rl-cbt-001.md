---
rule_id: "RL-CBT-001"
title: "遭遇時の時間管理"
category: "CBT"
bx_pages: [{"book":"Basic","printed":"B23","pdf":25}]
source_md: "references/bx-source/cbt/rl-cbt-001.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
editorial_decisions: ["遭遇後の残り時間は、原典の行動例の列挙を再利用せず独立した説明に再構成する。", "残り時間にHPの回復が生じないことは原典に明示がなく、承認済み仕様の根拠も確認できないため、[互換]の独立した規定としない。HPの回復は治癒の各規則を参照する。"]
source_issues_recorded: "特記事項なし"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 遭遇時の時間管理

| 項目 | 内容 |
| --- | --- |
| ルール | 遭遇時の時間管理 |
| 時間の単位 | 探索は1ターン10分、遭遇は1ラウンド10秒。1ターンは60ラウンド。 |
| 探索時間への計上 | 60ラウンド以内に終わった遭遇・戦闘も、ダンジョンの経過時間には1ターン分を加える。 |
| 残り時間の扱い | 遭遇に要しなかった残りの時間も、計上した1ターンに含める。一行はこの時間を遭遇の後始末と身支度に使ったものとする。 |

<!-- section: rules -->

## 基本ルール

探索の記録にはターンを使い、遭遇の細かな進行にはラウンドを使う。ラウンドを数えた後は、探索側の時計にも経過を反映する。

短い戦闘だからといって、探索の時間を消費しなかったことにはならない。60ラウンド以内なら1ターンを計上し、遭遇で使わなかった時間は、一行が後始末や身支度に費やしたものとみなす。HPの回復は、[RL-ADV-007](../adv/rl-adv-007.md)の自然治癒など、治癒を扱う規則による。
