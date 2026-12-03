---
spell_id: "fire-ball"
title: "ファイアー・ボール"
title_en: "Fire Ball"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/fire-ball.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-24-half-damage-rounding.md（セーブ成功で半分にしたダメージの端数）"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ファイアー・ボール（T0668）は2026-11-08の決定記録（Fire Ballの日本語表記）で承認済み。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ファイアー・ボール

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 瞬時 |
| 目標 | 射程内の生物、床、壁、物。 |
| 炸裂 | 火の玉が目標に当たると、その位置を中心に炸裂する。 |
| 効果範囲 | 直径40'（12.2m）（半径20'（6.1m））の球 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功するとダメージ半分。 |
| ダメージ | 術者レベルの数だけ1d6を振った合計を、範囲にいる全員が火のダメージとして受ける。 |

### [RoT] 手前での着弾

| 項目 | 内容 |
| --- | --- |
| 炸裂 | 火の玉が狙った位置に届く前に生物や物に当たった場合は、その位置を中心に炸裂する。 |

### [RoT] 半減の端数

| 項目 | 内容 |
| --- | --- |
| セーブ成功時 | セーブ成功時のダメージは、半分にした後に端数を切り捨てる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ファイアー・ボール</span>は、炎の球を炸裂させる呪文である。

術者は、240フィート（73.2m）以内の生物、床、壁、物のいずれかを目標にして火の玉を放つ。火の玉が目標に当たると、着弾点を中心に、直径40フィート（12.2m）（半径20フィート（6.1m））の球の範囲を炎で包む。火の玉が狙った目標に届く前に生物や物に当たった場合は、その位置で炸裂する。

火のダメージは術者レベル1につき1d6点で、範囲内の生物全員が受ける。たとえば術者が8レベルなら8d6点である。<span class="saving-throw">【呪文】</span>セーブに成功した生物は、受けるダメージが半分になる。半分にした後、端数を切り捨てる。
