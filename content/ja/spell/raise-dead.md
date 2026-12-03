---
spell_id: "raise-dead"
title: "レイズ・デッド"
title_en: "Raise Dead"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 5
reverse_spell: "finger-of-death"
reverse_of: null
source_md: "references/bx-source-spell/raise-dead.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名レイズ・デッド（T0647）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] レイズ・デッド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続 |
| 効果範囲 | 死体1つ、またはアンデッド1体 |
| セーブ | アンデッドに向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 対象 | 人間、ドワーフ、ハーフリング、エルフ |
| 期限 | 8レベルで死後4日まで。8を超える1レベルごとに4日加わる。 |
| 生き返った後 | HP1。2週間続けて安静にするまで、移動は通常の半分までで、重い荷物の運搬、戦闘、呪文や能力の使用はできない。この回復を魔法で早めることはできない。 |
| アンデッドへの使用 | セーブに失敗したアンデッド1体を滅ぼす。 |

### [RoT] 7レベルの蘇生期限

| 項目 | 内容 |
| --- | --- |
| 期限 | 7レベルのクレリックは、死後1日まで蘇生できる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">レイズ・デッド</span>は、死者を生き返らせる呪文である。

術者から120フィート（36.6m）以内の、人間、ドワーフ、ハーフリング、エルフの死体が対象になる。生き返らせられるのは、死んでから一定の日数までである。7レベルのクレリックなら死後1日まで、8レベルなら死後4日までである。8を超える1レベルごとに4日ずつ延びる。たとえば9レベルなら8日までである。

生き返った者のHPは1である。2週間続けて安静にするまでは、次の制限を受ける。この期間を魔法で縮めることはできない。

- 移動は通常の半分の速さまでになる。
- 重い荷物を運べない。
- 戦闘できない。
- 呪文や能力を使えない。

アンデッド1体に向けてかけることもできる。そのアンデッドは<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると滅びる。

この呪文の逆呪文は<span class="spell-name">フィンガー・オヴ・デス</span>である。
