---
spell_id: "neutralize-poison"
title: "ニュートラライズ・ポイズン"
title_en: "Neutralize Poison"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/neutralize-poison.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名ニュートラライズ・ポイズン（T0638）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ニュートラライズ・ポイズン

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 生物1体、または毒・毒の付いた品1つ |
| セーブ | なし |
| 生物への効果 | 毒の効果を打ち消す。毒を受けてから10ラウンド以内なら、毒死した者も生き返る。 |
| 物への効果 | 毒そのものや毒の付いた品を無害にする。 |
| 制限 | かけた時点で存在する毒にだけ効く。 |

### [RoT] 生存者の中和と蘇生の期限

| 項目 | 内容 |
| --- | --- |
| 期限 | 毒を受けてから10ラウンド以内という期限は、毒死した者の蘇生にだけ適用する。生きている対象に毒が残っていれば、10ラウンドを過ぎても中和できる。この中和で、すでに失ったHPは回復しない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ニュートラライズ・ポイズン</span>は、毒を消す呪文である。

術者は、毒を受けた生物か、毒そのもの、または毒の付いた品に触れて呪文をかける。生物にかけた場合は、毒の効果が消える。毒死した者でも、毒を受けてから10ラウンド以内なら生き返る。毒や品にかけた場合は、それが無害になる。

毒を受けてから10ラウンド以内という期限は、毒死した者の蘇生にだけ適用する。生きている対象に毒が残っていれば、10ラウンドを過ぎても中和できる。この中和で、すでに失ったHPは回復しない。

効果があるのは、呪文をかけた時点にある毒だけである。あとから受けた毒は防げない。
