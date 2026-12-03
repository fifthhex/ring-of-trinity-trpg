---
spell_id: "dispel-evil"
title: "ディスペル・イーヴル"
title_en: "Dispel Evil"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/dispel-evil.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
editorial_decisions:
  - "2026-11-28のオーナーの指示により、B/X（Expert X13）でenchanted monsterとある箇所をエンチャンテッド・モンスターと書き、その範囲はプロテクション・フロム・イーヴルの[RoT]の定義による。それまでの「魔法的なモンスター（招来・創造されたもの）」を改めた。"
terminology_notes: "呪文名ディスペル・イーヴル（T0644）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ディスペル・イーヴル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 1ターン |
| セーブ | 追放・破壊の対象は<span class="saving-throw">【呪文】</span>セーブ。 |
| 範囲への効果 | 射程内に入った、エンチャンテッド・モンスターとアンデッドに効く。セーブに失敗すると追放または破壊。成功するとただちに逃げ出す。 |
| 集中 | 効果を保つには、術者は動かず精神を集中し続ける。 |
| 1体への効果 | 代わりに1体に向けてかけられる。その対象のセーブに－2。 |
| 呪われた品 | 射程内の生物1体を呪われた品から解放する（下記[RoT]参照）。 |

### [RoT] 追放と破壊

| 項目 | 内容 |
| --- | --- |
| 結果 | セーブに失敗した対象のうち、アンデッドは魔法で創造されたものでも破壊される。アンデッド以外の失敗者は、戻る場所があればそこへ追放する。その場で魔法によって創造され、戻る場所がない対象は消滅する。 |

### [RoT] エンチャンテッド・モンスター

| 項目 | 内容 |
| --- | --- |
| 範囲 | プロテクション・フロム・イーヴルの[RoT]で定めるエンチャンテッド・モンスターとする。魔法で動かされているモンスターも含む。 |

### [RoT] 呪われた品からの解放

| 項目 | 内容 |
| --- | --- |
| 解放 | 術者が射程内の生物1体を指定すると、その場で呪われた品から解放される。この用法にはセーブも継続集中も要らない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ディスペル・イーヴル</span>は、アンデッドと、エンチャンテッド・モンスターを退ける呪文である。エンチャンテッド・モンスターの範囲は、プロテクション・フロム・イーヴルの[RoT]の定義による。魔法で動かされているモンスターも含む。

アンデッドやエンチャンテッド・モンスターを退けるときは、術者は範囲に効かせるか、1体に効かせるかを選ぶ。範囲に効かせた場合、1ターンの間、術者から30フィート（9.1m）以内に入ったそうしたモンスターが、すべて対象になる。効果があるのは、術者が移動せずに集中を続けているあいだだけである。1体に効かせた場合、その対象のセーブに－2の修正が付く。

対象は<span class="saving-throw">【呪文】</span>セーブを行う。セーブに失敗した対象のうち、アンデッドは魔法で創造されたものでも破壊される。アンデッド以外の失敗者は、戻る場所があればそこへ追放する。その場で魔法によって創造され、戻る場所がない対象は消滅する。成功したモンスターは、ただちにその場から逃げ出す。

術者が射程内の生物1体を指定すると、その場で呪われた品から解放される。この用法にはセーブも継続集中も要らない。
