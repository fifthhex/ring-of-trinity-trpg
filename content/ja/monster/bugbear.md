---
monster_id: "bugbear"
title: "バグベア"
title_en: "Bugbear"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/bugbear.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B32
    pdf: 34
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
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。数値のない大きさの表現も、B/Xの記述どおりに示す。"
  - "兆候の導出：大型のゴブリンであること（基本ルール・大きさ）から、ゴブリンに似た大きな足跡（視覚）。とても静かに動き、不意打ちを狙うこと（特殊能力・基本ルール）から、物音がしないこと（聴覚）と、見られているような気配に肌が粟立つ感覚（触覚。PCの体の反応）。嗅覚・味覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名バグベア（T0742）、ゴブリン（T0769）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] バグベア

| 項目 | バグベア |
| --- | --- |
| HD | 3+1 |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | 武器1 |
| ダメージ | 2〜8または武器＋1 |
| 出現数 | 2〜8（巣穴・野外5〜20） |
| モラール | 9 |
| 財宝タイプ | B |
| アラインメント | カオティック |
| 経験点 | 50 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 静かな動き | 1d6で1〜3が出ると、相手の不意を突く。 |
| 怪力 | ダメージ欄の「武器＋1」は、武器のダメージに1回だけ加える修正。 |

### [RoT] 変換した値

| 項目 | バグベア |
| --- | --- |
| 上昇型AC | 14 |
| セーブ（B/Xの指定） | ファイター3レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | 大型のゴブリン |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | ヒューマノイド |

<!-- section: rules -->

## 基本ルール

バグベアは、毛深く体の大きいゴブリンの仲間である。

武器を使うときは、怪力による＋1を、武器のダメージに1回だけ加える。武器を使わないときは、ダメージ欄の2〜8点を使う。

できる限り不意打ちを狙う。物音をほとんど立てずに動けるため、1d6で1〜3が出ると相手の不意を突く。

## [RoT] 兆候

ゴブリンに似た、しかしずっと大きな足跡が残っているのに、物音ひとつしない。静まり返った中で、誰かに見られているような気配に肌が粟立つ。
