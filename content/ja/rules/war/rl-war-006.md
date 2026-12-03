---
rule_id: "RL-WAR-006"
title: "海上の追跡と接近"
category: "WAR"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/war/rl-war-006.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X64","pdf":66}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。不一致・未確定部分を補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的条件の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。今回の照合範囲、採用状態、独立監査とは区別する。"
editorial_decisions: ["RSBに条件・結果・例外を整理し、本文はプレイ時の用途から独立起草する。原典の文順・段落・具体例は再使用しない。","004だけを選択ルールとし、通常の手順と代替方式を重ねて適用しない。cnのメートル法併記は未決のため原単位を保持する。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。船種・職能は既存EQP・CAMと同じ説明用表記を使う。船体ポイントは本稿の耐久値を指し、その表記はdocs/decisions/2026-11-08-ship-combat-terms.mdによる。"
unresolved_issues: ["30フィートで距離を詰め切るラウンドの端数、隣接を越えて移動する場合等の未指定処理は補完しない。","過去のO-05・O-06、ID・配置等の一次決定記録はNOT VERIFIED。台帳の承認報告を撤回せず、現在の既定採用方針と確認できる機械的仕様を根拠とする。","限定承認外の船種名等の個別訳語承認はNOT VERIFIED。用語集への掲載から正式承認を推定しない。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と任意の選択を区別する。"
verification_scope: "対応Source、正式索引・ID対応、必要な既存EQP・CAM・ADV・CBTと承認済み仕様を照合。Expert X63・X64（PDF65・66）の必要範囲を入力前確認済みの安全な範囲で直接確認。X64の天候表上部は画像も確認。X9・X10は必要な船舶説明を直接確認したが、価格表・X26の今回のPDF全面再照合と独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 回避失敗後に距離を詰める

| 項目 | 内容 |
| --- | --- |
| 開始 | [RL-WAR-005](rl-war-005.md)の回避に失敗した後。発見時の距離から接近を始める。晴天の通常距離は300yd（274.3m）。 |
| 最小の接近 | 追跡船が0〜30'（0.0〜9.1m）／ラウンドの速度差区分にある場合、または追われる船より遅い場合も、毎ラウンド30'（9.1m）＝10yd（9.1m）接近する。 |
| 大きい速度差 | 追跡船の方が30'（9.1m）／ラウンドを超えて速い場合は、その速度差で接近する。 |
| 接近後 | 射程・隣接の条件を満たした行動は[RL-WAR-007](rl-war-007.md)の確定範囲を参照する。 |

<!-- section: rules -->

## 基本ルール

追跡が始まったら、まず発見時の船同士の距離を確認する。追跡船が大きく速い場合は、その速度差だけ距離を詰める。速度差が30フィート（9.1m）／ラウンドまでなら、接近量は30フィート（9.1m）となる。

原典では追跡船の方が遅い場合にも、同じ接近量を指定している。通常の相対速度の計算へ訂正せず、この海上追跡の特殊な手順として扱う。距離が縮まったら、射程や接舷の条件を別に確認する。
