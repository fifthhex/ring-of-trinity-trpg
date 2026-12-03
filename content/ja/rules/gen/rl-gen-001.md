---
rule_id: "RL-GEN-001"
title: "ダイスの使い方と表記（d4〜d20、nDm、d%）"
category: "GEN"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/gen/rl-gen-001.md"
source_language: "ja"
bx_pages:
  - book: "Basic"
    printed: "B4"
    pdf: 6
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdおよびprompts/rot-category-content-generation.md第0節のB/X既定採用方針。ダイス表記と出目の読み方を採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、本稿のRule Stat Blockを機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。本稿の承認状態や今回のPDF直接照合結果を示すものではない。"
editorial_decisions:
  - "inventoryのoptional_ruleは空欄。通常のダイス表記・読み方を扱い、選択ルールの導入ではないため、構造仕様第4.1節に基づきfalseとする。空欄の一律変換は行わない。"
  - "原典の例示を再利用せず、追加の数値例は設けない。"
  - "d4の読み方は、Sourceで確認できる下辺を読む型を対象として記述する。"
unresolved_issues:
  - "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行の正式IDとB/X既定採用方針を使用し、欠落記録の内容は復元していない。"
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないため、GM裁定の指針節は設けない。"
verification_scope: "対応Source MD、GENの索引・ID対応、現行の構造仕様と採用方針、用語・執筆ガイドを照合。原典PDFの直接再照合および独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ダイスの使い方と表記

| 項目 | 内容 |
| --- | --- |
| ダイスの種類 | d4、d6、d8、d10、d12、d20を使う。dに続く数字は面の数を表す。 |
| nDm | m面体ダイスをn個振り、出目を合計する。 |
| 通常の出目 | d4を除き、上面の数字を読む。d10単独の出目が0なら10と読む。 |
| 下辺を読む型のd4 | 見えている3面の下辺に共通する数字が出目となる。 |
| d%の手順 | d10を2回振る。1回目の数字を十の位、2回目の数字を一の位とする。各桁の0は0として読み、両方が0のときだけ100とする。 |
| d%の結果 | 1〜100。単独のd10で0を10と読む処理は、d%の各桁には適用しない。 |

<!-- section: rules -->

## 基本ルール

ダイスを振る指示は、個数と面の数を組み合わせたnDmという形で示す。nは振る個数、mは各ダイスの面数であり、出目の合計を結果として使う。使うダイスはd4・d6・d8・d10・d12・d20である。

d%は百分率用の1〜100を求める表記である。d10を続けて2回振り、十の位、一の位の順に数字を並べる。0はその桁の0として使うが、00だけは100になる。

個々のダイスの出目は、通常は上面の数字で読む。d10を単独で使う場合は、0を10として扱う。下辺を読む型のd4では、見えている3つの面の下辺に同じ数字があり、それを出目として読む。
