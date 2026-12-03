---
rule_id: "RL-CAM-012"
title: "掃討地域の巡回と守備隊"
category: "CAM"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cam/rl-cam-012.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X52","pdf":54}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/X機械的仕様を既定採用し、承認済みRoT仕様を優先する。独立した未承認のGM助言・種族クラス変換は補完しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと、そこで明示する関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。抽出状態・内容の採用・今回のPDF直接照合の範囲は別に扱う。"
editorial_decisions: ["通常の機械的手順を扱うためoptional_ruleはfalseとする。参照先のモラール等の選択ルールを必須化しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体的な場面を再使用しない。","既存Contentと管理資料は変更しない。独立したGM助言の個別承認をGEN・DMG等から拡張しない。"]
terminology_notes: "docs/glossary.csv と docs/glossary.md、および現行日本語記述・単位換算ガイドを参照する。従者はRetainerの説明用表記。職能名・建築用語を含む個別訳語の未確認承認はNOT VERIFIEDであり、掲載やdraft値から承認を推定しない。"
unresolved_issues: ["守備隊人数・巡回頻度・掃討成功の独自判定方式は原典に未指定。","O-05の指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した。その他の過去の承認記録の一次証跡はNOT VERIFIED。地域警備のSourceに確認できる手順を既定採用する。","索引が参照する過去のID・配置等の一次決定記録はNOT VERIFIED。欠落記録を復元せず、現在の既定採用方針と確認できる仕様を根拠とする。","限定承認外の個別訳語の正式承認はNOT VERIFIED。"]
gm_guidance_basis: "承認済みRoT独自GM裁定の掲載根拠を確認していないためgm-guidance節を設けない。原典の処理に必要なGM判断と独立した任意助言の採用を区別する。"
verification_scope: "対応Source・inventory・ID対応・差異記録、構造仕様・用語・単位規則、必要な既存関連原稿を照合。原典PDFの全掲載ページの直接再照合・個別能力の全件監査・独立監査は実施していない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 拠点の周辺を保つ

| 項目 | 内容 |
| --- | --- |
| 建築前 | 城のヘクスまたは周辺地域の巣穴を除く。[RL-CAM-011](rl-cam-011.md)の着工条件を参照。 |
| 完成後 | 拠点の周囲も掃討してよい。掃討地域は巡回を続ける限り、モンスターがいない状態を保つ。 |
| 通常の巡回範囲 | 城または要塞から18mi（29.0km）まで。 |
| 難しい地形 | 密林・沼地・山岳の安全には、6mi（9.7km）ごとの守備隊が必要である。 |
| 雇用・維持 | [RL-CAM-010](rl-cam-010.md)を参照する。 |
| 未指定の細則 | 必要な守備隊人数と巡回間隔の固定値はこの規則では定めない。 |

<!-- section: rules -->

## 基本ルール

建築予定地を掃討することと、完成後の周辺警備を分けて扱う。安全を保つ条件は、掃討済みの地域を巡回し続けることである。一度の掃討だけで、その後も無条件に安全になるわけではない。

通常は城または要塞から18マイルまで巡回できる。密林・沼地・山岳では6マイルごとの守備隊配置が必要になるが、この距離条件から兵員数や日々の巡回回数を算出する方式はない。雇用・維持は関連規則を参照し、未指定の細則を補わない。
