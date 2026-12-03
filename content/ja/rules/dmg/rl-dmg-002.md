---
rule_id: "RL-DMG-002"
title: "部屋の内容と財宝の有無"
category: "DMG"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/dmg/rl-dmg-002.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B52", "pdf": 54}, {"book": "Expert", "printed": "X53", "pdf": 55}]
adoption_basis: "docs/decisions/2026-11-02-dmg-mechanics.md。2026-11-02のオーナーのJ01〜J10・K01〜K07および正式実行許可に従う。対象外の能力・判定は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本文内RSBと明示的に参照する関連表・手順を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果とは区別する。"
unresolved_issues: ["過去のID・配置等の一次決定記録の確認はNOT VERIFIED。今回の明示承認と区別する。", "限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常のGM用手順としてfalseとし、原典の選択肢を必須化しない。", "機械的データを抽出してRSBを作り、本文を使用目的から独立起草した。原典の例示・文順は転載・翻案しない。"]
terminology_notes: "再構築済み docs/glossary.csv と docs/glossary.md を参照し、個別承認の範囲を尊重する。用語集掲載・draft状態だけで正式承認を推定しない。セーブ表記・タグ、数字・符号・単位は現行ガイドに従う。"
gm_guidance_basis: "RoT独自のGM裁定の承認を確認できないためgm-guidance節は設けない。手順の成立に必要な原典のGM判断と、未承認の独立したGM助言を区別する。"
verification_scope: "B52・X53の配置手順とSource・既存表を照合し、J02に基づく003参照を追加。全カテゴリの再帰監査や別エージェント監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 部屋を無作為に埋める手順

| 項目 | 内容 |
| --- | --- |
| 適用 | 主要な遭遇を配置した後、残りの部屋を無作為に決める場合の手順。GMが内容を選んで配置することもできる。 |
| 第1判定 | 1d6を振り、下の「部屋の内容」で結果を決める。 |
| 第2判定 | モンスター・罠・空のいずれかなら、別の1d6を振り「財宝の有無」の対応列を確認する。 |
| 特殊の扱い | 特殊には財宝判定列がない。通常の3列へ代入せず、内容と財宝の有無をGMが設計する。単なる罠とは区別する。 |
| モンスター | 種類は [階層別遭遇表（RL-DMG-006）](rl-dmg-006.md) などで決められる。モンスターがいる部屋の財宝は、そのモンスターの財宝タイプを使う。 |
| 罠 | 空室にも、財宝を置いた場所にも配置できる。採用する例の条件は[配置・罠の助言（RL-DMG-003）](rl-dmg-003.md)を参照する。 |
| 無防備な財宝 | モンスターがいない部屋で財宝ありとなった場合は [無防備な財宝（RL-DMG-004）](rl-dmg-004.md) を参照する。 |
| 関連表 | 下記「部屋の内容」「財宝の有無」を本RSBの関連表とする。 |

#### 部屋の内容

| 1d6 | 内容 |
| --- | --- |
| 1〜2 | モンスター |
| 3 | 罠 |
| 4 | 特殊 |
| 5〜6 | 空 |

#### 財宝の有無

| 次の1d6 | モンスターあり | 罠 | 空 |
| --- | --- | --- | --- |
| 1 | 財宝あり | あり | あり |
| 2 | あり | あり | なし |
| 3 | あり | なし | なし |
| 4〜6 | なし | なし | なし |

<!-- section: rules -->

## 基本ルール

部屋を無作為に埋めるときは、内容と財宝を別々に決める。まず1d6で部屋の内容を調べ、次の1d6は、その内容に対応する財宝の列で読む。二つの判定を一度の出目で済ませない。

「特殊」が出た部屋は、通常の財宝表に対応列がない。GMがその部屋の役割と財宝を設計し、他の列の確率を推測で当てはめない。罠の場合も、財宝の有無と罠の配置を分けて扱える。

財宝がある部屋でも、モンスターがいる場合といない場合では参照先が異なる。前者はモンスターの財宝タイプ、後者はRL-DMG-004の階層別表を使う。
