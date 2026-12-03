---
rule_id: "RL-TRS-002"
title: "貨幣と貴重品の価値"
category: "TRS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/trs/rl-trs-002.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B47", "pdf": 49}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md および prompts/rot-category-content-generation.md §0。承認済みRoT仕様を優先し、個別変更のない確認済み機械的仕様にB/X既定値を採用する。"
stat_block_basis: "docs/specifications/content-md-schema.md。本文内RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "VERIFIED（対応Sourceの記録。今回のPDF直接再照合を示さない）"
unresolved_issues: ["索引が参照する過去のID・配置・個別分類の決定記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針を用い、欠落記録は復元していない。"]
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の財宝手順としてfalseを用いる。原典内の任意の選択を必須手順へ変えない。", "機械的データを抽出してRSBを作成し、本文は利用目的から独立起草した。原典の例示は転載・翻案しない。", "2026-11-22：docs/decisions/2026-11-22-high-value-jewelry.mdにより、通常の生成範囲を超える宝飾品の扱いを[RoT]として採用する。"]
terminology_notes: "再構築済み docs/glossary.csv と docs/glossary.md を参照。GM・セーブ表記および個別決定の対象表記を優先する。他の説明用表記・品名の個別承認はNOT VERIFIEDであり、用語集掲載を正式承認とは扱わない。"
gm_guidance_basis: "掲載範囲を確認できる承認済みRoT独自GM裁定がないため、gm-guidance節は設けない。原典にあるGMの選択権は必須処理と区別する。"
verification_scope: "対応Source、TRS索引・ID対応・差異記録、構造仕様、既定採用方針、執筆・単位換算ガイドを確認。Sourceにある確認状態と今回の検証を区別する。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 貨幣と貴重品の価値

| 項目 | 内容 |
| --- | --- |
| 貨幣の交換比率 | 10cp＝1sp、10sp＝1gp、2ep＝1gp、5gp＝1pp。すなわち100cp＝10sp＝2ep＝1gp＝1/5pp。 |
| 貨幣の形状 | 貨幣は種類によらず、おおむね同じ大きさ・重さである。 |
| 宝石 | 1個ずつd%を振り、下記の宝石価値表で単価を決める。 |
| 宝飾品 | 1個の価値は3d6×100gp（300〜1,800gp）。 |
| 損傷 | 強い熱や衝撃を受けたときなどに宝飾品が損傷した場合、価値は半分になる。 |
| 構成の変更 | GMは宝石・宝飾品の総価値を保ったまま、個数と単価を組み替えてよい。 |
| 参照表 | 下記「宝石価値」を本RSBの関連表とする。 |

#### 宝石価値

| d% | 1個の価値（gp） |
| --- | --- |
| 01〜20 | 10 |
| 21〜45 | 50 |
| 46〜75 | 100 |
| 76〜95 | 500 |
| 96〜00 | 1,000 |

### [RoT] 高価な宝飾品

| 項目 | 内容 |
| --- | --- |
| より高価な宝飾品 | 通常の生成で得られる上限の1,800gpを超える宝飾品を置くかどうかは、GMが決める。そうした品の価値・出現確率・上限は定めない。 |

<!-- section: rules -->

## 基本ルール

財宝を評価するときは貨幣を交換比率に従って換算し、宝石と宝飾品を個別に評価する。貨幣の種類によって価値は異なるが、大きさや重さはおおむね共通している。

宝石は価値表、宝飾品は3d6×100gpで価値を決める。宝飾品が、強い熱や衝撃を受けたときなどに損傷した場合は、価値が半分になる。

総額が決まった後、GMはその額を保ちながら貴重品の構成を変えられる。多数の安価な品を少数の高価な品へまとめる場合も、元の総額と変更後の総額を区別して記録する。

## [RoT] 高価な宝飾品

通常の生成で得られる上限の1,800gpを超える宝飾品を置くかどうかは、GMが決める。そうした品の価値・出現確率・上限は定めない。
