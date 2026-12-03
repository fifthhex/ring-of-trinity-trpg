---
schema_version: ms-0.5
id: ms-spell-fire-ball
type: spell
title: ファイアー・ボール
language: ja
status: generated
source_content:
  - path: content/ja/spell/fire-ball.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "手前での着弾と、半分にしたダメージの端数の切り捨てはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ファイアー・ボール（T0668）は2026-11-08の決定記録（Fire Ballの日本語表記）で承認済み。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ファイアー・ボール</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 直径40'（12.2m）（半径20'（6.1m））の球 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功するとダメージ半分 |

<span class="spell-name">ファイアー・ボール</span>は、炎の球を炸裂させる呪文である。

術者は、240フィート（73.2m）以内の生物、床、壁、物のいずれかを目標にして火の玉を放つ。火の玉が目標に当たると、着弾点を中心に、直径40フィート（12.2m）（半径20フィート（6.1m））の球の範囲を炎で包む。

火のダメージは術者レベル1につき1d6点で、範囲内の生物全員が受ける。たとえば術者が8レベルなら8d6点である。<span class="saving-throw">【呪文】</span>セーブに成功した生物は、受けるダメージが半分になる。

## [RoT] 手前での着弾

火の玉が狙った目標に届く前に生物や物に当たった場合は、その位置を中心に炸裂する。

## [RoT] 半減の端数

セーブに成功してダメージを半分にした後、端数を切り捨てる。
