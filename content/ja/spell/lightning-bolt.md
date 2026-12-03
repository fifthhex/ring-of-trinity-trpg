---
spell_id: "lightning-bolt"
title: "ライトニング・ボルト"
title_en: "Lightning Bolt"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/lightning-bolt.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/decisions/2026-11-24-half-damage-rounding.md（セーブ成功で半分にしたダメージの端数）"
  - "docs/decisions/2026-11-25-lightning-bolt-repeated-hits.md（折り返しで何度も当たる場合のダメージ）"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "2026-11-27のオーナーの決定（docs/decisions/2026-11-25-lightning-bolt-repeated-hits.mdの追記）により、何度も触れた生物のセーブは1回だけでその結果をすべての通過に当てはめること、ダメージは1回振った値を通過の回数分与えること、折り返した稲妻は来た線を逆向きに戻ることを[RoT]として加えた。"
terminology_notes: "呪文名ライトニング・ボルト（T0673）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ライトニング・ボルト

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 180'（54.9m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 幅5'（1.5m）、長さ60'（18.3m） |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功するとダメージ半分。 |
| ダメージ | 範囲内の生物に、術者レベル1につき1d6点。 |
| 跳ね返り | 60'（18.3m）に達する前に固い面に当たると、全長に達するまで術者の方へ折り返す。 |

### [RoT] 折り返しで何度も当たる場合

| 項目 | 内容 |
| --- | --- |
| 扱い | 稲妻が通過した回数分だけ、ダメージを受ける。 |
| セーブ | セーブは1回だけ行い、その結果をすべての通過に当てはめる。 |
| ダメージ | ダメージは1回だけ振り、その値を通過の回数分与える。セーブに成功した生物には、半分にした値を通過の回数分与える。 |
| 折り返しの向き | 折り返した稲妻は、来た線をそのまま逆向きに戻る。2回目以降も、固い面に当たるたびに、そこで折り返して逆向きに進む。 |

### [RoT] 半減の端数

| 項目 | 内容 |
| --- | --- |
| セーブ成功時 | セーブ成功時のダメージは、半分にした後に端数を切り捨てる。 |

### [RoT] 起点と向きの指定

| 項目 | 内容 |
| --- | --- |
| 直進区間 | 術者は起点と向きを選び、折り返しを考慮する前の長さ60フィート（18.3m）の中心線全体を、術者から180フィート（54.9m）以内に収める。 |
| 折り返し | 障害物に当たって折り返した分も、合計60フィート（18.3m）に数える。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ライトニング・ボルト</span>は、稲妻を走らせる呪文である。

術者は起点と向きを選び、折り返しを考慮する前の長さ60フィート（18.3m）の中心線全体を、術者から180フィート（54.9m）以内に収める。稲妻の幅は5フィート（1.5m）である。稲妻が通った範囲の生物は、術者レベル1につき1d6点のダメージを受ける。<span class="saving-throw">【呪文】</span>セーブに成功した生物は、ダメージが半分になる。半分にした後、端数を切り捨てる。

稲妻は、全長に届く前に壁などの固いものに当たると、そこで折り返して術者のほうへ伸び、全長に届くまで進む。障害物に当たって折り返した分も、合計60フィート（18.3m）に数える。折り返した稲妻に何度も触れた生物は、稲妻が通過した回数分だけダメージを受ける。セーブは1回だけ行い、その結果をすべての通過に当てはめる。ダメージは1回だけ振り、その値を通過の回数分与える。セーブに成功した生物には、半分にした値を通過の回数分与える。折り返した稲妻は、来た線をそのまま逆向きに戻る。2回目以降も、固い面に当たるたびに、そこで折り返して逆向きに進む。
