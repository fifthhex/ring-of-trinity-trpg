---
rule_id: "RL-CAM-013"
title: "入植の誘致と税収の確認済み範囲"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-013.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X52","pdf":54}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["年10gpは入植者1人あたりの額とする（2026-11-30オーナー決定、docs/decisions/2026-11-30-settler-tax-unit.md）。","移住者数・改善費の固定表は未指定。人口増加・収穫・収益率の独自規則を導入しない。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 掃討地域への入植

| 項目 | 内容 |
| --- | --- |
| 誘致 | モンスターを掃討した地域で、施設整備や宣伝へ資金を使って入植者を呼べる。 |
| GMの決定 | 必要な費用と、実際に移住する人数はGMが決める。 |
| 税 | 入植者は1人あたり年10gp（またはGMが決めた額）を納め、それが拠点と傭兵の維持費に充てられる。 |
| 関連 | 地域の警備は[RL-CAM-012](rl-cam-012.md)、兵力の維持は[RL-CAM-010](rl-cam-010.md)。 |
| 対象外 | 自動人口増加、収穫、収益率、整備費の一般表は定めない。 |

<!-- section: rules -->

## 基本ルール

入植者を呼びたいときは、掃討した地域に整備や宣伝の費用をかける方法がある。どの程度の支出で何人が移住するかはGMの判断であり、固定の人口増加率はない。

税は拠点と傭兵の維持に用いられ、目安は入植者1人につき年10gp、またはGMが定める額となる。この規則は入植と税だけを扱い、領地の純利益を求めるための規則は含まない。
