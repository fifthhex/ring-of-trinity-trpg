---
spell_id: "darkness"
title: "ダークネス"
title_en: "Darkness"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 1
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: null
reverse_of: "light"
source_md: "references/bx-source-spell/light.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B15
    pdf: 17
  - book: Basic
    printed: B16
    pdf: 18
  - book: Expert
    printed: X11
    pdf: 13
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "クレリック版とマジック・ユーザー版は持続時間が異なるため、RSBを分ける。"
terminology_notes: "呪文名ダークネス（T0712）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "盲目の細則は、「攻撃できない」以外はRoTの一般ルールでも未指定である。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ダークネス（クレリック）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 12ターン |
| 効果範囲 | 直径30'（9.1m）の円 |
| セーブ | 目に向けた場合だけ（下記[RoT]） |
| 効果 | 暗闇を作り、すべての視覚を遮る。範囲内でもインフラヴィジョンは働く。 |
| <span class="spell-name">ライト</span>との関係 | <span class="spell-name">ライト</span>にかけると<span class="spell-name">ライト</span>を打ち消す。<span class="spell-name">ライト</span>をかけられると打ち消される。 |
| 目への使用 | セーブに失敗した生物は、打ち消されるか持続時間が終わるまで盲目。 |

### [互換] ダークネス（マジック・ユーザー）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン＋術者レベル1につき1ターン |
| 効果範囲 | 直径30'（9.1m）の円 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 効果 | クレリック版と同じ。 |

### [RoT] セーブと盲目

| 項目 | 内容 |
| --- | --- |
| クレリック版の目へのセーブ | <span class="saving-throw">【呪文】</span>セーブ |
| 盲目の扱い | <span class="spell-name">ライト</span>と同じく、盲目の生物は攻撃できない。 |

### [RoT] 物体を暗闇の発生源にする場合

| 項目 | 内容 |
| --- | --- |
| クレリック版とマジック・ユーザー版 | どちらも物体にかけられる。物体にかけると、その物体が暗闇の中心となり、物体が動けば暗闇の範囲も移動する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ダークネス</span>は、暗闇を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点か物体を選ぶ。そこを中心に、直径30フィート（9.1m）の円の範囲が暗闇になる。暗闇の中では何も見えない。ただし、インフラヴィジョンは範囲内でも働く。両クラスとも、物体にかけると、その物体が暗闇の中心となり、物体が動けば暗闇の範囲も移動する。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると盲目になる。盲目は、呪文が打ち消されるか持続時間が終わるまで続く。盲目の生物は攻撃できない。

<span class="spell-name">ダークネス</span>と<span class="spell-name">ライト</span>は互いを打ち消す。一方を他方にかけると、かけられたほうが消える。

持続時間はクラスによって違う。クレリックの場合は12ターン、マジック・ユーザーの場合は6ターンに術者レベルと同じターン数を足した時間である。

この呪文は<span class="spell-name">ライト</span>の逆呪文である。
