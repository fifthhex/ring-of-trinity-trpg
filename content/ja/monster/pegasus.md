---
monster_id: "pegasus"
title: "ペガサス"
title_en: "Pegasus"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/pegasus.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X37
    pdf: 39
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
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のPegasus（p.313）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：翼を持つ馬で飛行できること（基本ルール・移動）から、途中で途切れる蹄の跡（視覚）と大きな羽根（視覚）。大きさラージから、羽根の大きさ。野生で臆病であること（基本ルール）から、姿より先に痕跡が見つかるものとした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000370の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ペガサス（T0908）、ホース（T0887）、ヒポグリフ（T0886）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ペガサス

| 項目 | ペガサス |
| --- | --- |
| HD | 2+2 |
| 移動 | 1ターン240'（73.2m）、1ラウンド80'（24.4m）／飛行：1ターン480'（146.3m）、1ラウンド160'（48.8m） |
| 攻撃 | 蹄2 |
| ダメージ | 1〜6/1〜6 |
| 出現数 | —（巣穴・野外1〜12） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ローフル |
| 経験点 | 25 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 訓練 | そのままでは手なずけられない。幼いうちに捕まえて訓練した場合だけ仕えるようになり、仕える相手はローフルのキャラクターに限られる。 |

### [RoT] 変換した値

| 項目 | ペガサス |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | モンスター |

<!-- section: rules -->

## 基本ルール

ペガサスは、翼を持つ馬である。ある程度の知性がある。

野生で、臆病である。ヒポグリフの天敵である。

そのままでは手なずけられない。幼いうちに捕まえて訓練した場合だけ仕えるようになり、仕える相手はローフルのキャラクターに限られる。

## [RoT] 兆候

馬の蹄の跡が、ある所でふっと途切れ、その先へは続いていない。そばには、馬ほどの体に見合う大きな羽根が落ちている。

<!-- section: gm-guidance -->

## GM裁定の指針

### [RoT] ダンジョンでの出現

通常、ペガサスはダンジョンでは出現しない。
