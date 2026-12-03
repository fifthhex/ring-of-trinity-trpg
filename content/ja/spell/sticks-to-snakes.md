---
spell_id: "sticks-to-snakes"
title: "スティックス・トゥ・スネイクス"
title_en: "Sticks to Snakes"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/sticks-to-snakes.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/decisions/2026-11-06-ascending-ac.md（上昇型AC）"
  - "content/ja/rules/mon/rl-mon-006.md（毒）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
  - "docs/decisions/2026-11-28-monster-types.md"
editorial_decisions:
  - "2026-11-28のオーナーの決定により、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを[RoT]で示す（docs/decisions/2026-11-28-enchanted-monsters.md、docs/decisions/2026-11-28-monster-types.md）。エンチャンテッド・モンスターの範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
terminology_notes: "呪文名スティックス・トゥ・スネイクス（T0641）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] スティックス・トゥ・スネイクス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン |
| 効果範囲 | 2d8本の棒 |
| セーブ | なし |
| 効果 | 棒を蛇に変える。蛇はクレリックの命令に従う。呪文が終わるか殺されると棒に戻る。 |
| 蛇の能力値 | B/XのAC 6、HD 1、移動 90'（27.4m）（30'（9.1m））、攻撃回数1、ダメージ1d4、セーブはモンスター用のF1、モラール7、アラインメント中立 |
| 毒 | 50%の確率で毒を持つ。 |

### [RoT] 蛇の補足

| 項目 | 内容 |
| --- | --- |
| AC | 上昇型AC 13 |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |
| 毒の判定 | 蛇1匹ごとに判定する。 |
| 毒の効果 | モンスターの毒の共通ルール（RL-MON-006）に従う。 |

### [RoT] 現れたモンスターの扱い

| 項目 | 内容 |
| --- | --- |
| 蛇 | アニマルかつエンチャンテッド・モンスターとして扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">スティックス・トゥ・スネイクス</span>は、棒を蛇に変える呪文である。

術者から120フィート（36.6m）以内にある棒のうち、2d8本が蛇になる。蛇はクレリックの命令に従い、6ターンたつか殺されると棒に戻る。

蛇の能力値は、上昇型AC 13、HD 1、移動90フィート（27.4m）（戦闘中は1ラウンドに30フィート（9.1m））、攻撃回数1、ダメージ1d4である。セーブはモンスター用のF1として行い、修正値は<span class="saving-throw">【死の光線・毒】</span>+3、<span class="saving-throw">【麻痺・石化】</span>+1、<span class="saving-throw">【ドラゴン・ブレス】</span>±0、<span class="saving-throw">【ワンド】</span>+2、<span class="saving-throw">【呪文・ロッド・スタッフ】</span>-1である。モラールは7、アラインメントは中立である。

蛇ごとに判定し、50%の確率でその蛇は毒を持つ。毒の効果は、モンスターの毒の共通ルールに従う。

この呪文によって蛇に変わった棒は、アニマルかつエンチャンテッド・モンスターとして扱う。
