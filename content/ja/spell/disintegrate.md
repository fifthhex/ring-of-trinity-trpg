---
spell_id: "disintegrate"
title: "ディスインテグレイト"
title_en: "Disintegrate"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/disintegrate.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ディスインテグレイト（T0702）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ディスインテグレイト

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 魔法的でない生物1体、または魔法的でない物体1つ |
| セーブ | 生物だけ。<span class="saving-throw">【死の光線】</span>セーブ。成功すると効果なし。 |

### [RoT] 魔法的でない生物

| 項目 | 内容 |
| --- | --- |
| 範囲 | 魔法で招来・創造された生物以外の生物 |

### [RoT] 物体の区画

| 項目 | 内容 |
| --- | --- |
| 対象の決め方 | 1つの物体であれば、大きな物でも丸ごと選べる。壁などの続いている構造物では、消す区画を指定する。たとえば長さ10フィート（3.0m）分を選べる。区画の境界は状況に応じてGMが判断する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ディスインテグレイト</span>は、生物や物を跡形もなく消し去る呪文である。

術者から60フィート（18.3m）以内の、魔法的でない生物1体、または魔法的でない物体1つが対象になる。魔法的でない生物とは、魔法で招来・創造された生物以外の生物である。1つの物体であれば、大きな物でも丸ごと選べる。壁などの続いている構造物では、消す区画を指定する。たとえば長さ10フィート（3.0m）分を選べる。区画の境界は状況に応じてGMが判断する。

生物は<span class="saving-throw">【死の光線】</span>セーブを行い、成功すれば消えない。
