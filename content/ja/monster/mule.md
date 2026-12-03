---
monster_id: "mule"
title: "ミュール"
title_en: "Mule"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/mule.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B39
    pdf: 41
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
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のMule（p.357）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：馬とロバの交雑種で、大きさミディアム（馬はラージ）であること（基本ルール・大きさ）と、蹴りの攻撃、出現数1〜8（野外2〜12）から、馬より小さな蹄の跡がいくつも（視覚）。頑固で、悩まされたり興奮したりすると噛みつき蹴ること（基本ルール）から、いら立った鳴き声（聴覚）。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ミュール（T0797）、ホース（T0887）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ミュール

| 項目 | ミュール |
| --- | --- |
| HD | 2 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 蹴り1または噛みつき1 |
| ダメージ | 1〜4または1〜3 |
| 出現数 | 1〜8（巣穴・野外2〜12） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 20 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| ダンジョン | GMが認めれば、ダンジョンに連れて入れる。 |
| 荷物 | 2,000cnまでは1ターンに120'（36.6m）、2,000cnを超えて4,000cnまでは1ターンに60'（18.3m）。最大荷重は4,000cn。[荷重の選択ルール（RL-EQP-003）](../rules/eqp/rl-eqp-003.md)のラバの表と同じ。 |
| 戦闘 | 攻撃を教え込むことはできない。ただし自衛のためなら戦う。 |

### [RoT] 変換した値

| 項目 | ミュール |
| --- | --- |
| 上昇型AC | 12 |
| セーブ（B/Xの指定） | ノーマル・マン |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +1 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | -1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | -2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -3 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

ミュールは、馬とロバをかけ合わせた動物である。GMが認めれば、ダンジョンにも連れて行ける。

荷物が2,000cnまでなら、1ターンに120フィート（36.6m）移動する。2,000cnを超えて4,000cnまでなら、1ターンに60フィート（18.3m）移動する。4,000cnより多くは運べない。これは[荷重の選択ルール（RL-EQP-003）](../rules/eqp/rl-eqp-003.md)のラバの表と同じである。

頑固な性格で、困らされたり興奮したりすると、噛んだり蹴ったりすることがある。攻撃を教え込むことはできない。ただし自衛のためなら戦う。

## [RoT] 兆候

馬のものより小さな蹄の跡がいくつも並び、ときおり、いら立ったような鳴き声が聞こえる。
