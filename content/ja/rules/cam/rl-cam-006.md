---
rule_id: "RL-CAM-006"
title: "錬金術師のポーション製作補助と研究"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-006.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X21","pdf":23},{"book":"Expert","printed":"X51","pdf":53}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["具体的な失敗率・ダイス方式・再試行は未確定。SPL-006・008の未指定事項を本稿で解消しない。","原典にある治癒薬の製作例を全ポーション共通の固定費用・期間にしない。未知の基準値へ倍率だけを当てはめない。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 処方・見本と作業費

| 項目 | 内容 |
| --- | --- |
| 雇用 | 月額1,000gp。[専門家の月給](rl-cam-004.md)と製作・研究の作業費は別に扱う。 |
| 処方・見本がある製作 | 処方または見本を与えれば、ポーションを通常の時間・費用のそれぞれ1/2で製作できる。 |
| 別種の研究 | 異なる種類のポーションの研究は、マジック・ユーザーに要する時間・費用のそれぞれ2倍。製作の半額と取り違えない。 |
| 比較の基準 | 通常の基準が確認できる作業に倍率を使う。単発呪文効果の通常値は[RL-SPL-008](../spl/rl-spl-008.md)、非呪文効果等の個別設定は[RL-SPL-009](../spl/rl-spl-009.md)の採用範囲による。 |
| 単発効果の通常値 | 1回だけ呪文の効果を出す品の目安は、呪文レベル1につき費用500gp、期間1週間。全ポーションの一般レシピへ拡張しない。 |
| 失敗判定 | 時間・費用を費やした後で行い、失敗率は最低15%。一律15%や新しいd100方式にはしない。具体率・ダイス方式は未確定。 |

<!-- section: rules -->

## 基本ルール

錬金術師に依頼する際は、処方や見本のある製作か、異なる種類の研究かを分ける。同じ時間・費用の倍率は使わない。前者は通常の半分、後者はマジック・ユーザーの研究に必要な時間・費用の2倍になる。

どちらの倍率も、比較する通常値が必要である。単発呪文効果の通常費用だけを基に、未確認のポーション全種類の費用や期間を確定しない。雇用の月給も、その作業費へ自動的に含めたり置き換えたりしない。

支払い後の失敗可能性は残る。最低15%という条件だけから実際の判定を完結させることはできず、未確定の失敗率・方式は関連するSPLの未解決事項と区別して記録する。
