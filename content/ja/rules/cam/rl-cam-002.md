---
rule_id: "RL-CAM-002"
title: "従者の雇用継続・モラール・経験点"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-002.md"
source_language: "ja"
bx_pages: [{"book":"Basic","printed":"B21","pdf":23},{"book":"Basic","printed":"B22","pdf":24},{"book":"Basic","printed":"B27","pdf":29},{"book":"Expert","printed":"X26","pdf":28}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["XP分配と成長表はRL-CLS-010・RL-CLS-006・RL-CLS-007を参照する。各稿に残る未確定事項を本稿で補わず、PC分の基準を本稿で独自計算しない。","SD-03には雇い主魅力基準を従者に適用する解釈の承認報告がある。元のO-05一次記録はNOT VERIFIED。傭兵へ同じ表を拡張しない。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 冒険後と経験点

| 項目 | 内容 |
| --- | --- |
| モラールの任意性 | [RL-CBT-028](../cbt/rl-cbt-028.md)の選択ルールを使う場合に適用する。一般モラールの判定を必須化しない。 |
| モラールの初期値 | 雇い主の魅力に対応するCBT-028の従者表を参照する。魅力3・4〜5・6〜8・9〜12・13〜15・16〜17・18に対し、モラール4・5・6・7・8・9・10。 |
| 冒険中 | 通常予想される危険を超える場合にだけ従者のモラールを確認する。 |
| 冒険後 | GMが2d6を振り、従者のモラール値を上回れば、その雇い主とは以後冒険しない。 |
| 調整 | 雇い主の待遇や行動に応じ、GMがモラールを調整してよい。独自の固定修正表は設けない。 |
| 恒久的な改善 | 財宝の分け前をまるまる1人分、何度か受け取った場合は、モラールが永続的に1上がることがある。一定回数で自動上昇する条件にしない。 |
| 経験点 | 従者もXPを得て成長する。通常はPC分の1/2。 |
| 分配と補正 | 約束より多く財宝を与えて獲得XPを増やすことはできる。主要能力値によるXP補正も適用する。具体的な補正は[RL-CHR-003](../chr/rl-chr-003.md)の確認済み範囲を参照する。 |

<!-- section: rules -->

## 基本ルール

冒険への参加を続けるかと、冒険から得た経験を処理するかは別に確認する。モラールを使う場合は雇い主の魅力から値を求め、冒険後の2d6がその値を超えた従者は以後その雇い主に同行しない。冒険中の判定は、通常の危険を超える場面が対象となる。

GMは、雇い主の待遇や行動に応じて、従者のモラールを調整してよい。決まった修正の表は設けない。財宝の完全な1人分を何度か与えられた従者は、モラールが恒久的に1上がることがある。決まった回数で自動的に上がるわけではない。

従者の通常のXPはPC分の半分となる。財宝を多く与えることによる増加と主要能力値補正を区別し、クラスの成長表や一般のXP分配方法まで本稿から作らない。
