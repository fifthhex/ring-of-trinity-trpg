---
schema_version: ms-0.5
id: ms-spell-transmute-rock-to-mud
type: spell
title: トランスミュート・ロック・トゥ・マッド
language: ja
status: generated
source_content:
  - path: content/ja/spell/transmute-rock-to-mud.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "持続時間（3d6日）、泥の中での移動速度、はまり込みの判断、持続時間が切れたときの処理はRSBで[RoT]のため、[RoT]の節に分けた。表の持続時間は「下記[RoT]」を「[RoT]の節で定める」とした。"
  - "RSBと本文にあったトランスミュート・マッド・トゥ・ロック（transmute-mud-to-rock.md）へのリンクを除き、呪文名による文「トランスミュート・マッド・トゥ・ロックで岩に変わるときと同じ手順で」とした（仕様§10で呪文名は参照に当たらない）。手順の内容は取り込まず、Content本文にある「泥に足を取られた生物を岩に変わる前に移す」だけを書いた。"
  - "逆呪文トランスミュート・マッド・トゥ・ロックとの関係は、呪文名による関係文として本文に残した。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名トランスミュート・ロック・トゥ・マッド（T0697）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000312（2026-11-26、オーナーが案1を採用）により、[互換]の本文の減速とはまり込みの文を、User commentの指定どおり「泥に入った生物の減速とはまり込みは[RoT]の節で定める」に置き換えた。[互換]の側に話題を残し、常に10分の1に減速することとGMによるはまり込みの判断は[RoT]の節にある。"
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

## [互換] <span class="spell-name">トランスミュート・ロック・トゥ・マッド</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | [RoT]の節で定める |
| 効果範囲 | 最大3,000ft2（278.7m2）・深さ10'（3.0m）の岩 |
| セーブ | なし |

<span class="spell-name">トランスミュート・ロック・トゥ・マッド</span>は、岩をぬかるみに変える呪文である。

術者は、120フィート（36.6m）以内の岩を、最大3,000平方フィート（278.7m2）、深さ10フィート（3.0m）まで泥に変える。泥に入った生物の減速とはまり込みは[RoT]の節で定める。

この呪文の逆呪文は<span class="spell-name">トランスミュート・マッド・トゥ・ロック</span>である。

## [RoT] 泥の持続時間・移動・岩への戻り

泥は3d6日の間そのままである。

泥の中を進む生物の移動速度は、通常の10分の1になる。足を取られるかどうかは、移動速度の低下とは別にGMが判断する。足を取られずに進める生物にも、泥の中では減速がかかる。

持続時間が切れて泥が岩に戻るときは、<span class="spell-name">トランスミュート・マッド・トゥ・ロック</span>で岩に変わるときと同じ手順で、泥に足を取られた生物を岩に戻る前に移す。
