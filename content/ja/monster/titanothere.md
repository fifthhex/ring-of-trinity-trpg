---
monster_id: "titanothere"
title: "タイタノテア"
title_en: "Titanothere"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/titanothere.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X40
    pdf: 42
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
  - "出現数のダンジョン「0」は、ダンジョンでは出現しないことを示すB/Xの値である。"
  - "「失われた世界」にだけいるという記述は、遭遇の場所を限る設定のため入れない。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出：草や木の葉を食べ、大きさの表の肩の高さ12フィートであること（基本ルール・大きさ）から、高いところまで食いちぎられた葉（視覚）。大型哺乳類で、小さな群れでいること（基本ルール）から、群れの大きく重い足跡（視覚）。根拠が視覚だけのため1行とした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名タイタノテア（T0933）、ライノセラス（T0912）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] タイタノテア

| 項目 | タイタノテア |
| --- | --- |
| HD | 12 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 頭突きまたは踏みつけ |
| ダメージ | 2〜12/3〜24 |
| 出現数 | 0（巣穴・野外1〜6） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 1,100 |

### [RoT] 変換した値

| 項目 | タイタノテア |
| --- | --- |
| 上昇型AC | 14 |
| セーブ（B/Xの指定） | ファイター6レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 肩の高さ | 12'（3.7m） |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ヒュージ |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

タイタノテアは、先史時代の大型の哺乳類で、サイに似ており、先端の丸い角を持つ。小さな群れで暮らし、草や木の葉を食べる。手出しをしなければ、ふつうはおとなしい。戦うときは、頭突きか踏みつけで攻撃する。

## [RoT] 兆候

木々の高いところまで葉が食いちぎられ、大きく重い獣の足跡が、小さな群れになって続いている。

<!-- section: gm-guidance -->

## GM裁定の指針

### [RoT] 頭突きと踏みつけのダメージ

ダメージ欄の値は攻撃と同じ順に対応させ、頭突きは2〜12点、踏みつけは3〜24点とする。
