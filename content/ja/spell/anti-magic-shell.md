---
spell_id: "anti-magic-shell"
title: "アンチ・マジック・シェル"
title_en: "Anti-Magic Shell"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/anti-magic-shell.md"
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
terminology_notes: "呪文名アンチ・マジック・シェル（T0699）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] アンチ・マジック・シェル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 0'（術者のみ） |
| 持続時間 | 12ターン |
| 効果範囲 | 術者 |
| セーブ | なし |
| 効果 | 術者のまわりの障壁が、あらゆる呪文と呪文の効果の出入りを止める。術者自身の呪文も止める。 |
| 終了 | 持続時間が終わるか、術者が呪文を終える。 |

### [RoT] 魔法の品

| 項目 | 内容 |
| --- | --- |
| 扱い | 魔法の品から生じる、呪文と同じ効果も止める。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">アンチ・マジック・シェル</span>は、術者を魔法から切り離す障壁を作る呪文である。

障壁は術者の体を包み、呪文と呪文の効果を、外から中へも、中から外へも通さない。術者自身が唱える呪文も通らない。魔法の品が生み出す呪文と同じ効果も止める。

効果は12ターン続く。術者は、それより前に自分で呪文を終えてもよい。
