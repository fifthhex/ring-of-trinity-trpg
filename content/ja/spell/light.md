---
spell_id: "light"
title: "ライト"
title_en: "Light"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 1
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: "darkness"
reverse_of: null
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
  - "クレリック版とマジック・ユーザー版は持続時間と盲目の期間が異なるため、RSBを分ける。"
terminology_notes: "呪文名ライト（T0617）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "盲目の細則は、「攻撃できない」以外はRoTの一般ルールでも未指定である。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ライト（クレリック）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 12ターン |
| 効果範囲 | 直径30'（9.1m）の円 |
| セーブ | 目に向けた場合だけ（下記[RoT]） |
| 効果 | 文字が読める明るさの光。昼光には及ばない。物体にかけられる。 |
| 目への使用 | セーブに失敗した生物は12ターン盲目。盲目の生物は攻撃できない。 |

### [互換] ライト（マジック・ユーザー）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン＋術者レベル1につき1ターン |
| 効果範囲 | 直径30'（9.1m）の円 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 効果 | クレリック版と同じ。 |
| 目への使用 | セーブに失敗した生物は、呪文の持続時間の間盲目。盲目の生物は攻撃できない。 |

### [RoT] クレリック版の目へのセーブ

| 項目 | 内容 |
| --- | --- |
| 対象 | クレリック版を生物の目に向けた場合 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ライト</span>は、光を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点か物体を選ぶ。そこを中心に、直径30フィート（9.1m）の円の範囲が明るくなる。物体を選んだ場合は、その物体が光源になる。明るさは文字を読むのに足りるが、昼光ほどではない。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると盲目になる。盲目の生物は攻撃できない。

持続時間と盲目の期間はクラスによって違う。クレリックの場合はどちらも12ターンである。マジック・ユーザーの場合は、6ターンに術者レベルと同じターン数を足した時間で、盲目もその間続く。たとえば5レベルなら11ターンである。

この呪文の逆呪文は<span class="spell-name">ダークネス</span>である。
