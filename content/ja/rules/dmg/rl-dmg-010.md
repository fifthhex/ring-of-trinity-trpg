---
rule_id: "RL-DMG-010"
title: "野外遭遇の頻度と地形別確率"
category: "DMG"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/dmg/rl-dmg-010.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X57", "pdf": 59}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md および prompts/rot-category-content-generation.md §0。承認済みRoT仕様を優先し、確認済みB/X機械的仕様を既定採用する。未承認のGM助言や種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本文内RSBと明示的に参照する関連表・手順を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果とは区別する。"
unresolved_issues: ["原典の1日3〜4回を超えないようにするという運用上の助言は、独立した採用確認なしに固定の上限へ変更しない。頻度・時刻の管理と地形別の機械的確率を生成範囲とする。", "索引が参照する過去のID・配置・分類等の承認記録は未確認（NOT VERIFIED）。現行IDと既定採用方針を用い、欠落記録を復元しない。", "説明用表記の個別承認は、確認済みの限定承認を除いてNOT VERIFIED。"]
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常のGM用手順としてfalseとし、原典の選択肢を必須化しない。", "機械的データを抽出してRSBを作り、本文を使用目的から独立起草した。原典の例示・文順は転載・翻案しない。"]
terminology_notes: "再構築済み docs/glossary.csv と docs/glossary.md を参照し、個別承認の範囲を尊重する。用語集掲載・draft状態だけで正式承認を推定しない。セーブ表記・タグ、数字・符号・単位は現行ガイドに従う。"
gm_guidance_basis: "RoT独自のGM裁定の承認を確認できないためgm-guidance節は設けない。手順の成立に必要な原典のGM判断と、未承認の独立したGM助言を区別する。"
verification_scope: "DMGの索引・ID対応・差異記録、対象Source、構造仕様・既定採用方針、用語・日本語執筆・単位換算ガイド、必要な既存関連原稿を照合。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 野外の遭遇判定

| 項目 | 内容 |
| --- | --- |
| 担当と頻度 | GMが判定頻度と時刻を管理する。通常は1日1回。配置された遭遇や追加の確認を組み込む場合も、時刻を追跡する。 |
| 発生判定 | 1d6を振り、下記「地形別発生目」で該当する出目なら遭遇。 |
| 海洋 | 出目5は通常の海上遭遇。6は、その日の終わりに上陸する地形の遭遇。終日海上にいる場合、6による陸上遭遇はない。 |
| 種類の決定 | 通常は [野外遭遇表（RL-DMG-011）](rl-dmg-011.md) の地形別主表1d8、副表1d12の順。空中はフライヤーの副表を直接使う。 |
| 未掲載の地形 | 近い種類の地形を用いる。出現数は一行の強さと個々のモンスターの目安からGMが決める。 |
| 遭遇後の処理 | [野外遭遇の手順](../cbt/rl-cbt-005.md)を参照する。発生確率と遭遇距離・不意打ちを同じ判定として扱わない。 |
| 関連表 | 下の「地形別発生目」を本RSBの関連表とする。 |

#### 地形別発生目

| 地形 | 遭遇が発生する1d6 |
| --- | --- |
| 平地・草原 | 6 |
| 森林・川・砂漠・丘陵・不毛地 | 5〜6 |
| 沼地・山岳・密林 | 4〜6 |
| 居住地域・都市 | 6 |
| 海洋 | 5〜6（上記の海洋処理に従う） |
| 空中 | 5〜6（フライヤーの副表へ） |

<!-- section: rules -->

## 基本ルール

野外では通常1日1回、GMがその場所の地形に従って遭遇を確認する。頻度だけでなく、判定する時刻も記録する。遭遇が発生したら、別の表で種類を決め、野外遭遇の距離や不意打ちの処理へ進む。

海洋では5と6の役割が異なる。5は海上の遭遇であり、6はその日の終わりに上陸する地形での遭遇に対応する。終日海上にとどまる日には、6による陸上遭遇を発生させない。

空中の遭遇では地形別主表を経由せず、フライヤーの副表を使う。表にない地形は近い種類を選び、個体数は一行の強さとモンスターの目安を基にGMが決める。
