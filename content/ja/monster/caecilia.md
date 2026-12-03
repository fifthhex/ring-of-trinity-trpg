---
monster_id: "caecilia"
title: "カエキリア"
title_en: "Caecilia"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/caecilia.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X28
    pdf: 30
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
  - "兆候の導出：足のない細長い虫であることと、大きさの表の体長約30フィートから、太く長い溝のような這い跡（視覚）。獲物を丸呑みにする特殊能力から、骨が残っていないこと（視覚）。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名カエキリア（T0842）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] カエキリア

| 項目 | カエキリア |
| --- | --- |
| HD | 6* |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 噛みつき1 |
| ダメージ | 1〜8 |
| 出現数 | 1〜3（巣穴・野外1〜3） |
| モラール | 9 |
| 財宝タイプ | B |
| アラインメント | ニュートラル |
| 経験点 | 500 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 丸呑み | 命中ロールの出目（修正を加える前）が19か20のとき、相手を丸呑みにする。呑み込まれると、次のラウンドから毎ラウンド1〜8のダメージを受け、これは自分とカエキリアのどちらかが死ぬまで続く。 |
| 中からの攻撃 | ダガーでしか攻撃できず、命中ロールに－4。 |

### [RoT] 変換した値

| 項目 | カエキリア |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター3レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 体長 | 約30'（9.1m） |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | ローライフ |

<!-- section: rules -->

## 基本ルール

カエキリアは、灰色をした巨大な虫である。体は細長く、足がない。大きな口に鋭い歯が並び、これで噛みついて攻撃する。

カエキリアの修正前の命中ロールが19か20なら、噛みついた相手を丸呑みにする。呑み込まれると、次のラウンドから毎ラウンド1〜8点のダメージを受け、これは自分とカエキリアのどちらかが死ぬまで続く。

丸呑みにされた者は、中からダガーで攻撃することしかできず、その命中ロールに－4の修正を受ける。

## [RoT] 兆候

足跡のない、太く長いものが這った溝のような跡が、地面に続いている。争った跡があっても、獲物の骨ひとつ残っていない。
