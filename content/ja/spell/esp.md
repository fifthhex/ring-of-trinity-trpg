---
spell_id: "esp"
title: "ESP"
title_en: "ESP"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/esp.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ESP（T0658）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ESP

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 12ターン |
| 効果範囲 | 術者が向いた方向の射程内の生物 |
| セーブ | なし |
| 集中 | 1方向に向けて丸1ターン集中すると、射程内の生物の思考を聞ける。言語にかかわらず理解できる。 |
| 複数の生物 | 思考が入り混じる。同じ方向にもう1ターン集中すると、1体に絞れる。 |
| 遮るもの | 厚さ2'（0.6m）までの岩は通す。薄い鉛の膜で遮られる。 |
| アンデッド | 思考を聞けない。 |

### [RoT] 混線の条件

| 項目 | 内容 |
| --- | --- |
| 複数の生物 | 同じ方向から聞き取れる思考が2つ以上ある場合にだけ混線する。アンデッドや鉛で遮られた相手など、思考を聞き取れない相手は数えない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ESP</span>は、他者の考えを聞き取る呪文である。

術者は、ある方向に意識を向けて丸1ターン集中する。すると、その方向の60フィート（18.3m）以内にいる生物の考えが聞こえる。考えは言語にかかわらず理解できる。

その方向から聞き取れる思考が2つ以上ある場合にだけ、考えが混ざって聞き分けられなくなる。アンデッドや鉛で遮られた相手など、思考を聞き取れない相手は数えない。混線したときは、同じ方向にもう1ターン集中すれば、1体に絞り込める。

厚さ2フィート（0.6m）までの岩なら越えて聞けるが、薄くても鉛があると聞こえない。アンデッドの考えは聞けない。効果は12ターン続く。
