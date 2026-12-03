---
rule_id: "RL-ADV-012"
title: "水泳と金属鎧の条件"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-012.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X51", "pdf": 53}, {"book": "Expert", "printed": "X63", "pdf": 65}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "通常の半分の水泳速度、GM判断、X63の金属鎧の特別条件。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "X51の装備・水面等に応じたGM判断と、X63の金属鎧で泳げない条件を区別する。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["溺死の具体的な確率、死亡までのラウンド数、水中戦闘の判定方式は本稿で確定しない。水泳・水中戦の任意のGM指針はRL-ADV-015による（docs/decisions/2026-11-02-adv-mechanics.md J-03）。同稿も固定の溺死確率や水中戦修正表を設けない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 水泳の基本

| 項目 | 条件・処理 |
| --- | --- |
| 泳げる者 | GMが別に判断せず、習得を妨げる事情がなければ、全キャラクターが泳げる。 |
| 速度 | 通常の移動速度の半分。 |
| 状況による危険 | 溺れるおそれがあるかどうかは、水面の荒れ、装備・財宝・鎧の重さ、水中での戦闘といった状況を見てGMが決める。 |
| 金属鎧の特別条件 | 金属鎧を着けたキャラクターは泳げず、沈んで溺れる。 |
| 細則 | 溺死確率や死亡までの時間を本稿で新設しない。 |

<!-- section: rules -->

## 基本ルール

GMが別に判断せず、泳ぎの習得を妨げる事情がなければ、キャラクターは泳げる。水泳速度は通常の半分となる。

荒れた水面や重い装備、財宝、鎧、水中での戦闘がある場合の危険は、GMが状況に応じて判断する。ただし金属鎧については特別な条件があり、着けたままでは泳げず、沈んで溺れる。

この条件に、一律の溺死確率や、何ラウンドで死亡するという時間は追加しない。水中戦闘の具体的な判定方式も、本稿では未確定である。
