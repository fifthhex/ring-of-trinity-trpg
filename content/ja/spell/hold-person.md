---
spell_id: "hold-person"
title: "ホールド・パーソン"
title_en: "Hold Person"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 2
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/hold-person.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X12
    pdf: 14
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
  - "2026-12-02、ISS-000394の修正として（オーナーのUser commentによる）、人型の生物の代表例を五十音順に並べ替えた。例の種類と数は変えていない。"
terminology_notes: "呪文名ホールド・パーソン（T0625）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ホールド・パーソン（クレリック）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 180'（54.9m） |
| 持続時間 | 9ターン |

### [互換] ホールド・パーソン（マジック・ユーザー）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 術者レベル1につき1ターン |

### [互換] 効果

| 項目 | 内容 |
| --- | --- |
| 対象になる生物 | 人間、デミヒューマン、人型の生物。下記の除外条件に従う。 |
| 人型の生物の代表例 | オーガ、オーク、コボルド、スプライト、ドライアド、ニクシー、ノーム、ノール、バグベア、ピクシー、ホブゴブリン、リザード・マン |
| 対象にならない生物 | アンデッド、オーガより大きい生物 |
| 1人に向けた場合 | <span class="saving-throw">【呪文】</span>セーブに－2。失敗すると麻痺。 |
| 集団に向けた場合 | 1d4人に効く。<span class="saving-throw">【呪文】</span>セーブに修正なし。失敗すると麻痺。 |

### [RoT] 集団を狙う場合の対象選定

| 項目 | 内容 |
| --- | --- |
| 選定 | 術者は集団を先に指定し、対象にできない個体を除く。1d4を振って、出目と候補数の小さい方の数だけ、集団の候補から術者が選ぶ。選ばれた個体だけがセーブを行い、成功した個体の代わりは選ばない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ホールド・パーソン</span>は、人間、デミヒューマン、人型の生物を麻痺させる呪文である。アンデッドと、オーガより大きい生物には効かない。人型の生物の代表例は呪文データの表に示す。

術者は、1人を狙うか、集団を狙うかを選ぶ。1人を狙った場合、その相手は<span class="saving-throw">【呪文】</span>セーブに－2の修正を受ける。集団を狙う場合は、術者は集団を先に指定し、対象にできない個体を除く。1d4を振って、出目と候補数の小さい方の数だけ、集団の候補から術者が選ぶ。選ばれた個体だけがセーブを行い、成功した個体の代わりは選ばない。このセーブに修正はない。セーブに失敗した対象は麻痺する。

射程と持続時間はクラスによって違う。クレリックの場合は射程180フィート（54.9m）・9ターン、マジック・ユーザーの場合は射程120フィート（36.6m）・術者レベル1につき1ターンである。
