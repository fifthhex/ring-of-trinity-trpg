---
rule_id: "RL-CBT-003"
title: "出現数と遭遇距離"
category: "CBT"
bx_pages: [{"book":"Basic","printed":"B23","pdf":25},{"book":"Basic","printed":"B29","pdf":31},{"book":"Basic","printed":"B30","pdf":32}]
source_md: "references/bx-source/cbt/rl-cbt-003.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
adopted_rot_specifications: ["docs/decisions/2026-11-09-batch8-approved-rules.md：野外の巣穴（野営地など）の出現数はRL-MON-003のRoTオーバーライドを参照する。"]
editorial_decisions: ["深さの目安であるHDの上下2階層は原典の推奨であり、配置可能な階層の制限ではない。","原典の数量調整例（3+1HD、通常1d6体、浅い階層では1〜2または1〜3、深い階層では2d6または2d8）は一律の算式ではない。例示としてのみ保持し、採用値にしない。"]
source_issues_recorded: "Basic B30とExpert X27では野外の巣穴の5倍の基準の記述が異なる。相違と採用根拠はdocs/decisions/2026-11-09-batch8-approved-rules.md、採用する処理はRL-MON-003による。"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "従来の記録：このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。 2026-11-09：Basic B30・Expert X27を購入者透かし除外テキストで直接照合。野外の巣穴の正本はMON-003とし、既存の遭遇距離を維持。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 出現数と遭遇距離

| 項目 | 内容 |
| --- | --- |
| ルール | 出現数と遭遇距離 |
| 出現数の優先順位 | シナリオに指定があればその数。指定がなければモンスターの出現数欄を使う。 |
| 出現数欄 | 括弧外は通常のダンジョン遭遇。括弧内はダンジョン内の巣穴、または野外での数。 |
| 階層による調整 | 通常のダンジョン出現数は、そのモンスターのHDに対応する階層を基準とする。他の深さでの数はGMが調整する。 |
| 出現数0 | その環境では通常出現しない。GMが特に配置することはできる。 |
| 遭遇距離 | 状況から定まる距離を使う。不明ならGMが2d6×10'で決める。20〜120'（6.1〜36.6m）。 |

### [RoT] 野外の巣穴（野営地など）の出現数

| 項目 | 処理 |
| --- | --- |
| 出現数 | [RL-MON-003](../mon/rl-mon-003.md)の「野外の巣穴（野営地など）」による。シナリオの指定とGMによる調整は維持する。 |

<!-- section: rules -->

## 基本ルール

まず配置済みの情報を確認し、シナリオに人数の指定がないときに出現数欄を使う。括弧の内外は別の遭遇条件を表しているため、巣穴の数を通常のダンジョン遭遇へそのまま流用しない。

野外の巣穴（野営地など）の出現数には、[RL-MON-003](../mon/rl-mon-003.md)の[RoT]オーバーライドを用いる。

ダンジョンの出現数は階層とHDの対応を前提としている。異なる深さに登場させる場合、GMが数を調整する。出現数が0でも特別な配置は禁止されない。

遭遇距離も現場の情報を優先する。距離を決める情報がなければ2d6を振り、合計を10倍したフィート数を使う。換算する場合も、ダイスで得たフィートの値から計算する。
