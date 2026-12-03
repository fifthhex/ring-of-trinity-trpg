---
monster_id: "skeleton"
title: "スケルトン"
title_en: "Skeleton"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/skeleton.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B42
    pdf: 44
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "content/ja/rules/mon/rl-mon-006.md（アンデッドと毒）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "references/srd/DND_5e_SRD_CC_v5.2.1.pdf（SRD 5.2.1。大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のSkeleton（p.325）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：アンデッドで、墓地やダンジョンなど人けのない場所でよく出会うこと（基本ルール）から、場所とかすかな冷気（触覚）。ダンジョンは墓地とは限らないため、場所は「人けのない通路」とした（2026-11-25のオーナー指摘）。HD1と最も弱いアンデッドの一つのため、冷気はかすかにした。動く骸骨であること（基本ルール）と出現数3〜12から、骨がぶつかり合う音（聴覚）。骨だけの体のため腐臭は書かない。嗅覚・味覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-11-28のオーナーの決定により、B/Xがエンチャンテッドと名指ししているため、[互換]に常にエンチャンテッド・モンスターであることを加えた（docs/decisions/2026-11-28-enchanted-monsters.md）。範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名スケルトン（T0815）、アンデッド（T1053）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] スケルトン

| 項目 | スケルトン |
| --- | --- |
| HD | 1 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 1回 |
| ダメージ | 1〜6または武器 |
| 出現数 | 3〜12（巣穴・野外3〜30） |
| モラール | 12 |
| 財宝タイプ | なし |
| アラインメント | カオティック |
| 経験点 | 10 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| アンデッド | ターニング・アンデッドの対象になる。<span class="spell-name">スリープ</span>と魅了の呪文、心を読む効果が効かない。毒の効果も受けない。 |
| 死ぬまで戦う | 倒されるまで必ず戦う。 |
| エンチャンテッド・モンスター | 常にエンチャンテッド・モンスターである。 |

### [RoT] 変換した値

| 項目 | スケルトン |
| --- | --- |
| 上昇型AC | 12 |
| セーブ（B/Xの指定） | ファイター1レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | アンデッド |

<!-- section: rules -->

## 基本ルール

スケルトンは、動く骸骨である。高レベルのマジック・ユーザーやクレリックが骸骨を動かし、番人として置いていることがある。墓地やダンジョンなど、人の寄りつかない場所でよく出会う。

倒されるまで、戦うのをやめない。クレリックのターニング・アンデッドは、アンデッドであるこのモンスターにも効く。<span class="spell-name">スリープ</span>、魅了の呪文、心を読む効果、毒の影響は受けない。

このモンスターは、常にエンチャンテッド・モンスターである。

## [RoT] 兆候

人けのない通路に、かすかな冷気が漂う。どこからか、乾いた骨がぶつかり合うような、かたかたという音が聞こえる。
