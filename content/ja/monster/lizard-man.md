---
monster_id: "lizard-man"
title: "リザード・マン"
title_en: "Lizard Man"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/lizard-man.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B38
    pdf: 40
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-22-monster-issue-rulings.md（ISS-000121で承認された大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "兆候の導出：トカゲの頭と尾を持つ人の姿で、水に住み、部族で暮らすこと（基本ルール）と、出現数2〜8（巣穴6〜36）から、尾を引きずった跡を伴う人のような足跡が群れで水の中へ続くこと（視覚）。根拠が視覚だけのため1行とした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名リザード・マン（T0787）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] リザード・マン

| 項目 | リザード・マン |
| --- | --- |
| HD | 2+1 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m）／水中：1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 武器1 |
| ダメージ | 2〜7または武器＋1 |
| 出現数 | 2〜8（巣穴・野外6〜36） |
| モラール | 12 |
| 財宝タイプ | D |
| アラインメント | ニュートラル |
| 経験点 | 25 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 怪力 | ダメージ欄の「武器＋1」は、武器のダメージに1回だけ加える修正。 |

### [RoT] 変換した値

| 項目 | リザード・マン |
| --- | --- |
| 上昇型AC | 14 |
| セーブ（B/Xの指定） | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | ヒューマノイド |

<!-- section: rules -->

## 基本ルール

リザード・マンは、水に住む人型の生物で、トカゲの頭と尾を持つ。ある程度の知性があり、部族を作って暮らす。

スピアや大きなクラブ（メイスとして扱う）などの武器を使う。武器で攻撃するときは、武器のダメージに、怪力による＋1を1回だけ加える。武器を使わないときは、ダメージ欄の2〜7点を使う。

人間やデミヒューマンを捕まえて、部族の巣穴に連れ帰ろうとする。

## [RoT] 兆候

水辺のぬかるみに、尾を引きずった跡を伴う人のような足跡が、群れをなして水の中へ続いている。
