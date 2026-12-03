---
monster_id: "unicorn"
title: "ユニコーン"
title_en: "Unicorn"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/unicorn.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X41
    pdf: 43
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
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のUnicorn（p.334）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：額から角の生えた、すらりとした馬の姿であること（基本ルール）と大きさラージから、すらりとした馬の蹄の跡（視覚）と、角のある馬の姿（視覚）。臆病であること（基本ルール）から、一瞬見えてすぐに消えること。瞬間移動は乗り手とともに行うと書かれているため、痕跡には使わない。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ユニコーン（T0939）、ホース（T0887）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ユニコーン

| 項目 | ユニコーン |
| --- | --- |
| HD | 4* |
| 移動 | 1ターン240'（73.2m）、1ラウンド80'（24.4m） |
| 攻撃 | 蹄2・角1 |
| ダメージ | 各1〜8 |
| 出現数 | 1〜6（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ローフル |
| 経験点 | 125 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 乗り手 | 清らかな乙女だけが話しかけたり乗ったりできる。 |
| 瞬間移動 | 魔法の瞬間移動を1日に1回使える。距離は360'（109.7m）までで、乗り手も一緒に移る。 |

### [RoT] 変換した値

| 項目 | ユニコーン |
| --- | --- |
| 上昇型AC | 17 |
| セーブ（B/Xの指定） | ファイター8レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +7 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +6 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +3 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | モンスター |

<!-- section: rules -->

## 基本ルール

ユニコーンは、額に角のある、細身の馬の姿をした生物である。

1日に1回、魔法で瞬間移動できる。距離は360フィート（109.7m）までで、乗り手も一緒に移動する。

ユニコーンに話しかけたり、乗ったりできるのは、清らかな乙女だけである。

気性は荒い。また、臆病でもある。

## [RoT] 兆候

すらりとした馬の蹄の跡が、森の奥へ続いている。木立の向こうに、額に長い角を生やした馬の姿が一瞬見え、すぐに消えることもある。
