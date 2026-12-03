---
schema_version: ms-0.5
id: ms-spell-animate-dead
type: spell
title: アニメイト・デッド
language: ja
status: generated
source_content:
  - path: content/ja/spell/animate-dead.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - RSBの[互換]能力値にある下降型AC（スケルトン7、ゾンビ8）は本文に載せず、[RoT]の上昇型AC（12、11）だけを示した。Contentの本文も上昇型ACだけを示している。
  - 上昇型ACとターニング・アンデッドによる解除はRSBで[RoT]のため、[RoT]の節に分けた。
  - RSBのクレリックによる解除の行にあったRL-CLS-003（ターニング・アンデッド）へのリンクを、本文に参照を書かない規則により削除した。能力の名前は本文に残し、参照先の内容は取り込んでいない。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名アニメイト・デッド（T0687）は用語集でdraftであり、表記の承認を確認していない。
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
  - "2026-11-28のオーナーの決定により、[RoT]の節「現れたモンスターの扱い」を最後に加え、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを示した（docs/decisions/2026-11-28-enchanted-monsters.md）。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-28T10:47Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">アニメイト・デッド</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 無期限 |
| 効果範囲 | 射程内の通常の骨格または死体 |
| セーブ | なし |

<span class="spell-name">アニメイト・デッド</span>は、骨や死体を動かして従わせる呪文である。

術者から60フィート（18.3m）以内にある通常の骨格や死体が、スケルトンやゾンビになって動き出す。動かせる量は、術者レベル1につきHD1分である。たとえば8レベルの術者なら、HDの合計が8になるまで動かせる。

スケルトンのHDは、もとの生き物と同じである。ゾンビのHDは、生前より1多い。キャラクターの死体を使う場合、そのキャラクターのレベルは数えず、もとの種族のHDだけを使う。どちらも呪文や特殊能力は持たない。

この呪文で動いた個体は、壊されるか、<span class="spell-name">ディスペル・マジック</span>で呪文を解かれるまで術者に従う。

## [RoT] ACとターニング・アンデッド

スケルトンの上昇型ACは12、ゾンビの上昇型ACは11である。

クレリックのターニング・アンデッドでも呪文は解ける。この呪文で動かした個体が退散または消滅の結果を受けると、その個体の呪文効果と術者の支配が終わり、動かない骨格または死体に戻る。消滅の場合、アンデッドとしては破壊される。

## [RoT] 現れたモンスターの扱い

この呪文によって動かされたスケルトンとゾンビは、アンデッドかつエンチャンテッド・モンスターとして扱う。
