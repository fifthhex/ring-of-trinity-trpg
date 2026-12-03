---
monster_id: "normal-human"
title: "ノーマル・ヒューマン"
title_en: "Normal Human"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/normal-human.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B40
    pdf: 42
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
  - "B/XのHD「1-4 hit points」は、HDではなくHPの範囲である。経験点はモンスターの経験点表の「1未満」の行で求めた。"
  - "HPの例と、ノーマル・ヒューマンの職業の例は、B/Xの例示のため入れない。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のCommoner（p.275）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "B/XのNormal Humanに当たるSRDの項目として、Commonerを使った。"
  - "兆候の導出：人間であること（基本ルール）から、話し声と足音（聴覚）。商人、兵士、領主、斥候などの職業の人であること（基本ルール）から、身なりや持ち物で仕事がわかること（視覚）。危険を伝えるモンスターではないため、危険を感じさせる描写は入れない。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ノーマル・ヒューマン（T0800）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、RL-CBT-015のキャラクター表「普通の人間」の行を参照する。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ノーマル・ヒューマン

| 項目 | ノーマル・ヒューマン |
| --- | --- |
| HD | HP1〜4 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 武器1 |
| ダメージ | 武器による |
| 出現数 | 1〜4（巣穴・野外1〜20） |
| モラール | 6 |
| 財宝タイプ | U |
| アラインメント | さまざま（ふつうはローフル） |
| 経験点 | 5 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| HP | 年齢、健康、職業に応じて1〜4。 |
| クラス | 冒険を通じて経験点を手にしたら、その時点でクラスを決める必要がある。 |

### [RoT] 変換した値

| 項目 | ノーマル・ヒューマン |
| --- | --- |
| 上昇型AC | 10 |
| セーブ（B/Xの指定） | ノーマル・マン |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +1 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | -1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | -2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -3 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアムまたはスモール |
| タイプ | ヒューマノイド |

<!-- section: rules -->

## 基本ルール

ノーマル・ヒューマンは、クラスを持たない人間である。人間の大部分が、これにあたる。危険な冒険を求めずに暮らしている。

HPは1〜4で、その人の職業、健康状態、年齢に応じて定まる。セーブと命中には、独自の値を使う。命中判定には、[攻撃ボーナス（RL-CBT-015）](../rules/cbt/rl-cbt-015.md)のキャラクター表「普通の人間」の行を使う。

職業によっては、冒険に手を貸すことがある（兵士、斥候、商人、領主など）。冒険を通じて経験点を手にしたら、その時点でクラスを決める必要がある。

## [RoT] 兆候

人の話し声や足音が聞こえてくる。身なりや持ち物から、商人や兵士など、その人たちの仕事がうかがえる。
