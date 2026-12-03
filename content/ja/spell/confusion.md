---
spell_id: "confusion"
title: "コンフュージョン"
title_en: "Confusion"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/confusion.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名コンフュージョン（T0677）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コンフュージョン

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 12ラウンド |
| 効果範囲 | 直径60'（18.3m）の範囲の生物（数は下記[RoT]） |
| セーブ | HD2＋1未満はなし。HD2＋1以上は毎ラウンド<span class="saving-throw">【呪文】</span>セーブ。失敗するとそのラウンドは混乱する。 |
| 混乱した生物の行動 | 毎ラウンド2d6を振る。2〜5：術者の側を攻撃する。6〜8：何もしない。9〜12：自分の側の者を攻撃する（いれば）。 |

### [RoT] 対象の数

| 項目 | 内容 |
| --- | --- |
| 数 | 最大3d6体。 |
| 選定 | 発動時に範囲内の候補を確定して3d6を振る。出目と候補数の小さい方の数だけ、術者が候補から選ぶ。余った枠は失われる。セーブの成否で対象は入れ替えない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">コンフュージョン</span>は、生物の判断を狂わせる呪文である。

術者は、120フィート（36.6m）以内に直径60フィート（18.3m）の範囲を選ぶ。発動時に範囲内の候補を確定して3d6を振る。出目と候補数の小さい方の数だけ、術者が候補から選ぶ。余った枠は失われる。セーブの成否で対象は入れ替えない。選ばれた生物が、12ラウンドの間対象になる。

HD2＋1未満の対象は、セーブなしで混乱する。HD2＋1以上の対象は、毎ラウンド<span class="saving-throw">【呪文】</span>セーブを行い、失敗したラウンドだけ混乱する。

混乱した生物は、そのラウンドの行動を2d6で決める。2〜5なら術者の側に攻撃をしかけ、6〜8なら何もせず、9〜12なら自分の側の者がいればそれに攻撃をしかける。
