---
spell_id: "wall-of-stone"
title: "ウォール・オヴ・ストーン"
title_en: "Wall of Stone"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/wall-of-stone.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ウォール・オヴ・ストーン（T0698）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ウォール・オヴ・ストーン

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 突き破られるか<span class="spell-name">ディスペル・マジック</span>で解除されるまで |
| 効果範囲 | 体積1,000ft3（28.3m3）、厚さ2'（0.6m）の石の壁 |
| セーブ | なし |
| 形 | 術者が望む形 |
| 制限 | 地面などの支えの上に置く。他の物体がある場所には作れない。 |

### [RoT] 大きさと壁の突破

| 項目 | 内容 |
| --- | --- |
| 作る時点の大きさ | 厚さ2'（0.6m）、体積1,000ft3（28.3m3）で固定する。 |
| 物理的な突破 | 適用できる障害物のルールに従う。該当するルールがなければ、石材・厚さ・道具をもとにGMが通れる穴を開けられるか判断する。上記の「突き破られる」は壊した部分だけに適用し、残りの壁は残る。 |
| 魔法による解除 | <span class="spell-name">ディスペル・マジック</span>で解除に成功すれば、壁全体がなくなる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ウォール・オヴ・ストーン</span>は、石の壁を作る呪文である。

術者は、60フィート（18.3m）以内に、厚さ2フィート（0.6m）の石の壁を好きな形で作る。作る時点の壁の体積は1,000立方フィート（28.3m3）で固定され、たとえば高さ10フィート（3.0m）・長さ50フィート（15.2m）の壁にできる。壁は地面などの上に立てる必要があり、他の物がある場所には作れない。

壁は、突き破られるか、<span class="spell-name">ディスペル・マジック</span>で解除されるまで残る。

壁を物理的に破るときは、適用できる障害物のルールに従う。該当するルールがなければ、GMは石材・厚さ・使う道具をもとに、通れるだけの穴を開けられるか判断する。通れる穴が開けば、その場所を通過できる。壊した部分だけが失われ、それ以外は引き続き石の壁として通行を遮る。

<span class="spell-name">ディスペル・マジック</span>による解除に成功すると、壁全体がなくなる。
