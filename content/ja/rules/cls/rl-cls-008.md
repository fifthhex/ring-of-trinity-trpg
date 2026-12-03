---
rule_id: "RL-CLS-008"
title: "種族ごとの最大レベル"
category: "CLS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cls/rl-cls-008.md"
source_language: "ja"
bx_pages: [{"book":"Basic","printed":"B9","pdf":11},{"book":"Basic","printed":"B10","pdf":12},{"book":"Expert","printed":"X7","pdf":9}]
adoption_basis: "docs/decisions/2026-11-16-race-max-level.md。最大レベルを種族ごとに定め（人間14、ドワーフ12、エルフ10、ハーフリング8）、クラスには関係させないオーナーの決定に従う。docs/decisions/2026-11-05-race-as-class.mdの最大レベル20は、この決定で改められた。HP・XP・呪文使用数の扱いはdocs/decisions/2026-11-05-hp-stop-and-multi-class.mdに従う。エルフの最終構成と他の組合せはDeferred。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。原典の抽出状態、今回の採用承認、PDF直接照合の範囲を区別する。"
editorial_decisions: ["2026-11-16：docs/decisions/2026-11-16-race-max-level.mdにより、最大レベルを種族ごとの値（人間14、ドワーフ12、エルフ10、ハーフリング8）に改めた。題名を「クラスの最大レベル」から改め、RSBと本文を書き直した。","種族の固有能力と、クラス側の装備・呪文等の機能を分ける。RoTの限定した対応付けと原典由来の値をRSBで区別する。","既存のセーブ正式仕様は維持し、その計算式をXP・HP・一般マルチ・クラスへ流用しない。","原典の数値・条件から独立した日本語で起草する。原典の文章・段落・具体例は再使用しない。","通常の種族条件としてoptional_ruleはfalse。参照する個別イニシアチヴの任意性は保持する。"]
terminology_notes: "docs/glossary.csv・docs/glossary.mdと現行日本語執筆・単位換算規則を参照。視覚はインフラヴィジョンとして説明し、SRDの同名・類似の能力へ置換しない。今回の承認を用語集全体の一括承認とは扱わない。"
unresolved_issues: ["レベル上昇に必要なXPは、RL-CLS-006の表を正式な値とする（2026-11-30オーナー決定、docs/decisions/2026-11-30-cumulative-xp-adopted.md）。原典にない値を補完しない。","最大レベル到達後のXPの扱いは補完しない。","エルフの単独・マルチ・クラスの最終的な採用範囲、その他のRoT独自の種族・クラス組合せはDeferred。不採用・選択不能とは断定しない。","過去のO-09・B4-05等の承認一次証跡はNOT VERIFIED。今回のApprovedは本対話の新規承認に基づき、過去の証跡を発見した意味ではない。"]
gm_guidance_basis: "原典の機械的仕様と承認済みの限定対応を扱う。新しいGM裁定は追加せずgm-guidance節を設けない。"
verification_scope: "対応Source、既存CLS9件・関連するCHR・CBT・SPL・TRS・ADV・CAM、正式セーブ仕様、構造・ID・表示・用語規則と今回の承認を照合。Basic B9・B10（PDF11・12）、Expert X7（PDF9）の必要部分を安全確認済み範囲で直接照合。全原典ページの全面再照合・独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [RoT] 最大レベル

| 種族 | 最大レベル |
| --- | --- |
| 人間 | 14 |
| ドワーフ | 12 |
| エルフ | 10 |
| ハーフリング | 8 |

| 項目 | 条件・参照 |
| --- | --- |
| 根拠 | [決定記録](../../../../docs/decisions/2026-11-16-race-max-level.md)。最大レベルは種族で決まり、クラスには関係しない。 |
| クラスとの関係 | 同じ種族なら、どのクラスでも最大レベルは同じである。エルフ／ファイター+マジック・ユーザーは共通レベルで10まで上がる。 |
| 成長の値 | HD・固定HP表と呪文使用数表は[RL-CLS-007](rl-cls-007.md)による。XPは[RL-CLS-006](rl-cls-006.md)の表による。 |
| 能力の保持 | 最大レベルに到達したことを理由に、種族固有能力を失う処理は追加しない。[RL-CLS-005](rl-cls-005.md)の条件を用いる。 |
| セーブとの関係 | [正式仕様v0.1b](../../../../docs/saving-throws/README.md)の成長上限（人間14、エルフ10、ドワーフ12、ハーフリング8）は、最大レベルと同じ値である。 |
| 人間の高レベル成長 | 14レベルを超える成長はない。原典の36レベルまでの範囲は採用しない（[RL-CLS-009](rl-cls-009.md)）。 |

<!-- section: rules -->

## 基本ルール

最大レベルは種族ごとに決まり、人間14、ドワーフ12、エルフ10、ハーフリング8である。クラスは関係しない。エルフ／ファイター+マジック・ユーザーは、戦士機能と魔術師機能を別々に取得して合算するのではなく、共通レベルで10まで上がる。

最大レベルに達したキャラクターは、それ以上レベルが上がらない。最大レベルへの到達を能力喪失の条件に変えることもない。セーブの成長上限は最大レベルと同じなので、セーブは最大レベルまで成長する。

この表は、エルフの単独・マルチ・クラスの最終的な採用範囲や、ほかの組合せを選択できるかどうかを確定するものではない。
