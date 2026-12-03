---
monster_id: "wyvern"
title: "ワイヴァーン"
title_en: "Wyvern"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/wyvern.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X42
    pdf: 44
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
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のWyvern（p.343）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：長い尾を持つ、2本脚の翼のある姿で、飛行すること（基本ルール・移動）と大きさラージから、上空を横切る大きな影と、2本脚の足跡、尾を引きずった跡（視覚）。「ドラゴンのような」は架空のモンスターへのたとえで何も説明しないため、兆候と基本ルールの両方で「翼のある大きな爬虫類」とした（2026-11-25のオーナー指示）。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ワイヴァーン（T0947）、ドラゴン（T0753）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ワイヴァーン

| 項目 | ワイヴァーン |
| --- | --- |
| HD | 7* |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m）／飛行：1ターン240'（73.2m）、1ラウンド80'（24.4m） |
| 攻撃 | 噛みつき1・針1 |
| ダメージ | 2〜16/1〜6＋毒 |
| 出現数 | 1〜2（巣穴・野外1〜6） |
| モラール | 9 |
| 財宝タイプ | E |
| アラインメント | カオティック |
| 経験点 | 850 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 毒針 | 尾を頭の上に曲げて、前にいる相手を刺す。刺された者は<span class="saving-throw">【毒】</span>セーブに失敗すると死ぬ。 |

### [RoT] 変換した値

| 項目 | ワイヴァーン |
| --- | --- |
| 上昇型AC | 16 |
| セーブ（B/Xの指定） | ファイター4レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | モンスター |

<!-- section: rules -->

## 基本ルール

ワイヴァーンは、翼のある大型の爬虫類である。脚は2本で、尾が長い。

攻撃は、噛みつきと尾の針で行う。尾は頭の上を越えて前へ曲がり、正面にいる相手に届く。針に刺された者は<span class="saving-throw">【毒】</span>セーブを行い、失敗すると死ぬ。

## [RoT] 兆候

上空を、長い尾を持つ、翼のある大きな爬虫類の影が横切る。地面には、2本脚の大きな足跡と、尾を引きずった跡が残っている。
