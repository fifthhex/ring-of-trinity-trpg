---
rule_id: "RL-CBT-023"
title: "素手戦闘"
category: "CBT"
bx_pages: [{"book":"Expert","printed":"X25","pdf":27}]
source_md: "references/bx-source/cbt/rl-cbt-023.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
editorial_decisions: ["1〜2点を求める具体的なダイスの読み替えはSourceで指定がないため追加しない。最低ダメージはRL-CBT-017の通常規則に従う。","通常の命中判定の数値をここで再定義せず、RL-CBT-012・RL-CBT-015による。","組み付き・気絶・非致死はExpert X25とSourceに定めがない。禁止とも許可とも断定せず、本稿では定めないと記す。"]
source_issues_recorded: "特記事項なし"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 素手戦闘

| 項目 | 内容 |
| --- | --- |
| ルール | 素手戦闘 |
| 対象 | 武器を使わずに戦うキャラクター。 |
| 判定 | 通常の攻撃判定を使う。 |
| 命中時 | 1〜2点のダメージに筋力修正を加える。通常の戦闘規則を適用する。 |

<!-- section: rules -->

## 基本ルール

武器がない場合でも、攻撃は通常の戦闘手順に従う。命中した場合の基礎ダメージを1〜2点とし、筋力による修正を加える。

この規則は、通常の攻撃を素手で行う場合のダメージを定める。組み付き、気絶、非致死のダメージの処理は、本稿では定めない。
