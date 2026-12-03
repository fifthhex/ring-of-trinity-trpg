---
rule_id: "RL-ADV-010"
title: "移動中の採集と狩猟"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-010.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X51", "pdf": 53}, {"book": "Expert", "printed": "X56", "pdf": 58}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "移動中の採集判定と食料量、移動しない狩猟、通常の遭遇との区別。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。", "狩猟遭遇に使うアニマルの副表は既存のRL-DMG-011の関連表を参照し、本稿に表を重ねて掲載しない。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["採集判定の具体的な頻度・担当者単位と、狩猟遭遇から得られる食料の量は本Sourceでは明示されていない。独自の回数や自動獲得量を補わない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 採集と狩猟

| 項目 | 条件・処理 |
| --- | --- |
| 採集 | 移動しながら行える。1d6で1なら、さらに1d6を振り、その人数の1日分の食料を得る。 |
| 狩猟の時間 | 移動せずに1日を費やす。 |
| 狩猟の判定 | 1d6で1なら、野外遭遇表のアニマルの副表（[RL-DMG-011](../dmg/rl-dmg-011.md)）による遭遇がある。 |
| 通常の遭遇との関係 | 狩猟の遭遇判定は、その日の通常の遭遇判定とは別に行う。 |
| 休息 | 休息の日には狩猟できない。旅行休息は[RL-ADV-006](rl-adv-006.md)を参照する。 |
| 食料量の区別 | 狩猟の遭遇が起きたことだけで、一定人数分の食料を自動獲得するとは定めない。 |

<!-- section: rules -->

## 基本ルール

採集は移動を続けながら行える。1d6で1が出れば、次の1d6の結果に等しい人数が1日使う食料を得る。

狩猟はその場にとどまって1日を使う。1d6で1が出るとアニマルの副表による野外遭遇が発生し、この判定は通常の遭遇判定と別に行う。動物との遭遇は、食料を決まった量だけ自動的に得る処理ではない。

休息日を狩猟に使うことはできない。[RL-ADV-006](rl-adv-006.md)の休息と区別する。採集の未指定の判定回数や、狩猟後の食料量は、本稿で補完しない。
