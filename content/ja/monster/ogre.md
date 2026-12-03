---
monster_id: "ogre"
title: "オーガ"
title_en: "Ogre"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/ogre.md"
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
  - "docs/decisions/2026-11-26-monster-size-categories.md（[RoT]の大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "持ち歩く金貨は、B/Xが範囲とダイスを併記しているため、両方を示す。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出：巨大な人型で、大きさの表の身長8〜10フィートから、人の背丈を大きく超える足跡（視覚）と低く太い声（聴覚）。洞窟に住むことが多いこと（基本ルール）から、洞窟へ続く足跡。獣の皮を着ること（基本ルール）から、剥いだ獣の皮（視覚）。嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名オーガ（T0801）、ネアンデルタール（T0798）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] オーガ

| 項目 | オーガ |
| --- | --- |
| HD | 4+1 |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | クラブ1 |
| ダメージ | 1〜10 |
| 出現数 | 1〜6（巣穴・野外2〜12） |
| モラール | 10 |
| 財宝タイプ | C＋1,000gp |
| アラインメント | カオティック |
| 経験点 | 125 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 持ち歩く財宝 | 巣穴以外の場所で出会ったオーガは、袋に入れた100〜600gp（1d6×100）を持ち歩いている。 |

### [RoT] 変換した値

| 項目 | オーガ |
| --- | --- |
| 上昇型AC | 14 |
| セーブ（B/Xの指定） | ファイター4レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |

## [互換] 大きさ

| 項目 | 内容 |
| --- | --- |
| 身長 | ふつう8〜10'（2.4〜3.0m） |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | ヒューマノイド |

<!-- section: rules -->

## 基本ルール

オーガは、巨大で恐ろしい人型の生物である。洞窟に住むことが多く、獣の皮を身にまとっている。

ネアンデルタールを憎んでおり、見れば攻撃する。

巣穴以外の場所で出会ったオーガは、100〜600gp（1d6×100）を詰めた大袋を持ち歩いている。

## [RoT] 兆候

人の背丈を大きく超える者の足跡が洞窟へ続き、入口のあたりには剥いだ獣の皮が散らばっている。中からは、低く太い声が響いてくる。
