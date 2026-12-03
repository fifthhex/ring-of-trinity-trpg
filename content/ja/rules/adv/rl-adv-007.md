---
rule_id: "RL-ADV-007"
title: "完全な休息による自然治癒"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-007.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B25", "pdf": 27}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "安全な場所での丸1日の完全休息、回復量、中断・最大HP・魔法治癒との関係。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "既存RL-CBT-017と照合し、自然治癒の条件と回復量を保持する。探索中の1ターン休息を丸1日の休息に読み替えない。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] HPの自然回復

| 項目 | 条件・処理 |
| --- | --- |
| 条件 | 安全な場所で丸1日、休息以外のことをせずに過ごす。 |
| 回復量 | 1d6を振り、1〜2なら1HP、3〜4なら2HP、5〜6なら3HPを回復する。 |
| 中断 | 理由を問わずその日の休息が中断すれば、その日の自然治癒による回復はない。 |
| 上限 | 最大HPを超えて回復しない。 |
| 魔法治癒 | 即座に効果を得られ、同日の自然治癒と併用できる。関連処理は[RL-CBT-017](../cbt/rl-cbt-017.md)を参照する。 |

<!-- section: rules -->

## 基本ルール

自然治癒によるHP回復には、安全な場所で休息だけに専念する丸1日が必要である。途中で休息が中断された場合、その日の自然治癒による回復は得られない。

条件を満たしたら1d6を振り、1〜2を1HP、3〜4を2HP、5〜6を3HPとして回復する。最大HPを超えることはない。

魔法による治癒は丸1日の休息を待たずに効果を得られ、その日の自然治癒とも併用できる。関連する処理は[RL-CBT-017](../cbt/rl-cbt-017.md)を参照する。
