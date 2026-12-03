---
monster_id: "crab-giant"
title: "ジャイアント・クラブ"
title_en: "Crab, Giant"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/crab-giant.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X29
    pdf: 31
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "references/srd/DND_5e_SRD_CC_v5.2.1.pdf（SRD 5.2.1。大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のGiant Crab（p.350）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：浅い水の底、海に近い川、浜辺にいること（基本ルール）から、場所を浜辺や浅瀬とした。はさみ2の攻撃と、いつも飢えていて動くものは何でも襲うこと（基本ルール）から、はさみで砕かれた獲物の残骸（視覚）。根拠が視覚だけのため1行とした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ジャイアント・クラブ（T0847）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ジャイアント・クラブ

| 項目 | ジャイアント・クラブ |
| --- | --- |
| HD | 3 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | はさみ2 |
| ダメージ | 2〜12/2〜12 |
| 出現数 | 1〜2（巣穴・野外1〜6） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 35 |

### [RoT] 変換した値

| 項目 | ジャイアント・クラブ |
| --- | --- |
| 上昇型AC | 17 |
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

ジャイアント・クラブは、知性を持たない巨大なカニである。常に飢えていて、動くものは何でも襲う。

泳げない。すみかは浅い水底や海に近い川、浜辺で、海水・淡水のどちらにもいる。

## [RoT] 兆候

浜辺や浅瀬に、はさみで砕かれ、断ち切られた獲物の殻や骨が散らばっている。
