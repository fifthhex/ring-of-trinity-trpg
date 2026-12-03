---
monster_id: "ape-white"
title: "ホワイト・エイプ"
title_en: "Ape, White"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/ape-white.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B30
    pdf: 32
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-22-monster-issue-rulings.md（ISS-000121で承認された大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "兆候の導出：巣穴に近づく者をまず威嚇すること（基本ルール）から、威嚇の唸り声や物音（聴覚）。石を投げる特殊能力から、転がっている石（視覚）。洞窟で暮らすこと（基本ルール）から、場所を洞窟とした。大きさミディアム・知性なしのため、言葉の兆候はない。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000370の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ホワイト・エイプ（T0727）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ホワイト・エイプ

| 項目 | ホワイト・エイプ |
| --- | --- |
| HD | 4 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | かぎ爪2 |
| ダメージ | 1〜4/1〜4 |
| 出現数 | 1〜6（巣穴・野外2〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 75 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 石投げ | 1ラウンドに石を1個投げ、1d6のダメージを与える。 |

### [RoT] 変換した値

| 項目 | ホワイト・エイプ |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

ホワイト・エイプは、洞窟で暮らす白い類人猿である。知性はない。

石を投げることができる。1ラウンドに1個まで投げ、当たると1d6点のダメージを与える。

巣穴に近づく者がいると、最初は威嚇だけを行う。相手が威嚇を無視したときに攻撃する。

## [RoT] 兆候

洞窟の奥から、こちらを威嚇するような唸り声や物音が響いてくる。足もとには、投げつけられたらしい石があちこちに転がっている。
