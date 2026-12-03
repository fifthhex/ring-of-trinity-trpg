---
spell_id: "animate-dead"
title: "アニメイト・デッド"
title_en: "Animate Dead"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/animate-dead.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/decisions/2026-11-06-ascending-ac.md（上昇型AC）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
  - "docs/decisions/2026-11-28-monster-types.md"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "2026-11-28のオーナーの決定により、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを[RoT]で示す（docs/decisions/2026-11-28-enchanted-monsters.md、docs/decisions/2026-11-28-monster-types.md）。エンチャンテッド・モンスターの範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
terminology_notes: "呪文名アニメイト・デッド（T0687）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] アニメイト・デッド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 無期限 |
| 効果範囲 | 射程内の通常の骨格または死体 |
| セーブ | なし |
| 数 | 術者レベル1につきHD1分のスケルトンかゾンビ |
| 能力値 | スケルトンはB/XのAC 7、HDは元の生物と同じ。ゾンビはB/XのAC 8、HDは生前より1多い。キャラクターのレベルは数えない。呪文と特殊能力は持たない。 |
| 支配の終了 | 破壊されるか、クレリックか<span class="spell-name">ディスペル・マジック</span>によって解除されるまで術者に従う。 |

### [RoT] 補足

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | スケルトンは12、ゾンビは11 |
| クレリックによる解除 | [ターニング・アンデッド（RL-CLS-003）](../rules/cls/rl-cls-003.md)で退散または消滅の結果を受けた個体は、この呪文の効果が解けて術者の支配を離れる。その個体は動かない骨格または死体に戻る。 |

### [RoT] 現れたモンスターの扱い

| 項目 | 内容 |
| --- | --- |
| スケルトンとゾンビ | アンデッドかつエンチャンテッド・モンスターとして扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">アニメイト・デッド</span>は、骨や死体を動かして従わせる呪文である。

術者から60フィート（18.3m）以内にある通常の骨格や死体が、スケルトンやゾンビになって動き出す。動かせる量は、術者レベル1につきHD1分である。たとえば8レベルの術者なら、HDの合計が8になるまで動かせる。

スケルトンの上昇型ACは12で、HDはもとの生き物と同じである。ゾンビの上昇型ACは11で、HDは生前より1多い。キャラクターの死体を使う場合、そのキャラクターのレベルは数えず、もとの種族のHDだけを使う。どちらも呪文や特殊能力は持たない。

この呪文で動いた個体は、壊されるか、<span class="spell-name">ディスペル・マジック</span>で呪文を解かれるまで術者に従う。

クレリックのターニング・アンデッドでも呪文は解ける。この呪文で動かした個体が退散または消滅の結果を受けると、その個体の呪文効果と術者の支配が終わり、動かない骨格または死体に戻る。消滅の場合、アンデッドとしては破壊される。

この呪文によって動かされたスケルトンとゾンビは、アンデッドかつエンチャンテッド・モンスターとして扱う。
