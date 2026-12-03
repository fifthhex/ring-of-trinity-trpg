---
rule_id: "RL-CBT-029"
title: "降伏"
category: "CBT"
bx_pages: [{"book":"Basic","printed":"B27","pdf":29},{"book":"Expert","printed":"X26","pdf":28}]
source_md: "references/bx-source/cbt/rl-cbt-029.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
editorial_decisions: ["命の代わりに財宝を差し出す原典の交渉例は、要求される代価の固定表ではない。本文に新たな降伏条件として取り込まない。","モラールの数値や判定時点はここでは定義せず、RL-CBT-028による。モラール判定に失敗した後の一般的な結果と、本稿の降伏の処理を区別する。"]
source_issues_recorded: "特記事項なし"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 降伏

| 項目 | 内容 |
| --- | --- |
| ルール | 降伏 |
| 交渉の処理者 | GM。 |
| 戦闘を止める義務 | 降伏の話を聞くために、相手が戦闘を中断する必要はない。 |
| 申し出と受諾 | PCを含む生物はいつでも申し出られるが、相手に受諾を強いることはできない。 |
| モラール失敗後 | 安全に逃げることができない場合、通常は降伏する。 |
| 知性のない生物 | 勝つ見込みのない戦闘では、通常は逃走を試みる。 |

<!-- section: rules -->

## 基本ルール

降伏に関する交渉はGMが処理する。交渉のために相手が戦闘を止める義務はなく、申し出の受諾も相手に委ねられる。

PCを含め、生物が降伏を申し出られる時点に制限はない。モラール判定への失敗と、安全に逃げられない状況とが重なった場合には、通常は降伏に至る。ただし、その場合にも相手の受諾が保証されるわけではない。

逃走は知性を持つ生物だけの行動ではない。知性のない生物も、勝つ見込みのない戦闘からは通常逃げようとする。
