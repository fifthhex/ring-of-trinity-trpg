---
monster_id: "rock-baboon"
title: "ロック・バブーン"
title_en: "Rock Baboon"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/rock-baboon.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B41
    pdf: 43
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
  - "叫び声で意思を伝え合うことは、仕組みに関係しない描写として入れない。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。数値のない大きさの表現も、B/Xの記述どおりに示す。"
  - "兆候の導出：骨や枝を拾ってクラブとして使うこと（基本ルール）から、投げ捨てられた骨や枝（視覚）。何でも食べるが肉を好むこと（基本ルール）から、肉をむしり取られた獲物の残骸（視覚）。強い雄が率いる群れで、獰猛で気が荒いこと（基本ルール）と出現数2〜12（巣穴5〜30）から、群れが吠え合う声（聴覚）。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ロック・バブーン（T0810）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ロック・バブーン

| 項目 | ロック・バブーン |
| --- | --- |
| HD | 2 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | クラブ1・噛みつき1 |
| ダメージ | 1〜6/1〜3 |
| 出現数 | 2〜12（巣穴・野外5〜30） |
| モラール | 8 |
| 財宝タイプ | U |
| アラインメント | ニュートラル |
| 経験点 | 20 |

### [RoT] 変換した値

| 項目 | ロック・バブーン |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ふつうのヒヒより大きい |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

ロック・バブーンは、知性の高い大型の哺乳類である。群れで暮らし、群れは強い雄が率いる。獰猛で、気性が荒い。

雑食だが、肉を特に好む。

道具や武器を作ることはないが、骨や木の枝を拾ってクラブ代わりに使う。

## [RoT] 兆候

握りやすい太さの骨や枝があちこちに投げ捨てられ、肉をむしり取られた獲物の残骸が転がっている。近くから、群れが吠え合う荒々しい声が聞こえる。
