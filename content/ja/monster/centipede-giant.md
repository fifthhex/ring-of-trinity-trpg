---
monster_id: "centipede-giant"
title: "ジャイアント・センティピード"
title_en: "Centipede, Giant"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/centipede-giant.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B33
    pdf: 35
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-26-monster-size-categories.md（[RoT]の大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "HD1/2は、経験点をモンスターの経験点表の「1未満」の行で求めた。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出：足の多い虫で湿った暗い場所を好むこと（基本ルール）から、湿った暗がりで這う音（聴覚）。大きさの表の体長1フィートと出現数2〜8から、足の長さほどの虫が何匹も（視覚）。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ジャイアント・センティピード（T0751）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ジャイアント・センティピード

| 項目 | ジャイアント・センティピード |
| --- | --- |
| HD | 1/2（HP1〜4） |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 噛みつき1 |
| ダメージ | 毒 |
| 出現数 | 2〜8（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 5 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 毒 | 噛みつきにダメージはない。噛まれた者は<span class="saving-throw">【毒】</span>セーブに失敗すると、10日間ひどく体調を崩す。移動はできるが速度は半分で、体を使うほかの行動はとれない。 |

### [RoT] 変換した値

| 項目 | ジャイアント・センティピード |
| --- | --- |
| 上昇型AC | 10 |
| セーブ（B/Xの指定） | ノーマル・マン |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +1 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | -1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | -2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -3 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 体長 | 1'（0.3m） |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | スモール |
| タイプ | ローライフ |

<!-- section: rules -->

## 基本ルール

ジャイアント・センティピードは、湿った暗い場所を好む、足の多い虫である。

噛みつき自体はダメージを与えない。そのかわり、噛まれた者は<span class="saving-throw">【毒】</span>セーブを行い、失敗すると10日間、重い病にかかった状態になる。その間、移動はできても速度は半分で、体を使うほかの行動はとれない。

## [RoT] 兆候

湿った暗がりで、たくさんの足が石の上をかさかさと這う音がする。物陰には、足の長さほどの多足の虫が何匹も見え隠れする。
