---
rule_id: "RL-SPL-006"
title: "呪文研究の条件・費用・期間・失敗判定"
category: "SPL"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/spl/rl-spl-006.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X51", "pdf": 53}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdおよびprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未確認の変換・解釈・任意GM助言を除くB/X由来の一般ルールを既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと、RSBが明示する関連表・手順を本稿の機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。今回の原典PDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "呪文案提出、GMによる可否・レベル判断、発動可能レベルの上限、費用・時間、冒険の制限と支払い後の失敗判定。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の呪文共通処理を扱い、選択ルールを新設しないため、構造仕様第4.1節に従いfalseとする。", "単価・期間と、その計算表をRSBに置く。費用と時間を費やした後に失敗判定を行う順序を維持する。", "Sourceの文順や原典の例示は再利用せず、準備・適用・処理の目的に沿って独立起草する。"]
terminology_notes: "現用語集・日本語記述ガイドと対応Sourceを照合した説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。マジック・ユーザー、逆呪文、ネーム・レベルは閲覧用用語集の表記。マジック・ユーザーの表記はCHR・CLSとそろえる。"
unresolved_issues: ["失敗率はGMが決め（最低15%）、d%で判定する（2026-11-30オーナー決定、docs/decisions/2026-11-30-research-crafting-failure-rate.md）。再試行時の扱いは定めない。最低15%を一律15%へ置き換えない。", "研究の内容審査で必要なGM判断を保持する。新呪文案の審査のGM指針はRL-SPL-007による（docs/decisions/2026-11-02-spl-mechanics.md。元の承認指示はNOT VERIFIED）。同稿の採用を理由に本稿の手順を省略しない。新しい呪文の効果や修正案も本稿では作成しない。", "各クラスの発動可能な呪文レベルは、RL-CLS-007の使用数表（B/X対応のエルフを含む）による。表にない成長や対象外の種族・クラスの組合せを補わない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行の正式IDと既定採用方針を使用し、欠落した記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定の掲載を個別に承認する根拠は確認していないため、gm-guidance節は設けない。手順の成立に必要な原典由来のGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、SPLの索引・ID対応・原稿、必要な既存CHR・CBT原稿、構造仕様・既定採用方針、正式セービング・スロー仕様、用語集・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 呪文研究

| 項目 | 条件・処理 |
| --- | --- |
| 資格 | 呪文使用者は新しい呪文を研究できる。 |
| 提出 | 研究したい呪文の案を文書にしてGMへ提出する。 |
| GMの判断 | 実現可能性、呪文レベル、バランス上の修正をGMが決める。 |
| 上限 | 研究できるのは、自分で発動できる呪文レベルまでの呪文に限られる。 |
| 費用 | 呪文レベルあたり1,000gp。下表を参照する。 |
| 期間 | 呪文レベルあたり2週間。下表を参照する。 |
| 研究中 | 冒険に参加しない。 |
| 失敗判定の時点 | 費用と時間を費やした後に行う。 |
| 失敗率 | GMが呪文ごとに決める。最低15%。d%を振り、失敗率以下なら失敗。 |

#### 呪文レベル別の費用と期間

| 研究する呪文レベル | 費用（gp） | 期間 |
| --- | --- | --- |
| 1 | 1,000 | 2週間 |
| 2 | 2,000 | 4週間 |
| 3 | 3,000 | 6週間 |
| 4 | 4,000 | 8週間 |
| 5 | 5,000 | 10週間 |
| 6 | 6,000 | 12週間 |

<!-- section: rules -->

## 基本ルール

新しい呪文を研究する呪文使用者は、まず案を文書にしてGMへ提出する。実現できる内容か、どの呪文レベルか、バランス上どのような修正が必要かはGMが決める。研究できるのは、自分が発動できる呪文レベルまでである。

研究には呪文レベルあたり1,000gpと2週間が必要で、その間は冒険に参加しない。費用と時間を費やした後で、失敗判定を行う。

失敗率は、GMが研究する呪文や製作する品ごとに決める。ただし最低15%とする。d%を振り、失敗率以下なら失敗する。
