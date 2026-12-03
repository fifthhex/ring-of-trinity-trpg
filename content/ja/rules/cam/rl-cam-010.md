---
rule_id: "RL-CAM-010"
title: "守備隊の雇用・維持と運用範囲"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-010.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X21","pdf":23},{"book":"Expert","printed":"X22","pdf":24}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["O-05の指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した。その他の索引上の承認報告と一次証跡のNOT VERIFIEDを区別する。","具体的な守備隊人数・巡回頻度・戦争規模の独自計算は導入しない。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 拠点を守る兵力

| 項目 | 内容 |
| --- | --- |
| 兵種と種族 | GMが許す兵種・種族で編成する。未指定の部隊編制単位を新設しない。 |
| 任務 | 拠点の防衛と、周辺地域での軍務。通常はダンジョン冒険の同行者ではない。 |
| 給与・モラール | [RL-CAM-008](rl-cam-008.md)の月額表、危険な戦時任務の2倍、冒険同行の例外費用、任意のモラールを参照する。表を本稿で重複管理しない。 |
| 装備と維持 | 食料・装備補給を費用に含み、兵士は自分の武器・鎧を持つ。兵50人につき防具職人1人、鍛冶屋も必要。職能・月給は[RL-CAM-004](rl-cam-004.md)。 |
| 個別判断 | 雇用できる兵種と時期はGMが決める。待遇・戦勝等と忠誠の関係は考慮するが、未承認の固定変化量は作らない。 |
| 警備範囲 | 掃討地域の巡回と守備隊の間隔は[RL-CAM-012](rl-cam-012.md)を参照する。 |
| 対象外 | 軍団規模、徴兵率、補給線、大規模戦争の解決方式は本稿では定めない。 |

<!-- section: rules -->

## 基本ルール

守備隊の準備では、必要な任務に合う兵を雇えるかをGMに確認する。月額と危険任務の費用はRL-CAM-008で求め、装備を維持する専門家の雇用も計画する。巡回の範囲や地形による守備隊配置はRL-CAM-012へ接続する。

兵種・種族の選択や待遇を考慮することは、固定の軍団編制やモラール変化表を導入することではない。雇用と拠点維持の手順だけから、徴兵や戦争全体の新しい規則を補完しない。
