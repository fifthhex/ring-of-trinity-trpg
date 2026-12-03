---
rule_id: "RL-CBT-006"
title: "陣営イニシアチヴ"
category: "CBT"
bx_pages: [{"book":"Basic","printed":"B23","pdf":25},{"book":"Expert","printed":"X23","pdf":25}]
source_md: "references/bx-source/cbt/rl-cbt-006.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
editorial_decisions: []
source_issues_recorded: "特記事項なし"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 陣営イニシアチヴ

| 項目 | 内容 |
| --- | --- |
| ルール | 陣営イニシアチヴ |
| チェック・タイミング | 毎ラウンド。 |
| ロール担当 | 陣営ごとに1d6。モンスター陣営はGMが振る。 |
| 修正 | [RL-CBT-007](rl-cbt-007.md)の選択ルールで使う個別イニシアチヴ用の敏捷力修正は加えない。 |
| 結果 | 出目が大きい陣営が、そのラウンドの行動を先に選び、移動と攻撃を先に処理する。 |
| 同値 | GMが振り直しか、双方の移動・戦闘の同時処理を選ぶ。 |
| 行動の選択 | 攻撃のほか、呪文、会話、守備位置での待機、逃走などを選べる。 |

<!-- section: rules -->

## 基本ルール

イニシアチヴは陣営全体の行動順を決める。同じ陣営の各人が敏捷力を加えて競う判定ではない。ラウンドが変わるたびに、両陣営が改めてダイスを振る。

同じ出目になったときはGMが処理方法を選ぶ。同時処理を選ぶ場合、一方を先に倒したことで相手の同時の攻撃まで取り消すことにはならず、双方が倒れる結果もありうる。

先に行動する陣営も、攻撃しなくてよい。呪文、会話、守備位置での待機、逃走など、ほかの行動も選べる。どれを選んでも、そのラウンドの行動順に従って処理する。
