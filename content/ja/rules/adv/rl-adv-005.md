---
rule_id: "RL-ADV-005"
title: "罠の捜索と発動"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-005.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B22", "pdf": 24}, {"book": "Basic", "printed": "B8", "pdf": 10}, {"book": "Basic", "printed": "B10", "pdf": 12}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "一般の非魔法罠の発見と、発動させ得る行動・通過ごとの発動。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["ドワーフの発見優遇は、B/X対応3組合せについてRL-CLS-005による（docs/decisions/2026-11-02-cls-bx-baseline.md）。シーフの小型罠技能はRL-CLS-004によるものとし、一般の罠捜索と一律に統合せず、未確認の技能値・回避率を作らない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 罠を探す

| 項目 | 処理 |
| --- | --- |
| 条件 | 正しい場所を意識して捜索すると宣言する。GMは宣言がある場合だけ判定する。 |
| 一般の発見 | 種族等の固有補正がない一般値は1d6で1。魔法の罠には適用しない。 |
| 時間・回数 | 1か所1ターン。各人・各罠につき1回。 |
| シーフの小型罠 | 毒針等の小型罠の発見・解除は別のクラス技能判定。 |

### [互換] 罠の発動

| 項目 | 処理 |
| --- | --- |
| 判定 | 発動のきっかけになりうる行動が行われるたびに、GMが1d6を振る。1〜2が出れば発動する。 |
| 通過 | 同じ場所を通る各キャラクターについて、発動するか、全員が通過し終えるまで判定する。 |
| 被害 | 発動後のダメージは通常自動。罠を戦闘手順の一部として処理しない。 |
| モンスター | 同じ発動確率を使うか、発動させないかをGMが選ぶ。 |

<!-- section: rules -->

## 基本ルール

罠を調べるには、正しい場所の捜索を宣言する。一般の非魔法罠は1d6で1なら発見し、1か所に1ターンを要する。同じ罠を調べる機会は各人1回で、魔法の罠にこの発見判定を使うことはない。シーフの小型罠の技能とは別に扱う。

発動させ得る行動があれば、GMが1d6で確認し、1〜2で罠が発動する。同じ場所を順に通る場合も、発動するか全員が通り終えるまで各人について確認する。発動後のダメージは通常自動であり、罠を通常の戦闘の攻撃段階へ組み込むものではない。モンスターについては、同じ確率で発動するか、発動させないかをGMが選ぶ。
