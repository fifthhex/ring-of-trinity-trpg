---
rule_id: "RL-SPL-004"
title: "同種の呪文効果と魔法の品の併用"
category: "SPL"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/spl/rl-spl-004.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X11", "pdf": 13}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdおよびprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未確認の変換・解釈・任意GM助言を除くB/X由来の一般ルールを既定採用する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと、RSBが明示する関連表・手順を本稿の機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusはVERIFIED、inventoryのverification_statusはPARTIAL。今回の原典PDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "同じ能力を変える呪文の一般的な非加算と、呪文・魔法の品の通常の併用。個別指定を保持する。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の呪文共通処理を扱い、選択ルールを新設しないため、構造仕様第4.1節に従いfalseとする。", "一般に・通常という限定を保持し、一律の非累積・累積禁止へ強化しない。原典の呪文を用いた例示は転載しない。", "Sourceの文順や原典の例示は再利用せず、準備・適用・処理の目的に沿って独立起草する。"]
terminology_notes: "現用語集・日本語記述ガイドと対応Sourceを照合した説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。マジック・ユーザー、逆呪文、ネーム・レベルは閲覧用用語集の表記。マジック・ユーザーの表記はCHR・CLSとそろえる。"
unresolved_issues: ["合算しない効果のうちどれを適用するか、持続の更新など、Sourceが定めない選択・更新処理は補完しない。", "個別の呪文や品の具体的なボーナス・適用条件は本稿で承認しない。正式なPCセーブ表への未承認の追加修正も、本稿の併用原則だけから許可しない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行の正式IDと既定採用方針を使用し、欠落した記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定の掲載を個別に承認する根拠は確認していないため、gm-guidance節は設けない。手順の成立に必要な原典由来のGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "対応Source、SPLの索引・ID対応・原稿、必要な既存CHR・CBT原稿、構造仕様・既定採用方針、正式セービング・スロー仕様、用語集・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 効果の重複と併用

| 組み合わせ・項目 | 扱い |
| --- | --- |
| 同じ能力を変える呪文同士 | 命中、ダメージ、セービング・スロー、モラールなど、同じ値に働く呪文を複数かけても、ふつうは効果を足し合わせない。 |
| 呪文と魔法の品 | 通常は効果を併用できる。 |
| 個別指定 | 明示された例外を、この原則だけで一律に禁止しない。 |
| 未指定の処理 | 合算しない場合の採用効果や持続更新等は、本稿では新たに定めない。 |
| 数値の承認との区別 | 併用の原則は、個別の数値や正式セーブ表への未承認の追加修正を許可するものではない。 |

<!-- section: rules -->

## 基本ルール

効果が重なった場合は、同じ能力を変える呪文同士なのか、呪文と魔法の品なのかを区別する。命中、ダメージ、セービング・スロー、モラールなど同じ値に働く呪文どうしは、ふつう効果を足し合わせない。一方、呪文と魔法の品は通常、効果を併用できる。

これは一般的な扱いであり、個別に明示された例外まで禁じるものではない。また、非加算の場合にどの効果を残すか、持続がどう更新されるかを、この原則から補って決めることはしない。

個々のボーナスや適用条件は、それぞれの承認済み仕様による。本稿は、正式なセービング・スロー表へ未承認の追加修正を組み込む根拠にはならない。
