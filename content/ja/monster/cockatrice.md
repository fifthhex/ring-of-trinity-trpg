---
monster_id: "cockatrice"
title: "コカトリス"
title_en: "Cockatrice"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/cockatrice.md"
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
  - "docs/decisions/2026-11-26-monster-size-categories.md（[RoT]の大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。数値のない大きさの表現も、B/Xの記述どおりに示す。"
  - "兆候の導出：触れられた者が石になる特殊能力から、石になった生き物（視覚）。コカトリス自身が小さいこと（基本ルール・大きさ）から、犠牲者を小さな生き物とした。雄鶏の脚と蛇の尾（基本ルール）から、鳥の足跡と尾を引きずった跡（視覚）。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名コカトリス（T0846）、スネイク（T0816）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コカトリス

| 項目 | コカトリス |
| --- | --- |
| HD | 5** |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m）／飛行：1ターン180'（54.9m）、1ラウンド60'（18.3m） |
| 攻撃 | くちばし1＋特殊 |
| ダメージ | 1〜6＋石化 |
| 出現数 | 1〜4（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | D |
| アラインメント | ニュートラル |
| 経験点 | 425 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 石化の接触 | 触れられた者は、セーブに失敗すると石になる。 |

### [RoT] 変換した値

| 項目 | コカトリス |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター5レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | 小さい |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | スモール |
| タイプ | モンスター |

<!-- section: rules -->

## 基本ルール

コカトリスは、小さな魔法のモンスターである。雄鶏の頭、翼、脚と、蛇の尾を持つ。

コカトリスに触れられた者は、セーブを行い、失敗すると石になる。攻撃は、くちばしで突く1回だけで、1〜6点のダメージを与える。

## [RoT] 兆候

石になった小さな生き物が、あちこちに転がっている。地面の鳥の足跡には、細い尾を引きずった跡が混じる。

<!-- section: gm-guidance -->

## GM裁定の指針

### [RoT] 石化に対するセーブ

コカトリスに触れられた者のセーブには、<span class="saving-throw">【麻痺・石化】</span>を使う。
