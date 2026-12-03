---
spell_id: "protection-from-evil-10-radius"
title: "プロテクション・フロム・イーヴル・10フィート・レイディアス"
title_en: "Protection from Evil 10' Radius"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 4
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/protection-from-evil-10-radius.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "2026-11-28のオーナーの指示により、B/X（Expert X13）でenchanted monstersとある箇所をエンチャンテッド・モンスターと書き、その範囲はプロテクション・フロム・イーヴルの[RoT]の定義による。"
terminology_notes: "呪文名プロテクション・フロム・イーヴル・10フィート・レイディアス（T0639）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] プロテクション・フロム・イーヴル・10フィート・レイディアス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル、マジック・ユーザー3レベル |
| 射程 | 0' |
| 持続時間 | 12ターン |
| 効果範囲 | 術者から10'（3.0m）以内の味方 |
| セーブ | なし |
| 障壁 | 術者を囲み、術者とともに移動する。 |
| 異なるアラインメントの相手 | その攻撃に対して術者のセーブに＋1。その相手の命中ロールに－1。 |
| エンチャンテッド・モンスター | 近接攻撃が届かない。飛び道具や魔法による攻撃は防げない。 |
| 近接攻撃が届くようになる条件 | 守られている者の誰かがそのモンスターを近接戦闘で攻撃する。 |

### [RoT] 原典の不明確な点

| 項目 | 内容 |
| --- | --- |
| セーブの＋1 | 術者だけが得る。範囲内の味方は得ない。 |
| マジック・ユーザー版 | クレリック版と同じ効果とする。 |
| 近接攻撃が届く相手 | 障壁内の者を近接攻撃できるようになるのは、障壁内から近接攻撃を受けたモンスターだけ。他のモンスターには障壁が残る。 |

### [RoT] エンチャンテッド・モンスター

| 項目 | 内容 |
| --- | --- |
| 範囲 | プロテクション・フロム・イーヴルの[RoT]で定めるエンチャンテッド・モンスターとする。魔法で動かされているモンスターも含む。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">プロテクション・フロム・イーヴル・10フィート・レイディアス</span>は、術者のまわりの味方をまとめて守る障壁を作る呪文である。障壁は術者から10フィート（3.0m）以内の味方を包み、術者が動けば一緒に動く。効果は12ターン続く。

術者と異なるアラインメントのモンスターが攻撃してくると、その命中ロールには－1の修正が付く。術者自身は、そのモンスターの攻撃に対するセーブに＋1を得る。このセーブの＋1は、範囲内の味方には及ばない。

エンチャンテッド・モンスターは、障壁の中の者に近接攻撃ができない。エンチャンテッド・モンスターの範囲は、プロテクション・フロム・イーヴルの[RoT]の定義による。魔法で動かされているモンスターも含む。飛び道具や魔法による攻撃は防げない。

障壁の中の誰かがそうしたモンスターに近接攻撃をすると、攻撃されたモンスターは、障壁の中の者に近接攻撃ができるようになる。他のエンチャンテッド・モンスターに対しては、障壁が残る。
