---
spell_id: "resist-fire"
title: "レジスト・ファイアー"
title_en: "Resist Fire"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/resist-fire.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-24-half-damage-rounding.md（セーブ成功で半減する際の端数処理）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名レジスト・ファイアー（T0626）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] レジスト・ファイアー

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 2ターン |
| 効果範囲 | 生物1体 |
| セーブ | なし |
| 熱と通常の火 | 害を受けない。 |
| 魔法の火 | セーブに＋2（火を生む呪文や、火のブレスを含む）。ダメージはダイス1個につき1点減る。ダイス1個につき最低1点は受ける。 |

### [RoT] 火のブレスの軽減とセーブ半減

| 項目 | 内容 |
| --- | --- |
| HPでダメージが決まる火のブレス | ダイスを振らない場合、ブレスを吐いた生物のHD1につき1点を引く。最低値もそのHDの数とする。 |
| 軽減とセーブ半減の順序 | 減算と最低値の適用を先に行う。セーブ成功で半減する場合はその後で半分にし、[RL-CBT-027](../rules/cbt/rl-cbt-027.md)に従って端数を切り捨てる。最低値は半減後には適用しない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">レジスト・ファイアー</span>は、火から身を守る呪文である。

術者から30フィート（9.1m）以内の生物1体が、2ターンの間守られる。守られた生物は、熱や通常の火で害を受けない。

魔法の火（火を生む呪文や、火のブレスを含む）に対しては、セーブに＋2が付き、ダメージがダイス1個につき1点減る。ただし、ダイス1個につき最低1点のダメージは受ける。火のブレスのダメージがダイスを振らずHPで決まる場合は、ブレスを吐いた生物のHD1につき1点を引き、最低値もそのHDの数とする。

先にダメージから所定の点数を引き、その結果が最低値を下回れば最低値を使う。攻撃の規定によりセーブ成功で半減する場合は、その結果を半分にして、[セーブの共通処理（RL-CBT-027）](../rules/cbt/rl-cbt-027.md)に従い端数を切り捨てる。最低値を適用するのは半減前の1回だけである。
