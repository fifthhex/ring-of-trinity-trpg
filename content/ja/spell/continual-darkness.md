---
spell_id: "continual-darkness"
title: "コンティニュアル・ダークネス"
title_en: "Continual Darkness"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: "continual-light"
source_md: "references/bx-source-spell/continual-light.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X12
    pdf: 14
  - book: Basic
    printed: B17
    pdf: 19
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名コンティニュアル・ダークネス（T0715）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コンティニュアル・ダークネス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 解除されるまで |
| 効果範囲 | 直径60'（18.3m）の球 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 効果 | 暗闇の中では、<span class="spell-name">ライト</span>の呪文・松明などの光源も光を放たない。インフラヴィジョンも通らない。 |
| <span class="spell-name">コンティニュアル・ライト</span>との関係 | 互いにかけると相手を打ち消す。 |
| 目への使用 | セーブに失敗した生物は、呪文が解除されるまで盲目。 |

### [RoT] 物体を暗闇の発生源にする場合

| 項目 | 内容 |
| --- | --- |
| クレリック版とマジック・ユーザー版 | どちらも物体にかけられる。物体にかけると、その物体が暗闇の中心となり、物体が動けば暗闇の範囲も移動する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">コンティニュアル・ダークネス</span>は、消えない暗闇を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点か物体を選ぶ。そこを中心に、直径60フィート（18.3m）の球の範囲が暗闇になる。暗闇は、呪文が解除されるまで消えない。両クラスとも、物体にかけると、その物体が暗闇の中心となり、物体が動けば暗闇の範囲も移動する。

この暗闇の中では、どんな光源も光を放たない。<span class="spell-name">ライト</span>の呪文でも同じである。インフラヴィジョンでも見通せない。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると、呪文が解除されるまで盲目になる。

<span class="spell-name">コンティニュアル・ダークネス</span>と<span class="spell-name">コンティニュアル・ライト</span>は互いを打ち消す。一方を他方にかけると、かけられたほうが消える。

この呪文は<span class="spell-name">コンティニュアル・ライト</span>の逆呪文である。
