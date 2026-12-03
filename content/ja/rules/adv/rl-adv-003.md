---
rule_id: "RL-ADV-003"
title: "光源とインフラヴィジョン"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-003.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B21", "pdf": 23}, {"book": "Basic", "printed": "B9", "pdf": 11}, {"book": "Basic", "printed": "B10", "pdf": 12}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "光源の照射範囲・時間・携帯、インフラヴィジョンの性質。PC種族ごとの付与はRL-CLS-005による。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。", "PCのドワーフ、エルフのインフラヴィジョン60フィートは、docs/decisions/2026-11-02-cls-bx-baseline.mdにより種族側へ割り当て、B/X対応3組合せでの付与と範囲の正本をRL-CLS-005とする（docs/decisions/2026-11-08-infravision.md）。非人間モンスターの記載をPCハーフリングへ拡張しない。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 光源

| 項目 | 範囲・時間・携帯条件 |
| --- | --- |
| 松明 | 全方向30'（9.1m）を照らし、6ターン（1時間）持つ。 |
| ランタン | 油1瓶で全方向30'（9.1m）を照らし、24ターン（4時間）持つ。 |
| 携帯 | 誰がどの光源を持つかを記録する。抜いたソードと盾を両方持っているキャラクターは、松明を持てない。 |
| 用具の参照 | [RL-EQP-002](../eqp/rl-eqp-002.md)の灯火の使用条件も参照する。 |

### [互換] インフラヴィジョン

| 項目 | 扱い |
| --- | --- |
| 知覚 | 熱分布を見る能力。暖かいものは明るく、冷たいものほど暗く見える。 |
| 光との関係 | 通常の光や魔法の光の中では役立たない。 |
| 読み書き | 光なしで文字を読むためには使えない。 |
| 非人間モンスター | インフラヴィジョンを持つ。範囲と大きな熱源による妨害は[RL-MON-001](../mon/rl-mon-001.md)を参照する。 |
| PCの種族 | [RL-CLS-002](../cls/rl-cls-002.md)のB/X対応3組合せでは、付与と範囲は[RL-CLS-005](../cls/rl-cls-005.md)による（ドワーフ、エルフは60'（18.3m）、ハーフリングには付与しない）。 |

<!-- section: rules -->

## 基本ルール

暗い場所を進むときは、誰がどの光源を持っているかと、その残り時間を記録する。松明は全方向30フィート（9.1m）を照らし、6ターン（1時間）持つ。ランタンは油1瓶で全方向30フィート（9.1m）を照らし、24ターン（4時間）持つ。抜いたソードと盾を両方持っているキャラクターは、松明を持てない。

インフラヴィジョンは熱の分布をとらえる能力で、温かいものほど明るく、冷たいものほど暗く見える。普通の光や魔法の光が届く場所では働かず、明かりのないところで字を読むこともできない。

非人間モンスターの範囲等は[RL-MON-001](../mon/rl-mon-001.md)を参照する。PCへの付与と範囲は、B/X対応3組合せについて[RL-CLS-005](../cls/rl-cls-005.md)に従い、本稿で重ねて与えない。モンスターの一般記述から新たなPC能力を与えない。
