---
monster_id: "gnoll"
title: "ノール"
title_en: "Gnoll"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/gnoll.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B35
    pdf: 37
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
  - "ノールの成り立ちについてのうわさは、仕組みに関係しないため入れない。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のGnoll Warrior（p.289）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "B/XのGnollに当たるSRDの項目として、Gnoll Warriorを使った。"
  - "兆候の導出：ハイエナに似た人型の生物であること（基本ルール）と出現数（野外3〜18）から、獣じみた声で言い争う声（聴覚）。働くのを嫌い、脅しと盗みで暮らすこと（基本ルール）から、荒らされた荷や奪われた品の残骸（視覚）。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000381の修正として（オーナーのUser commentによる）、基本ルールの文を、集団と戦闘を先に、知性と暮らしを後に置く構成に組み替えた（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000384の修正として（オーナーのUser commentによる）、基本ルールの文を、指導者の数を、旧版どおりノール20体ごとに1体という規定だけで示した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ノール（T0767）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ノール

| 項目 | ノール |
| --- | --- |
| HD | 2 |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | 武器1 |
| ダメージ | 2〜8または武器＋1 |
| 出現数 | 1〜6（巣穴・野外3〜18） |
| モラール | 8 |
| 財宝タイプ | D |
| アラインメント | カオティック |
| 経験点 | 20 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 指導者 | 20体ごとに1体いる。HP16で、HD3のモンスターとして攻撃する。 |

### [RoT] 変換した値

| 項目 | ノール |
| --- | --- |
| 上昇型AC | 14 |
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
| タイプ | ヒューマノイド |

<!-- section: rules -->

## 基本ルール

ノールは、ハイエナに似た人型の生物である。ノール20体ごとに、指導者が1体いる。指導者はHP16で、HD3のモンスターとして攻撃する。

武器は種類を選ばず、どれでも使う。体の力は強い。

知性は低い。働くことを嫌い、盗みを働いたり、ほかの者を脅したりして暮らしている。

## [RoT] 兆候

獣じみた声で、言い争ったりがなり立てたりする声が聞こえる。道ばたには、荒らされた荷や奪われた品の残骸が捨てられている。

<!-- section: gm-guidance -->

## GM裁定の指針

### [RoT] 指導者・族長・王・護衛の能力値

個別の記述に値がある項目は、その値を使う。記載のない能力値や経験点は、普通の個体と同じ値を使う。
