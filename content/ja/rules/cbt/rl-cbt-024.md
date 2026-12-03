---
rule_id: "RL-CBT-024"
title: "ランス突撃"
category: "CBT"
bx_pages: [{"book":"Expert","printed":"X25","pdf":27}]
source_md: "references/bx-source/cbt/rl-cbt-024.md"
source_language: "ja"
output_language: "ja"
source_extraction_status: "VERIFIED（Source MDの記録。今回PDFを再照合した判定ではない）"
adoption_basis: "2026-10-30の本作業指示§5：承認済みRoT仕様を優先し、個別変更仕様がない箇所にはSource MDのB/X機械的仕様を既定値として採用する。"
stat_block_basis: "本作業指示§9・§12：本文内のMarkdown Rule Stat Blockと、そこから参照する表が機械的仕様の正本。旧RSB用YAMLは作成しない。"
optional_rule: false
editorial_decisions: ["Sourceの騎乗した戦士に適するという説明を、ファイター限定の使用条件とは扱わない。騎乗・地形・距離などの既存条件を維持する。","Sourceが指摘するモンスターの突撃との境界差を維持する。他カテゴリの原稿は追跡しない。"]
source_issues_recorded: "距離はX25では20ヤード「より遠い」。X27のモンスター突撃の20ヤード「以上」と勝手に統一しない。"
source_examples_recorded: "原典の説明を統合ルール詳細に含めた。"
terminology_notes: "GM・セーブの既存承認を優先した。用語集全体は未承認。その他の用語は閲覧用用語集およびSourceの意味に対応する編集用表記であり、正式な訳語承認を新たに認定しない。未確認の個別承認はNOT VERIFIED。"
gm_guidance_basis: "承認済みRoT独自方針を確認できないため、GM裁定の指針節は設けない。原典の任意の助言・例示は機械的な必須処理と区別する。"
verification_scope: "このファイルのSource、CBT内の必要な関連Source・生成原稿、既存の共通規約。原典PDF再照合、他カテゴリの整合性監査、全リポジトリの来歴監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ランス突撃

| 項目 | 内容 |
| --- | --- |
| ルール | ランス突撃 |
| 使用 | 騎乗してランスで行う突撃。 |
| 地形条件 | 開けていて、おおむね平坦であること。 |
| 距離条件 | 相手までの距離が20yd（18.3m）を超えること。ちょうど20ydは含まない。 |
| 命中時 | 突撃のダメージは2倍。 |
| 条件外 | 突撃条件を満たさない場合、ランスはスピアとして扱う。 |
| 武器別ダメージ | 選択ルールでのランスの基礎ダメージは1d6。 |

<!-- section: rules -->

## 基本ルール

ランスの突撃は、距離を取って騎乗の勢いを使える場所で行う。使用者が騎乗しており、前方が開け、おおむね平坦で、相手まで20ヤード（18.3m）を超える距離があることを確認する。

条件を満たした突撃が命中した場合は、ダメージを2倍にする。距離がちょうど20ヤードの場合は、この突撃条件を満たさない。条件を満たさない使用はスピアとして処理する。武器別ダメージを採用する場合のランスの基礎値は1d6である。
