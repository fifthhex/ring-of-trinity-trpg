---
schema_version: ms-0.5
id: ms-spell-polymorph-self
type: spell
title: ポリモーフ・セルフ
language: ja
status: generated
source_content:
  - path: content/ja/spell/polymorph-self.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "HDの比較の方法と変身後の値はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "RSBの比較の方法の行にあったHD・固定HPの成長表（RL-CLS-007）へのリンクを除いた。表の内容は取り込まず、Content本文と同じく「術者の累積HD」と「10レベル以降の固定HPはHDに数えない」だけを書いた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ポリモーフ・セルフ（T0683）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T08:48Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ポリモーフ・セルフ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 6ターン+術者レベル1につき1ターン |
| 効果範囲 | 術者 |
| セーブ | なし |

<span class="spell-name">ポリモーフ・セルフ</span>は、術者が別の生物の体を借りる呪文である。

術者は、自分のHD以下のHDを持つ、生きている生物の姿になれる。特定の個人そっくりにはなれない。

新しい姿の体が持つ力（力の強さ、翼で飛ぶこと、泳ぐことなど）は使えるが、その生物の特殊能力や特別な耐性は得られない。HP、命中ロール、セーブはもとのままである。変身している間、術者は自分の呪文を使えない。

効果は、6ターンに術者レベルと同じターン数を足した時間続く。それより前に解除されるか、術者が殺されると終わる。

## [RoT] HDの比較と変身後の値

変身先のHDは、術者がこれまでに得たHDの個数（累積HD）と比べる。10レベル以降に得る固定HPは、HDに数えない。

変身した術者のAC、移動、噛みつきなどの通常攻撃のダメージは、変身先の値を使う。特殊能力による修正や追加ダメージは適用しない。HP、命中ロール、セーブは術者の値を使う。
