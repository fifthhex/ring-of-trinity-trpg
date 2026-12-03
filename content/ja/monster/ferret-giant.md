---
monster_id: "ferret-giant"
title: "ジャイアント・フェレット"
title_en: "Ferret, Giant"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/ferret-giant.md"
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
  - "docs/decisions/2026-11-26-monster-size-categories.md（[RoT]の大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出：地下でジャイアント・ラットを狩ること（基本ルール）と噛みつきの攻撃から、噛み殺されたジャイアント・ラットの死骸（視覚）。根拠が視覚だけのため1行とした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ジャイアント・フェレット（T0763）、ジャイアント・ラット（T0808）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ジャイアント・フェレット

| 項目 | ジャイアント・フェレット |
| --- | --- |
| HD | 1+1 |
| 移動 | 1ターン150'（45.7m）、1ラウンド50'（15.2m） |
| 攻撃 | 噛みつき1 |
| ダメージ | 1〜8 |
| 出現数 | 1〜8（巣穴・野外1〜12） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 15 |

### [RoT] 変換した値

| 項目 | ジャイアント・フェレット |
| --- | --- |
| 上昇型AC | 14 |
| セーブ（B/Xの指定） | ファイター1レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 体長 | 3'（0.9m） |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | スモール |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

ジャイアント・フェレットは、小型の哺乳類である。地下でジャイアント・ラットを狩る。

気性が読めず、人間を襲うことがある。ジャイアント・ラットを狩らせるために人が訓練したものもいるが、その場合も、訓練した者を含めて人間を襲うおそれがある。

## [RoT] 兆候

地下の通路に、噛み殺されたジャイアント・ラットの死骸が転がっている。
