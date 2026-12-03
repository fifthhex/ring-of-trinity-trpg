---
spell_id: "transmute-rock-to-mud"
title: "トランスミュート・ロック・トゥ・マッド"
title_en: "Transmute Rock to Mud"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: "transmute-mud-to-rock"
reverse_of: null
source_md: "references/bx-source-spell/transmute-rock-to-mud.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名トランスミュート・ロック・トゥ・マッド（T0697）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] トランスミュート・ロック・トゥ・マッド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 下記[RoT] |
| 効果範囲 | 最大3,000ft2（278.7m2）・深さ10'（3.0m）の岩 |
| セーブ | なし |
| 効果 | 岩を泥沼に変える。泥の中に入った生物は足を取られ、通常の10分の1の速さでしか動けなくなる場合がある。 |

### [RoT] 泥の持続時間・移動・岩化

| 項目 | 内容 |
| --- | --- |
| 持続時間 | 3d6日 |
| 泥の中での移動速度 | 泥の中を進む生物の移動速度は、通常の10分の1になる。 |
| はまり込み | 足を取られるかどうかは、移動速度の低下とは別にGMが判断する。 |
| 持続時間が切れたとき | 泥が岩に戻るときは、[トランスミュート・マッド・トゥ・ロック](transmute-mud-to-rock.md)の「岩化するときに泥の中にいる生物」と同じ手順で処理する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">トランスミュート・ロック・トゥ・マッド</span>は、岩をぬかるみに変える呪文である。

術者は、120フィート（36.6m）以内の岩を、最大3,000平方フィート（278.7m2）、深さ10フィート（3.0m）まで泥に変える。泥は3d6日の間そのままである。

泥の中を進む生物の移動速度は、通常の10分の1になる。足を取られるかどうかはGMが別に判断する。足を取られずに進める生物にも、泥の中では減速がかかる。

持続時間が切れて泥が岩に戻るときは、[トランスミュート・マッド・トゥ・ロック](transmute-mud-to-rock.md)と同じ手順で、泥に足を取られた生物を岩化の前に移す。

この呪文の逆呪文は<span class="spell-name">トランスミュート・マッド・トゥ・ロック</span>である。
