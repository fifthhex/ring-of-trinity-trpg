---
rule_id: "RL-CHR-001"
title: "能力値・初期HP・所持金と作成時の記録"
category: "CHR"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/chr/rl-chr-001.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B5", "pdf": 7}, {"book": "Basic", "printed": "B6", "pdf": 8}, {"book": "Basic", "printed": "B7", "pdf": 9}, {"book": "Basic", "printed": "B13", "pdf": 15}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節のB/X既定採用方針。承認済みRoT仕様を優先し、種族・クラス変換や未承認のGM助言等を除く確定範囲を生成する。 docs/decisions/2026-11-09-bx-character-and-monster-xp.mdのPCのACに対する2026-11-09承認を反映する。 docs/decisions/2026-11-09-bx-character-and-monster-xp.mdの初期呪文に対する2026-11-09承認を反映する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと、RSBが明示する関連表・手順を本稿の機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接照合やContentの承認結果ではない。"
bx_default_scope: "能力値を決める順序、初期HPの計算、初期XP・資金、初期呪文と作成時の記録。クラス・種族は関連CLSを参照し、ACは承認済みRoT仕様を用いる。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の作成時の記録・計算としてfalseとする。", "初期HPの振り直しやクラス別の未確認事項を未確定のまま一般手順へ混入させない。", "セービング・スローはdocs/saving-throws/README.mdの正式仕様を参照し、B/Xの下降表を作成時の判定方式として採用しない。", "Sourceの文順や原典の例示は再利用せず、記録・適用する目的に合わせて独立起草する。"]
terminology_notes: "能力値名、主要能力値、クラス名、アラインメント、言語名等は、現用語集と許可されたSourceの意味に対応する説明用表記として使用する。個別訳語承認はNOT VERIFIED。B/X由来語とSRDの同名語の機械的意味の同一性や正式訳語の承認を認定しない。GM・セービング・スロー等の既存承認表記は尊重する。"
unresolved_issues: ["クラス・種族のRoTでの具体的な構成、クラス別HD、必要XP、固有能力はCLSの各Contentを正本とする。プレイヤー向けの構成はdocs/decisions/2026-11-05-race-as-class.mdによりrace-as-class（内部の構成はrace-and-class）とし、B/X対応3組合せはdocs/decisions/2026-11-02-cls-bx-baseline.mdの承認範囲でCLS-002等が扱う。エルフの最終構成、追加予定のrace-as-class、対象外の組合せは未確定。本稿だけで完全なキャラクター作成が完結するとは扱わない。", "初期呪文は人間／マジック・ユーザーとB/X互換エルフの範囲で確定。その他のRoT独自構成への適用は本承認の対象外。", "通常防具・盾・敏捷力のACはEQP-001・CHR-003、命中判定はCBT-012・015を参照する。命中判定の確認範囲外AC・未承認の構成は補完しない。", "初期HDの出目1・2についてのGMによる任意の振り直し許可は、原典由来の助言としての採用範囲を確認できず、本稿の確定範囲から除く。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行の正式IDと既定採用方針を使用し、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定の掲載を個別に承認する根拠は確認していないため、gm-guidance節は設けない。原典由来の任意の助言を必須処理に変更しない。"
verification_scope: "従来の検証記録：対応Source、CHRの索引・ID対応、既定採用方針、構造仕様、用語集・関連決定記録・執筆ガイド、必要な共通仕様と関連原稿に限定。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。 2026-11-09：Basic B7・B12の購入者透かし除外テキスト、関連Source、EQP-001・CHR-001・003・CBT-011・012・CLS-002・TRS-005をACの範囲で照合。命中方式・特殊条件は変更しない。 2026-11-09：初期選択と呪文書はBasic B5・B16、既存の追加習得との境界はExpert X11の購入者透かし除外テキストと関連Sourceで照合。CHR-001・CLS-001・002・SPL-001・005・CLS-007の対象・使用数・参照を確認。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 能力値・HP・資金

| 項目 | 内容 |
| --- | --- |
| 能力値の決定 | 能力値ごとに3d6を振り、出た値を書き留める。振る順は筋力、知力、判断力、敏捷力、耐久力、魅力とする。出目を自由に並べ替える手順ではない。 |
| クラス選択後 | 選んだクラスの1レベルの能力を記録する。具体的な種族・クラス仕様は本稿の確定範囲外。 |
| 初期呪文 | 人間／マジック・ユーザーとB/X互換エルフ／ファイター+マジック・ユーザーは、1レベルの魔術師呪文を1つ選ぶ。初期呪文書は[RL-SPL-005](../spl/rl-spl-005.md)、準備・消費は[RL-SPL-001](../spl/rl-spl-001.md)による。 |
| 能力値調整 | 選択ルールを使う場合は[RL-CHR-002](rl-chr-002.md)の確認済み範囲で調整し、その後に[RL-CHR-003](rl-chr-003.md)の修正を記録する。 |
| 経験点 | 初期XPは0。次のレベルに必要なXPも記録する。必要量はクラス仕様による。 |
| 初期HP | クラス所定のHDを1個振り、耐久力修正を加える。修正後のHD1個の結果は最低1。クラス別HDと振り直しの可否は本稿では確定しない。 |
| アラインメント | [RL-CHR-004](rl-chr-004.md)に従って選ぶ。 |
| 初期所持金 | 3d6の合計を10倍したgp。30〜180gp。 |
| 装備の購入 | クラスの装備制約と所持金の範囲で購入する。基本価格は[RL-EQP-001](../eqp/rl-eqp-001.md)を参照する。 |
| 記録の仕上げ | [RoT] ACは[RL-EQP-001](../eqp/rl-eqp-001.md)の基礎AC・盾の修正と[RL-CHR-003](rl-chr-003.md)の敏捷力修正から求めて記録する。命中判定は[RL-CBT-012](../cbt/rl-cbt-012.md)・[RL-CBT-015](../cbt/rl-cbt-015.md)、セービング・スローは次の行の参照先による。名前も記録する。 |
| セービング・スローの記録先 | RoTの[正式仕様v0.1b](../../../../docs/saving-throws/README.md)と、その正式データを参照する。本稿では、参照先の判定方式をRSBに再実装したり、その表示分類を新たに決定したりしない。 |

<!-- section: rules -->

## 基本ルール

キャラクター作成では、まず筋力、知力、判断力、敏捷力、耐久力、魅力をこの順に決める。各能力値について3d6を振り、対応する欄へ記録する。振った後で好きな能力値へ配置する方式ではない。

クラスを選んで1レベルの能力を記録する。人間のマジック・ユーザーとB/X互換エルフ／ファイター+マジック・ユーザーは、このとき1レベルの魔術師呪文を1つ選ぶ。選んだ呪文は初期呪文書に収録し、冒険で使うための準備は[RL-SPL-001](../spl/rl-spl-001.md)に従う。能力値調整の選択ルールを使う場合は、その調整を済ませてから修正値を記入する。初期XPは0で、次のレベルに必要なXPも記録する。初期HPはクラス所定のHD1個に耐久力修正を加えた値とし、修正後の結果は最低1になる。

アラインメントを選んだ後、3d6を振って合計を10倍し、初期所持金のgpを求める。資金は30〜180gpの範囲となる。クラスの装備制約と所持金に従って購入を済ませ、必要な判定値と名前を記録する。

装備が決まったら、[RL-EQP-001](../eqp/rl-eqp-001.md)の基礎ACと盾の修正に、[RL-CHR-003](rl-chr-003.md)の敏捷力による上昇型AC修正を加えて記録する。命中判定には[RL-CBT-012](../cbt/rl-cbt-012.md)と[RL-CBT-015](../cbt/rl-cbt-015.md)、セービング・スローにはRoTの正式仕様を参照する。クラス別HD・必要XP・種族とクラスの対応はCLS、初期呪文は関連する魔法仕様に従う。
