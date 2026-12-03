---
rule_id: "RL-ADV-006"
title: "探索・旅行の休息と消耗"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-006.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B19", "pdf": 21}, {"book": "Expert", "printed": "X20", "pdf": 22}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "探索と野外旅行の休息、休息不足の命中・ダメージ修正、強行軍後の休息。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "SRDの休憩や疲労状態へ置き換えず、探索・野外の時間単位を区別する。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["走行後の疲労や他の効果と休息不足の修正を重ねる場合の合算・優先関係はSourceで確認できず、本稿で制定しない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 休息を取る

| 場面 | 必要な休息と影響 |
| --- | --- |
| ダンジョン | 移動5ターンの後に1ターン休む。6ターンに1回、すなわち1時間に1回を休息に使う。 |
| 探索中の休息不足 | 休まない間は命中判定とダメージに-1。休息すれば解除される。 |
| 野外旅行 | 旅行6日につき丸1日休む。休まない一行は遭遇時の命中判定とダメージに-1。 |
| 強行軍 | その日の通常移動距離を1.5倍にできるが、直後の丸1日を休息に使う。 |
| 回避後 | 回避の後にも休息が必要になる場合がある。 |

<!-- section: rules -->

## 基本ルール

ダンジョンでは5ターン移動した後に1ターン休む。6ターンのうち1回、1時間ごとに休息を取る形となる。休まない間は命中判定とダメージに-1を受け、休息すれば解除される。

野外では6日旅行するごとに丸1日を休息に充てる。休まなかった一行は、遭遇時の命中判定とダメージに-1を受ける。強行軍でその日の距離を1.5倍にする場合は、直後に丸1日休まなければならない。

これらの休息を、HPが自動的に回復する別の休憩制度へ読み替えない。走行後の疲労等と複数の修正が重なる場合の計算方法は、本稿では確定していない。
