---
spell_id: "dimension-door"
title: "ディメンション・ドア"
title_en: "Dimension Door"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/dimension-door.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ディメンション・ドア（T0678）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ディメンション・ドア

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 1ラウンド |
| 効果範囲 | 術者または生物1体 |
| セーブ | 望まない生物だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 移動距離 | 現在地から360'（109.7m）以内の任意の場所 |
| 行き先の指定 | 場所を特定できる場合はその場所を指定する。場所を特定できない場合は、方向ごとの距離を合計360'（109.7m）以内で指定する。 |
| 失敗 | 移動先が固体の内部に当たるときは、呪文は必ず失敗する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ディメンション・ドア</span>は、一瞬で別の場所へ移る呪文である。

術者自身か、術者から10フィート（3.0m）以内の生物1体が対象になる。対象は、今いる場所から360フィート（109.7m）以内の好きな場所へ移る。望まない生物は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば移らない。

術者は行き先の場所が分かっていれば、今は見えなくてもその場所を指定する。場所を特定できない場合は、方向ごとの距離で指定できる。たとえば「北へ150フィート（45.7m）、上へ30フィート（9.1m）」のように、合計が360フィート（109.7m）以内になるように告げる。

移った先が固い物の中になる場合は、呪文が失敗し、対象は移らない。
