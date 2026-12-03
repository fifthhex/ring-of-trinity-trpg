---
spell_id: "cure-light-wounds"
title: "キュア・ライト・ウーンズ"
title_en: "Cure Light Wounds"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 1
reverse_spell: "cause-light-wounds"
reverse_of: null
source_md: "references/bx-source-spell/cure-light-wounds.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B15
    pdf: 17
  - book: Expert
    printed: X11
    pdf: 13
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
editorial_decisions:
  - "ほかの項目が定める個別の用途（オイル・ビートルの水ぶくれの治療など）は、この項目に書かない。参照はその項目からこの呪文への一方向とする（docs/decisions/2026-11-26-one-way-spell-use-references.md）。"
terminology_notes: "呪文名キュア・ライト・ウーンズ（T0614）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] キュア・ライト・ウーンズ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた生きている生物1体 |
| セーブ | なし |
| 回復 | 1d6＋1点のダメージを回復する。最大HPは超えない。 |
| 麻痺の治療 | 回復の代わりに麻痺を治せる。この場合、ダメージは回復しない。 |
| 術者自身 | 術者自身にもかけられる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">キュア・ライト・ウーンズ</span>は、傷を癒やす呪文である。

術者は、生きている生物1体に触れて呪文をかける。術者自身でもよい。対象は1d6＋1点のダメージを回復する。最大HPを超える分は失われる。

傷を癒やす代わりに、対象の麻痺を治すこともできる。その場合、ダメージは回復しない。

この呪文の逆呪文は<span class="spell-name">コーズ・ライト・ウーンズ</span>である。
