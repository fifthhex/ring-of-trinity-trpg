---
schema_version: ms-0.5
id: ms-spell-lightning-bolt
type: spell
title: ライトニング・ボルト
language: ja
status: generated
source_content:
  - path: content/ja/spell/lightning-bolt.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "起点と向きの指定、折り返し分を全長に数えること、何度も触れた場合のダメージ、半減の端数はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "何度も触れた生物は通過した回数分だけダメージを受ける扱いは、2026-11-25のオーナー裁定（docs/decisions/2026-11-25-lightning-bolt-repeated-hits.md）による。従来の「ダメージは1回分だけ」を改めた。上限の回数は定めない。Content MDも同じ内容に改めた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ライトニング・ボルト（T0673）は用語集でdraftであり、表記の承認を確認していない。"
  - "2026-11-27のオーナーの決定（docs/decisions/2026-11-25-lightning-bolt-repeated-hits.mdの追記）により、何度も触れた生物のセーブは1回だけでその結果をすべての通過に当てはめること、ダメージは1回振った値を通過の回数分与えること、折り返した稲妻は来た線を逆向きに戻ることを[RoT]として加えた。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T15:18Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ライトニング・ボルト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 180'（54.9m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 幅5'（1.5m）、長さ60'（18.3m） |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功するとダメージ半分 |

<span class="spell-name">ライトニング・ボルト</span>は、稲妻を走らせる呪文である。

術者から180フィート（54.9m）以内に、幅5フィート（1.5m）、長さ60フィート（18.3m）の稲妻が走る。稲妻が通った範囲の生物は、術者レベル1につき1d6点のダメージを受ける。<span class="saving-throw">【呪文】</span>セーブに成功した生物は、ダメージが半分になる。

稲妻は、全長に届く前に壁などの固いものに当たると、そこで折り返して術者のほうへ伸び、全長に届くまで進む。

## [RoT] 起点と向き

術者は稲妻の起点と向きを選ぶ。折り返しを考えに入れない長さ60フィート（18.3m）の中心線の全体を、術者から180フィート（54.9m）以内に収めなければならない。

障害物に当たって折り返した分も、合計60フィート（18.3m）に数える。

折り返した稲妻は、来た線をそのまま逆向きに戻る。2回目以降も、固い面に当たるたびに、そこで折り返して逆向きに進む。

## [RoT] 何度も触れた生物

折り返した稲妻に何度も触れた生物は、稲妻が通過した回数分だけダメージを受ける。

セーブは1回だけ行い、その結果をすべての通過に当てはめる。ダメージは1回だけ振り、その値を通過の回数分与える。セーブに成功した生物には、半分にした値を通過の回数分与える。

## [RoT] 半減の端数

セーブに成功してダメージを半分にした後、端数を切り捨てる。
