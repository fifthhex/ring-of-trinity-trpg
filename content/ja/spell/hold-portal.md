---
spell_id: "hold-portal"
title: "ホールド・ポータル"
title_en: "Hold Portal"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 1
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/hold-portal.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ホールド・ポータル（T0650）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ホールド・ポータル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 下記[RoT] |
| 効果範囲 | 扉・門などの出入口1つ |
| セーブ | なし |
| 効果 | 出入口を魔法で閉じたままにする。 |
| 開ける方法 | <span class="spell-name">ノック</span>で開けられる。HDが術者より3以上多い生物なら、1ラウンドかけて力ずくで開けられる。 |

### [RoT] 持続時間

| 項目 | 内容 |
| --- | --- |
| 持続時間 | 2d6ターン |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ホールド・ポータル</span>は、出入口を魔法で閉ざす呪文である。

術者から10フィート（3.0m）以内の扉や門など、出入口1つが対象になる。2d6ターンの間、その出入口は閉じたまま開かない。

ただし、<span class="spell-name">ノック</span>の呪文を使えば開けられる。また、HDが術者より3以上多い生物なら、1ラウンドかけて力ずくで開けられる。
