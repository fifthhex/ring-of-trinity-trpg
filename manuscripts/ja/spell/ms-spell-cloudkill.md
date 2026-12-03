---
schema_version: ms-0.5
id: ms-spell-cloudkill
type: spell
title: クラウドキル
language: ja
status: generated
source_content:
  - path: content/ja/spell/cloudkill.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 試作（2026-11-25、Claude Code、prompts/content-to-manuscript-spell-monster.md）。この試作をもとに、個別呪文の原稿形式（IMP-08）を2026-11-25にオーナーが承認した。
  - Contentの移動の行にあったRL-ADV-002（探索の移動）とRL-CBT-001（遭遇の時間）へのリンクを、本文に参照を書かない規則により削除した。移動の値は本文と表に残し、参照先の内容は取り込んでいない。
  - 表のセーブの行は、Contentの「HDが低い生物だけ」を、同じ表のHD5未満の行に合わせて「HD5未満の生物だけ」とした。
  - ContentのRSBで[RoT]とされたHDちょうど5の扱いを、[互換]の本文から分けて[RoT]の節に置いた。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名クラウドキル（T0688）は用語集でdraftであり、表記の承認を確認していない。
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
  - "2026-12-02、ISS-000415の修正として（オーナーのUser commentによる）、雲が低い場所へ流れる理由づけを除き、茂みで散る描写を言い換えた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">クラウドキル</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 0' |
| 持続時間 | 6ターン |
| 効果範囲 | 直径30'（9.1m）の雲 |
| セーブ | HD5未満の生物だけ。<span class="saving-throw">【毒】</span>セーブ |

<span class="spell-name">クラウドキル</span>は、命を奪う毒の雲を生む呪文である。

術者の手元から、直径30フィート（9.1m）の毒の雲が湧き出す。雲は風に乗って流れる。探索中は1ターンに60フィート（18.3m）、遭遇中は1ラウンドに20フィート（6.1m）移動する。風がなければ術者から遠ざかる。雲は低い場所へ流れ込む。木々などの茂みに当たった雲は散ってしまう。効果は6ターン続く。

雲に触れている生物は、毎ラウンド影響を受ける。HDが5に満たない生物は<span class="saving-throw">【毒】</span>セーブを行う。失敗すれば死ぬ。成功しても1点のダメージを受ける。HD5を超える生物は、1点のダメージを受ける。

## [RoT] HDがちょうど5の生物

HDがちょうど5の生物は、HD5を超える生物と同じく、1点のダメージを受ける。
