---
rule_id: "RL-WAR-009"
title: "船体損傷による速度低下"
category: "WAR"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/war/rl-war-009.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X64","pdf":66}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。不一致・未確定部分を補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的条件の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。今回の照合範囲、採用状態、独立監査とは区別する。"
editorial_decisions: ["2026-11-16：オーナー指示により、読者向け原稿に制作向けの版の区分を残さないため、RSBと本文から版（v2・v3）に関する記述を除き、未確定事項へ移した。規則の内容と値、版の区分の扱いは変更していない。","RSBに条件・結果・例外を整理し、本文はプレイ時の用途から独立起草する。原典の文順・段落・具体例は再使用しない。","004だけを選択ルールとし、通常の手順と代替方式を重ねて適用しない。cnのメートル法併記は未決のため原単位を保持する。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。船種・職能は既存EQP・CAMと同じ説明用表記を使う。船体ポイントは本稿の耐久値を指し、その表記はdocs/decisions/2026-11-08-ship-combat-terms.mdによる。"
unresolved_issues: ["漕ぎ手損失による低下を扱うRL-WAR-010はv3指定である。修理・消火の詳細行動を、この処理順だけでv2へ追加しない（2026-11-16にRSBから移した）。", "10%未満の損傷割合や減速量の端数、漕ぎ手損失・浸水等との合成順序は原典に未指定。","台帳のO-06は本項をv2、詳細修理・消火・漕ぎ手損失をv3と区別している。今回その収録区分を変更しない。","過去のO-05・O-06、ID・配置等の一次決定記録はNOT VERIFIED。台帳の承認報告を撤回せず、現在の既定採用方針と確認できる機械的仕様を根拠とする。","限定承認外の船種名等の個別訳語承認はNOT VERIFIED。用語集への掲載から正式承認を推定しない。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と任意の選択を区別する。"
verification_scope: "対応Source、正式索引・ID対応、必要な既存EQP・CAM・ADV・CBTと承認済み仕様を照合。Expert X63・X64（PDF65・66）の必要範囲を入力前確認済みの安全な範囲で直接確認。X64の天候表上部は画像も確認。X9・X10は必要な船舶説明を直接確認したが、価格表・X26の今回のPDF全面再照合と独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 損傷割合と速度

| 項目 | 内容 |
| --- | --- |
| 基準 | 船体ポイントは[RL-WAR-001](rl-war-001.md)の表、船体への損傷は[RL-WAR-008](rl-war-008.md)による。 |
| 低下 | 船体ポイントの10%を損傷するごとに、速度が10%低下する。 |
| 別の原因 | 漕ぎ手の10%損失ごとの漕行速度10%低下は別の規則であり、[RL-WAR-010](rl-war-010.md)に属する。 |
| 処理順 | 修理と消火は、そのラウンドに受けた船体ダメージを反映させてから処理する。 |

<!-- section: rules -->

## 基本ルール

船が損傷したら、船体ポイントの損傷割合に応じて速度も確認する。10%の損傷ごとに速度10%低下という指定を使い、船体ポイントが0以下になった場合の行動不能はRL-WAR-008で扱う。

漕ぎ手が減ったことによる漕行速度の低下は、船体損傷とは原因の異なる規則である。両方の低下や浸水が重なったときの合成式、10%未満の端数の丸め方は本稿では確定しない。
