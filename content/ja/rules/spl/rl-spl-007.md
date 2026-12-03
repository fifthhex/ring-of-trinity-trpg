---
rule_id: "RL-SPL-007"
title: "新呪文研究のGM指針"
category: "SPL"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/spl/rl-spl-007.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X51", "pdf": 53}]
adoption_basis: "2026-11-01のオーナーによる「RoT：SPLカテゴリ残り2件のContent MD生成」の正式承認。新呪文案の実現可否・呪文レベル・必要な調整をGMが審査する指針を採用。書面提出・上限・費用・期間・失敗判定はRL-SPL-006を参照し、独立した数値仕様を追加しない。指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、本稿のRSBと、そこから明示する関連表・手順を本稿の正本とする。GM裁量と適用条件を区別する。"
source_extraction_status: "Sourceのextraction_statusと参照箇所はVERIFIED、inventoryのverification_statusはPARTIAL。今回の原典PDF直接照合や本稿の承認結果と混同しない。"
editorial_decisions: ["2026-11-16：docs/decisions/2026-11-15-source-advice-marker.mdにより、原典由来の助言を記したRSBの見出しに[互換]を付けた。助言の内容と任意性は変更していない。","inventoryのcontent_type=GM_GUIDANCE・origin=BX_DM_ADVICEを維持する。分類はinventoryで管理し、新しいフロント・マター分類キーを追加しない。", "inventoryのoptional_ruleは空欄。構造仕様第4.1節およびGEN-003・CHR-006の運用を照合し、原典由来のGM助言としてfalseとする。任意の助言であることだけを理由にtrueとせず、GM裁量はRSB・本文で明示する。", "個別指示に従い、RSB見出しに表示マーカーを付けず、gm-guidance節を設けない。", "研究の数値・計算方法を再定義せず、RL-SPL-006へ参照を集約する。", "原典の文章表現を転用せず、案の確認・GMの判断・既存手順の適用という構成で独立起草する。"]
terminology_notes: "既存SPL原稿と現用語集を照合する。009の参考例の品目名は今回のオーナー指定を保持し、効果や別の同名物品の仕様まで承認されたとは扱わない。"
unresolved_issues: ["審査の統一基準、具体的な失敗率・判定方式・再試行条件は確認できず、本稿で作成しない。RL-SPL-006に残る種族・クラス等の依存も解消しない。", "索引が参照する過去のID・配置の指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した（B4-05）。当時の決定記録ファイルは未配置。今回の内容採用承認と過去の承認来歴を区別する。"]
gm_guidance_basis: "今回個別に正式承認されたB/X原典由来のGM助言であり、RoT独自のGM裁定ではない。掲載範囲は今回の承認事項に限定し、gm-guidance節を設けない。"
verification_scope: "対応Source、inventory、現行の構造・生成・表示規則、GEN-003・CHR-006の運用、既存SPL-006・008と他のSPL原稿を必要範囲で確認。原典PDF直接再照合およびClaude Code等による独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 新呪文案の審査

| 項目 | GM裁量と適用条件 |
| --- | --- |
| 位置づけ | 原典由来のGM指針。研究案の提出だけで実現や成功を保証するものではない。 |
| 研究手順の参照 | 書面提出、研究できる呪文レベルの上限、費用、期間、失敗判定は[RL-SPL-006](rl-spl-006.md)に従う。 |
| 実現可否 | 案にある魔法が実現可能かどうかをGMが判断する。 |
| 呪文レベル | 案を何レベルの呪文として扱うかをGMが判断する。 |
| 必要な調整 | プレイの均衡のために必要な変更をGMが判断する。未確認の一律基準は設けない。 |
| 手順との関係 | GM審査を理由に、参照先の研究上限・費用・期間・失敗判定等を任意に省略できる規則は追加しない。 |

<!-- section: rules -->

## 基本ルール

新呪文を研究する際、GMは提出された案の実現可否、呪文レベル、プレイの均衡のために必要な調整を判断する。これは原典由来の審査指針であり、案を出せばそのまま実現できるという権利を与えるものではない。

書面での提出から研究上限、費用・期間、失敗判定までの機械的手順は、[RL-SPL-006](rl-spl-006.md)を参照する。本稿はその判断を支える指針であり、GM審査を受けることによって研究手順を任意に省略できるようにはしない。

GMがどのような変更を必要と考えるかは、個々の案について判断する。確認できない審査基準や、独自の失敗率・判定方式・再試行条件はここでは定めない。
