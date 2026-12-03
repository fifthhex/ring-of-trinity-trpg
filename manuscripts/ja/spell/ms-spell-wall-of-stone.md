---
schema_version: ms-0.5
id: ms-spell-wall-of-stone
type: spell
title: ウォール・オヴ・ストーン
language: ja
status: generated
source_content:
  - path: content/ja/spell/wall-of-stone.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "作る時点の大きさの固定、物理的な突破、魔法による解除の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "物理的な突破の「適用できる障害物のルールに従う」は、「に従う」が本文に書けない語のため「当てはまる障害物のルールがあれば、それを使う」とした。どのルールかは特定していない（Contentも特定していない）。別の章のルールを使わせる文のため、反応表・成長表と同じくオーナーの確認事項とする。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ウォール・オヴ・ストーン（T0698）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:11Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ウォール・オヴ・ストーン</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 突き破られるか<span class="spell-name">ディスペル・マジック</span>で解除されるまで |
| 効果範囲 | 体積1,000ft3（28.3m3）、厚さ2'（0.6m）の石の壁 |
| セーブ | なし |

<span class="spell-name">ウォール・オヴ・ストーン</span>は、石の壁を作る呪文である。

術者は、60フィート（18.3m）以内に、厚さ2フィート（0.6m）、体積1,000立方フィート（28.3m3）の石の壁を好きな形で作る。たとえば高さ10フィート（3.0m）・長さ50フィート（15.2m）の壁にできる。壁は地面などの上に立てる必要があり、他の物がある場所には作れない。

壁は、突き破られるか、<span class="spell-name">ディスペル・マジック</span>で解除されるまで残る。

## [RoT] 大きさと壁の突破

作る時点の壁は、厚さ2フィート（0.6m）、体積1,000立方フィート（28.3m3）で固定される。

壁を物理的に破るときは、当てはまる障害物のルールがあれば、それを使う。なければ、GMは石材・厚さ・使う道具をもとに、通れるだけの穴を開けられるか判断する。通れる穴が開けば、その場所を通過できる。「突き破られる」で失われるのは壊した部分だけで、それ以外は引き続き石の壁として通行を遮る。

<span class="spell-name">ディスペル・マジック</span>による解除に成功すると、壁全体がなくなる。
