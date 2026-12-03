---
rule_id: "RL-ADV-011"
title: "飢えの影響（GM指針）"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-011.md"
source_language: "ja"
bx_pages: [{"book": "Expert", "printed": "X51", "pdf": 53}]
adoption_basis: "オーナーが2026-11-01に正式承認したJ-01を、今回の「ADVカテゴリの正式承認6項目を反映する」指示に従って実装する。飢えへの対処を原典由来の任意のGM助言として条件付き採用する。指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、本文内RSBと明示的に参照する手順を正本とする。"
source_extraction_status: "Source MDのextraction_statusと出典欄はVERIFIED。inventoryのverification_statusはPARTIAL。今回は原典PDFを直接再照合していない。"
editorial_decisions:
  - "2026-11-15：docs/decisions/2026-11-15-source-advice-marker.mdにより、原典由来の助言を記したRSBの見出しに[互換]を付けた。助言の内容と任意性は変更していない。"
  - "inventoryのGM_GUIDANCE／BX_DM_ADVICE分類を維持し、分類キーをフロント・マターに追加しない。"
  - "inventoryのoptional_ruleは空欄。構造仕様とGEN-003・CHR-006の運用に従い、原典由来の助言の任意性と選択ルール分類を区別してfalseとする。任意性はRSBと本文に明記する。"
  - "原典由来の助言なのでRSB見出しに表示マーカーを付けない。食料確保・休息・移動・HPの既存手順は参照し、飢えの固定修正へ転用しない。"
  - "機械的要素と承認された範囲を整理して独立起草し、Sourceの文順や原典の文章表現を再利用しない。"
unresolved_issues:
  - "影響の開始日、命中修正値、移動低下率、HP減少量・周期、回復・解除条件はSourceから確定できず、本稿でも定めない。"
  - "休息不足等の影響との重複処理は未確定。既存のペナルティや自然治癒の停止条件を自動転用しない。"
  - "索引が参照する過去のID・配置等の指示の本文はdocs/decisions/2026-11-09-approval-evidence-from-session-logs.mdで確認した（B4-05）。当時の決定記録ファイルは未配置。今回の内容採用はJ-01を根拠とし、過去の記録を復元しない。"
source_examples_recorded: "命中への悪影響、継続的HP減少、移動低下を、GMが選べる影響例として示す（2026-12-02、ISS-000399の修正で例の数と順を変更）。自動適用の一覧にはしない。"
terminology_notes: "現用語集・日本語記述ガイドと既存ADV・CBTの用語を参照する。説明用表記の個別承認を一括して認定しない（未確認分はNOT VERIFIED）。"
gm_guidance_basis: "J-01はB/X原典由来のGM助言の承認であり、RoT独自のGM裁定ではないためgm-guidance節は設けない。"
verification_scope: "対応Source、索引、構造仕様、今回の承認事項、既存ADV13件の関連手順とCBT-017を照合する。原典PDF直接再照合、独立監査、全リポジトリの来歴監査は未実施。"
verification_notes: "inventoryのapproval_content等は今回更新しない。SourceのVERIFIEDと今回の内容承認・自己検証を区別する。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 食料不足の影響を選ぶ

| 項目 | 内容 |
| --- | --- |
| 対象・任意性 | 食料が不足したとき、GMが状況に応じて影響を選んでもよい。原典由来の助言であり、決まった影響を自動適用する方式ではない。 |
| 影響の例 | 攻撃を当てにくくなる、HPが少しずつ失われる、移動が遅くなる、など。すべてを適用する必要はない。 |
| 数値と終了条件 | 発生までの日数、命中修正、移動の低下率、HP減少量・周期、回復・解除条件は本稿では定めない。 |
| 食料の確保 | [RL-ADV-010](rl-adv-010.md)の採集・狩猟を参照する。 |
| 休息・自然治癒 | [RL-ADV-006](rl-adv-006.md)の休息不足と[RL-ADV-007](rl-adv-007.md)の自然治癒は、それぞれの条件による。飢えの影響へ既存ペナルティを自動転用したり、飢えだけを理由に自然治癒を停止したりしない。 |
| 移動・HP | 野外移動は[RL-ADV-008](rl-adv-008.md)、HPへの反映は[RL-CBT-017](../cbt/rl-cbt-017.md)を参照する。既存の計算や死亡処理を変更しない。 |

<!-- section: rules -->

## 基本ルール

食料の不足が冒険へどう影響するかは、その状況に合わせてGMが扱う。影響の例には、攻撃を当てにくくなる、HPが少しずつ失われる、移動が遅くなる、などがある。GMは状況に合うものだけを選べばよく、すべてを適用する必要はない。

この助言には、影響の開始日や固定の修正値、HPを失う量と間隔、解除の手順は含まれていない。休息不足のペナルティをそのまま飢えへ当てはめることもない。食料を得る手順は[RL-ADV-010](rl-adv-010.md)、通常の休息と自然治癒は[RL-ADV-006](rl-adv-006.md)・[RL-ADV-007](rl-adv-007.md)による。

移動への影響を扱う際も、[RL-ADV-008](rl-adv-008.md)の野外旅行の計算は維持する。HPに影響させる場合は[RL-CBT-017](../cbt/rl-cbt-017.md)に従って反映し、飢えのための別の死亡回避判定は加えない。
