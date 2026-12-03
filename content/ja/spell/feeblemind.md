---
spell_id: "feeblemind"
title: "フィーブルマインド"
title_en: "Feeblemind"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/feeblemind.md"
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
terminology_notes: "呪文名フィーブルマインド（T0691）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] フィーブルマインド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | <span class="spell-name">ディスペル・マジック</span>で打ち消されるまで |
| 効果範囲 | マジック・ユーザーまたはエルフ1人 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブに－4。成功すると効果なし。 |
| 効果 | 考えることも呪文を使うこともできない無力な状態になる。 |
| 対象外 | マジック・ユーザーとエルフ以外の生物やクラス |

### [RoT] エルフの対象条件

| 項目 | 内容 |
| --- | --- |
| 対象になるエルフ | [B/X対応のエルフ（RL-CLS-002）](../rules/cls/rl-cls-002.md)の魔術師機能を持つエルフ。種族だけでは対象にならない。 |

### [RoT] 無力になったときの行動

| 項目 | 内容 |
| --- | --- |
| 行動の範囲 | 作戦を立てたり、複雑な命令をこなしたりするなど、意思決定を要する行動はできない。危険から離れる、身をかばうといった単純な反応が可能かは、状況に応じてGMが判断する。この状態を理由とする固定のACや命中の修正は加えない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">フィーブルマインド</span>は、魔法の使い手から思考力を奪う呪文である。

術者から240フィート（73.2m）以内の、マジック・ユーザーか、B/X対応の魔術師機能を持つエルフ1人が対象になる。エルフであるだけでは対象にならない。それ以外の生物やクラスには効かない。

対象は<span class="saving-throw">【呪文】</span>セーブを－4の修正付きで行う。失敗すると、ものを考えることも呪文を使うこともできなくなり、無力になる。作戦を立てたり、複雑な命令をこなしたりするなど、意思決定を要する行動はできない。危険から離れる、身をかばうといった単純な反応が可能かは、状況に応じてGMが判断する。この状態を理由とする固定のACや命中の修正は加えない。この状態は、<span class="spell-name">ディスペル・マジック</span>で打ち消されるまで続く。
