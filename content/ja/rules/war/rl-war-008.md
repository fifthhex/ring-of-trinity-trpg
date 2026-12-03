---
rule_id: "RL-WAR-008"
title: "船体ポイント・沈没と船体ダメージ"
category: "WAR"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/war/rl-war-008.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X63","pdf":65},{"book":"Expert","printed":"X64","pdf":66}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。不一致・未確定部分を補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的条件の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。今回の照合範囲、採用状態、独立監査とは区別する。"
editorial_decisions: ["RSBに条件・結果・例外を整理し、本文はプレイ時の用途から独立起草する。原典の文順・段落・具体例は再使用しない。","004だけを選択ルールとし、通常の手順と代替方式を重ねて適用しない。cnのメートル法併記は未決のため原単位を保持する。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。船種・職能は既存EQP・CAMと同じ説明用表記を使う。船体ポイントは本稿の耐久値を指し、その表記はdocs/decisions/2026-11-08-ship-combat-terms.mdによる。"
unresolved_issues: ["通常ダメージ5点換算の端数処理は未指定。切り上げ・切り捨て、別の攻撃との合算等を補完しない。","台帳ではO-06のv2収録範囲とされる。元の一次記録は未確認であり、詳細修理・消火等のv3指定を本稿へ取り込まない。","過去のO-05・O-06、ID・配置等の一次決定記録はNOT VERIFIED。台帳の承認報告を撤回せず、現在の既定採用方針と確認できる機械的仕様を根拠とする。","限定承認外の船種名等の個別訳語承認はNOT VERIFIED。用語集への掲載から正式承認を推定しない。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と任意の選択を区別する。"
verification_scope: "対応Source、正式索引・ID対応、必要な既存EQP・CAM・ADV・CBTと承認済み仕様を照合。Expert X63・X64（PDF65・66）の必要範囲を入力前確認済みの安全な範囲で直接確認。X64の天候表上部は画像も確認。X9・X10は必要な船舶説明を直接確認したが、価格表・X26の今回のPDF全面再照合と独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 船体ポイントの減少と行動不能

| 項目 | 内容 |
| --- | --- |
| 船体ポイント | 損傷・浸水に耐える量。[RL-WAR-001](rl-war-001.md)の船舶表を参照する。HPと同じ数値へ置き換えない。 |
| 0以下 | 1d10ラウンドで沈む。自力で移動できず、搭載兵器でも攻撃できない。 |
| 乗員 | 船体ポイント0以下でも個人武器は通常どおり使える。乗員全員が即座に行動不能になる意味ではない。 |
| 通常ダメージからの換算 | 多くの巨大海生生物と一部の魔法の攻撃は、別の指定がなければ通常ダメージ5点につき船体ポイント1。端数の処理は未指定。 |
| 専用の船体ダメージ | 投石機等で直接指定された船体ポイントのダメージは、上の換算を重ねない。[RL-WAR-007](rl-war-007.md)を参照。 |
| 損傷中の速度 | [RL-WAR-009](rl-war-009.md)の船体損傷を参照する。 |
| 水中の行動 | 水泳等の確定範囲は[RL-ADV-012](../adv/rl-adv-012.md)。新しい溺死までの時間は定めない。 |

<!-- section: rules -->

## 基本ルール

船への損傷は船体ポイントへ記録する。船体ポイントを直接失う攻撃と、通常ダメージから換算する攻撃を最初に分ける。5点につき1点の換算は、指定された巨大海生生物等の攻撃の条件であり、すべての武器へ一律に適用する規則ではない。

船体ポイントが0以下になった船は、その時点で自力移動と搭載兵器の攻撃ができなくなり、1d10ラウンドで沈む。乗員の個人武器まで使用不能にはならない。沈没する船からの行動について、ここにない脱出判定や溺死時間は補完しない。
