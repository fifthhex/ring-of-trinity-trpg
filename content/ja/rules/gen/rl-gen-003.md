---
rule_id: "RL-GEN-003"
title: "特殊能力を持つモンスターを1レベル上とみなしてよいとする助言"
category: "GEN"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/gen/rl-gen-003.md"
source_language: "ja"
bx_pages:
  - book: "Basic"
    printed: "B4"
    pdf: 6
adoption_basis: "prompts/rot-category-content-generation.md第0.1節の2026-11-01個別承認に基づき、B/X原典由来の任意のGM助言として採用する。RoT独自のGM裁定としては扱わない。指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した。"
stat_block_basis: "docs/specifications/content-md-schema.mdおよび生成プロンプト第0.1節に従い、本稿のRule Stat Blockを本助言の適用条件・任意性・評価方法の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。本稿の承認状態や今回のPDF直接照合結果を示すものではない。"
editorial_decisions:
  - "2026-11-16：docs/decisions/2026-11-15-source-advice-marker.mdにより、原典由来の助言を記したRSBの見出しに[互換]を付けた。助言の内容と任意性は変更していない。"
  - "inventoryのoptional_ruleは空欄。本稿は選択ルールを新設するものではなく、生成プロンプト第0.1節で別に採用された原典由来のGM助言であるため、構造仕様第4.1節に基づきfalseとする。助言の適用が任意であることはRSBと本文に明記する。"
  - "生成プロンプト第0.1節とdocs/compatibility-markers.mdに従い、RSB見出しに表示マーカーを付けない。新しい分類キーやセクションは追加しない。"
  - "RoT独自のGM裁定ではないためgm-guidance節を設けず、原典由来の助言を基本ルール内で任意のものとして記述する。"
  - "Basic B4の「（またはHD）」を保持する。適用範囲はdocs/decisions/2026-11-08-monster-level-placement.mdのオーナー決定により、配置の目安とする。"
terminology_notes: "ヒット・ダイス（T0528）の個別訳語承認はNOT VERIFIED。用語集と対象Sourceの意味に対応する説明用表記として使用し、正式訳語の承認は認定しない。モンスター・レベルも説明用表記である。GMおよびセービング・スローの表記は既存の決定記録と日本語記述ガイドに従う。"
unresolved_issues:
  - "索引が参照する過去のID・配置承認記録は現リポジトリで未確認（NOT VERIFIED）。本助言の採用・掲載範囲は生成プロンプト第0.1節の個別承認に基づき、欠落記録の内容は復元していない。"
  - "terminology_notesに記録した説明用表記の正式な訳語承認は未確認。助言の採用と訳語の正式承認を区別する。"
gm_guidance_basis: "原典由来のGM助言であり、RoT独自のGM裁定ではない。生成プロンプト第0.1節の個別承認に従い、GM裁定の指針節は設けない。"
verification_scope: "対応Source MD、GENの索引・ID対応、現行の構造仕様、生成プロンプト第0.1節の個別承認、表示マーカー仕様、用語集と関連する用語決定記録・執筆ガイドを照合。原典PDFの直接再照合、他カテゴリの機械的仕様の監査および独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 特殊能力を持つモンスターの評価

| 項目 | 内容 |
| --- | --- |
| 対象 | 特殊能力を持つモンスター。 |
| 判断する人 | GM。 |
| 任意性 | 原典由来のGM助言。GMは適用してもしなくてもよい。 |
| 通常の目安 | モンスター・レベルは基本的にヒット・ダイス（HD）の数を目安とする。 |
| 助言を適用する場合 | 対象を、そのHDの数より1高いモンスター・レベル（またはHD）とみなしてよい。 |
| 評価の範囲 | モンスターを配置するための目安である。実際のHP・命中・セービング・スロー・経験点（XP）には影響しない。 |
| 経験点 | 本助言は、特殊能力ごとの経験点（XP）加算表を定めない。 |

<!-- section: rules -->

## 基本ルール

以下は、GMが適用してもしなくてもよい、原典由来の助言である。

特殊能力を持つモンスターは、そのHDの数より1高いモンスター・レベル（またはHD）とみなしてよい。通常はHDの数を目安とするところを、特殊能力も考慮して評価するための助言である。

本助言は、モンスターを配置するための目安である。実際のHP・命中・セービング・スロー・経験点には影響せず、特殊能力ごとの経験点加算表も定めない。
