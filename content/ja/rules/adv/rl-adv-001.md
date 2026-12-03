---
rule_id: "RL-ADV-001"
title: "探索時間と遭遇時の時間計上"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-001.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B19", "pdf": 21}, {"book": "Basic", "printed": "B23", "pdf": 25}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "ターン・ラウンド、確認済みの探索作業時間、遭遇の時間計上。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "既存RL-CBT-001と照合し、時間単位と遭遇後の計上を一致させる。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 時間の記録

| 項目 | 処理 |
| --- | --- |
| 単位 | 1ターンは10分、1ラウンドは10秒。1ターンは60ラウンド。 |
| 探索移動 | 1ターンに進んで地図を描ける距離は、基礎移動速度の数値をそのままフィートにしたものである。 |
| 捜索 | 10'×10'（3.0m×3.0m）の区画の捜索に1ターン。 |
| その他の確認済み時間 | 休息、袋への財宝の積み込み、シーフによる品物の罠調べも、それぞれ1ターンかかる。 |
| ほかの行動 | 所要時間をGMが決める。 |
| 遭遇 | ラウンドで処理し、通常は遭遇全体に1ターンを計上する。残り時間の扱いを含む詳細は[RL-CBT-001](../cbt/rl-cbt-001.md)を参照する。 |

<!-- section: rules -->

## 基本ルール

探索では10分のターンで時間を記録する。慎重に移動し地図を作る距離は、基礎移動速度と同じ数値のフィートを1ターン分とする。休息、袋への財宝の積み込み、シーフによる品物の罠調べ、10×10フィート（3.0m×3.0m）の区画の捜索には、それぞれ1ターンかかる。そのほかの行動にかかる時間は、GMが決める。

遭遇の細かな進行は10秒のラウンドへ切り替える。通常は遭遇全体を1ターンとして探索の時計へ反映する。残った時間の扱いを含め、具体的な計上は[RL-CBT-001](../cbt/rl-cbt-001.md)に従う。
