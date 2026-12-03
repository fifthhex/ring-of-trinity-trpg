---
spell_id: "resist-cold"
title: "レジスト・コールド"
title_en: "Resist Cold"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 1
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/resist-cold.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-24-half-damage-rounding.md（セーブ成功で半減する際の端数処理）"
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名レジスト・コールド（T0621）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] レジスト・コールド

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 6ターン |
| セーブ | なし |
| 寒さ | 氷点下の気温で害を受けない。 |
| 冷気攻撃へのセーブ | 冷気攻撃に対するセーブに＋2。 |
| 冷気のダメージ | ダイス1個につき1点減る（冷気のブレスのように、ダイスの代わりにHDでダメージが決まる冷気攻撃では、HD1につき1点）。ダイス1個（HD1）につき最低1点は受ける。 |

### [RoT] 対象とセーブ半減

| 項目 | 内容 |
| --- | --- |
| 効果範囲 | 呪文をかけた時点で術者から30'（9.1m）以内にいる生物すべて |
| 軽減とセーブ半減の順序 | 減算と最低値の適用を先に行う。セーブ成功で半減する場合はその後で半分にし、[RL-CBT-027](../rules/cbt/rl-cbt-027.md)に従って端数を切り捨てる。最低値は半減後には適用しない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">レジスト・コールド</span>は、冷気から身を守る呪文である。

呪文をかけた時点で術者から30フィート（9.1m）以内にいる生物は、すべて6ターンの間守られる。

守られた生物は、氷点下の気温でも害を受けない。冷気による攻撃に対するセーブには＋2が付き、冷気のダメージはダイス1個につき1点減る。冷気のブレスのように、ダイスの代わりにHDでダメージが決まる冷気攻撃では、HD1につき1点減る。それでも、ダイス1個（HDなら1）あたり1点は必ず受ける。

先にダメージから所定の点数を引き、その結果が最低値を下回れば最低値を使う。攻撃の規定によりセーブ成功で半減する場合は、その結果を半分にして、[セーブの共通処理（RL-CBT-027）](../rules/cbt/rl-cbt-027.md)に従い端数を切り捨てる。最低値を適用するのは半減前の1回だけである。
