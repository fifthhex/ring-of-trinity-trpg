---
spell_id: "hold-monster"
title: "ホールド・モンスター"
title_en: "Hold Monster"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/hold-monster.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ホールド・モンスター（T0692）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ホールド・モンスター

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン＋術者レベル1につき1ターン |
| 効果範囲 | モンスター1体、または集団の1d4体 |
| 対象 | アンデッド以外のすべての生物 |
| 1体に向けた場合 | <span class="saving-throw">【呪文】</span>セーブに－2。失敗すると麻痺。 |
| 集団に向けた場合 | 1d4体に効く。<span class="saving-throw">【呪文】</span>セーブに修正なし。失敗すると麻痺。 |

### [RoT] 集団を狙う場合の対象選定

| 項目 | 内容 |
| --- | --- |
| 選定 | 術者は集団を先に指定し、対象にできない個体を除く。1d4を振って、出目と候補数の小さい方の数だけ、集団の候補から術者が選ぶ。選ばれた個体だけがセーブを行い、成功した個体の代わりは選ばない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ホールド・モンスター</span>は、どんな生物でも麻痺させる呪文である。働きは<span class="spell-name">ホールド・パーソン</span>と同じだが、アンデッド以外のあらゆる生物が対象になる。

術者は、120フィート（36.6m）以内のモンスター1体を狙うか、集団を狙うかを選ぶ。1体を狙った場合、その相手は<span class="saving-throw">【呪文】</span>セーブに－2の修正を受ける。集団を狙う場合は、術者は集団を先に指定し、対象にできない個体を除く。1d4を振って、出目と候補数の小さい方の数だけ、集団の候補から術者が選ぶ。選ばれた個体だけがセーブを行い、成功した個体の代わりは選ばない。このセーブに修正はない。セーブに失敗した対象は麻痺する。

効果は、6ターンに術者レベルと同じターン数を足した時間続く。
