---
monster_id: "gorgon"
title: "ゴルゴン"
title_en: "Gorgon"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/gorgon.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X33
    pdf: 35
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
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のGorgon（p.292）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：石化の息が長さ60フィート・幅10フィートの雲であること（特殊能力）から、一直線の帯状に並ぶ石像（視覚）。雄牛のような姿と大きさラージから、大きな蹄の跡（視覚）。突撃して角で突くこと（特殊能力）から、突進でえぐれた跡（視覚）。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ゴルゴン（T0881）は2026-10-26の決定記録（用語集40 IDの日本語表記の限定承認）で承認済み。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ゴルゴン

| 項目 | ゴルゴン |
| --- | --- |
| HD | 8* |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 角1または息 |
| ダメージ | 2〜12または石化 |
| 出現数 | 1〜2（巣穴・野外1〜4） |
| モラール | 8 |
| 財宝タイプ | E |
| アラインメント | カオティック |
| 経験点 | 1,200 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 突撃 | 突撃して角が命中すると、2倍のダメージを与える。 |
| 石化の息 | 長さ60'（18.3m）、幅10'（3.0m）の蒸気の雲を吐く。雲の中の者は<span class="saving-throw">【石化】</span>セーブに失敗すると石になる。ゴルゴン自身には効かない。 |

### [RoT] 変換した値

| 項目 | ゴルゴン |
| --- | --- |
| 上昇型AC | 17 |
| セーブ（B/Xの指定） | ファイター8レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +7 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +6 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +3 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | モンスター |

<!-- section: rules -->

## 基本ルール

ゴルゴンは、魔法のモンスターである。雄牛に似ていて、体は大きな鉄のうろこで覆われている。

石化させる蒸気を吐く。蒸気は、長さ60フィート（18.3m）、幅10フィート（3.0m）の雲になる。雲の中にいる者は<span class="saving-throw">【石化】</span>セーブを行い、失敗すると石になる。ゴルゴンは、自分の吐いた蒸気の影響を受けない。

大きな角でも攻撃する。突撃して角が当たったときは、ダメージが2倍になる。

## [RoT] 兆候

石になった生き物の像が、帯のように一直線に並んで立っている。地面には、雄牛のような大きな蹄の跡と、突進でえぐれた跡が残っている。

<!-- section: gm-guidance -->

## GM裁定の指針

### [RoT] 石化の息の使用頻度

石化の息を使える回数には上限を設けない。ゴルゴンが必要と判断すれば、毎ラウンド使う。
