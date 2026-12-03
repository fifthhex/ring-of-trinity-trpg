---
rule_id: "RL-CAM-007"
title: "技師の建設業務と必要人数"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-007.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X21","pdf":23},{"book":"Expert","printed":"X52","pdf":54}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["技師人数・工期の端数や準備の遅延の処理は原典だけで明確でなく補完しない。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 技師を配置して着工する

| 項目 | 内容 |
| --- | --- |
| 雇用費 | 技師1人につき月額750gp。[RL-CAM-004](rl-cam-004.md)の月給を参照。 |
| 必要な工事 | 城や大規模な構造の建設に技師が必要。 |
| 人数の基準 | 建築費100,000gpごとに1人。100,000gp未満の工事で技師が不要になる意味ではない。端数人数の算定式は未指定。 |
| 着工 | GMが図面を認めた後、技師を雇って着工する。 |
| 工期 | 土地の整備と材料の調達が終わっていれば、工期は建設費500gpごとにゲーム内1日。[RL-CAM-011](rl-cam-011.md)の建設条件・見積りを参照。 |
| 専門 | 原典のドワーフ技師は通常、坑道の専門家。RoTのPCクラス資格や能力を本稿で付与しない。 |

<!-- section: rules -->

## 基本ルール

建設費を見積もるときは、構造の費用と技師の月給を分けて確認する。大規模な工事では技師が必要であり、図面をGMが認めてから雇用・着工へ進む。

人数の基準は建築費100,000gpごとに1人である。端数を含む場合の新しい丸め式や、工事が小さいほど技師を省けるという例外は設けない。整地と材料がそろった場合の工期は500gpにつき1日で、準備が済まない期間の独自の加算方式は定めない。
