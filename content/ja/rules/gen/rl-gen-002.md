---
rule_id: "RL-GEN-002"
title: "レベルという語の意味と使い分け（経験・モンスター・呪文・ダンジョン）"
category: "GEN"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/gen/rl-gen-002.md"
source_language: "ja"
bx_pages:
  - book: "Basic"
    printed: "B4"
    pdf: 6
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdおよびprompts/rot-category-content-generation.md第0節のB/X既定採用方針。4種類のレベルの定義を採用し、原典由来の任意のGM助言は個別承認のあるRL-GEN-003へ参照する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、本稿のRule Stat Blockと、明示的に参照するRL-GEN-003の助言をそれぞれの適用範囲で正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。本稿の承認状態や今回のPDF直接照合結果を示すものではない。"
editorial_decisions:
  - "inventoryのoptional_ruleは空欄。用語の通常の定義を扱い、選択ルールの導入ではないため、構造仕様第4.1節に基づきfalseとする。"
  - "特殊能力による評価の任意の変更はRL-GEN-003に集約し、本稿から参照する。"
  - "原典の呪文名・階層を使った例示は再利用せず、追加の例示は設けない。"
terminology_notes: "経験レベル（T0531）、呪文レベル（B/XのT0582）、ヒット・ダイス（T0528）の個別訳語承認はNOT VERIFIED。用語集と対象Sourceの意味に対応する説明用表記であり、正式訳語の承認やSRD側の同名語との同一性は認定しない。モンスター・レベルとダンジョン・レベルも説明用表記として使用する。"
unresolved_issues:
  - "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行の正式IDとB/X既定採用方針を使用し、欠落記録の内容は復元していない。"
  - "terminology_notesに記録した説明用表記の正式な訳語承認は未確認。定義の採用と訳語の正式承認を区別する。"
gm_guidance_basis: "原典由来の任意の助言はRL-GEN-003に従う。RoT独自のGM裁定は追加せず、GM裁定の指針節は設けない。"
verification_scope: "対応Source MD、GENの索引・ID対応、現行の構造仕様と採用方針、RL-GEN-003の個別承認、用語集と関連する用語決定記録・執筆ガイドを照合。原典PDFの直接再照合、他カテゴリの機械的仕様の監査および独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] レベルの意味

| 用語 | 意味・扱い |
| --- | --- |
| 経験レベル | 経験点（XP）の獲得によって到達するキャラクターの成長段階。プレイヤー・キャラクターは1レベルから始める。 |
| 呪文レベル | 呪文の難しさを示す。術者の経験レベルとは別の区分である。 |
| モンスター・レベル | モンスターの強さの目安。基本的にはヒット・ダイス（HD）の数で表す。特殊能力を考慮する任意の助言は[RL-GEN-003](rl-gen-003.md)を参照する。 |
| ダンジョン・レベル | 階層の深さと難しさの目安。おおむね階層の深さと同程度のHDのモンスターがいることを想定するが、そのHDのモンスターだけを配置する強制規則ではない。 |

<!-- section: rules -->

## 基本ルール

「レベル」は、何について述べるかによって意味が異なる。キャラクターの成長、呪文の難しさ、モンスターの強さ、ダンジョンの階層を区別して使う。

キャラクターは、必要な経験点（XP）を得ることで経験レベルが上がる。プレイヤー・キャラクターの開始時の経験レベルは1である。一方、呪文レベルは呪文自体の難しさを表し、使い手の経験レベルを表すものではない。

モンスターの強さをレベルで示すときは、基本的にそのヒット・ダイス（HD）の数を目安とする。特殊能力を考慮して評価を高める場合の任意の助言は、[RL-GEN-003](rl-gen-003.md)で扱う。

ダンジョンでは、深さに応じた階層をレベルと呼び、難しさの目安にもする。その階層と同程度のHDのモンスターがいることをおおむね想定するが、配置するモンスターのHDを厳密に揃える決まりではない。
