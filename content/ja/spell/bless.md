---
spell_id: "bless"
title: "ブレス"
title_en: "Bless"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 2
reverse_spell: "blight"
reverse_of: null
source_md: "references/bx-source-spell/bless.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。Basic B18とExpert X12で異なる効果範囲と対象条件は、どちらもExpert X12の記載を採る。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名ブレス（T0622）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ブレス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 6ターン |
| 効果範囲 | 20'×20'（6.1m×6.1m）の範囲 |
| セーブ | なし |
| 対象 | かけた時点で範囲内にいる、まだ近接戦闘に入っていない味方すべて |
| 効果 | モラールに＋1。命中ロールとダメージに＋1。 |
| 儀式 | GMの判断で、祝福や清めの儀式の一部として使える。 |

### [RoT] 効果範囲と対象条件

| 項目 | 内容 |
| --- | --- |
| 扱い | 範囲と対象条件はExpert X12を採用する。発動時に20'×20'（6.1m×6.1m）の範囲内にいる味方のうち、近接戦闘に入っていない者が対象となる。遠隔戦闘にだけ参加している味方も含む。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ブレス</span>は、味方を力づける呪文である。

術者は、射程60フィート（18.3m）以内に20×20フィート（6.1m×6.1m）の範囲を選ぶ。発動時に範囲内にいる味方のうち、まだ近接戦闘に入っていない者が対象になる。遠隔戦闘にだけ参加している味方も対象にできる。

対象は6ターンの間、モラールに＋1、命中ロールとダメージに＋1を得る。

GMが認めれば、祝福や清めの儀式の一部として使ってもよい。

この呪文の逆呪文は<span class="spell-name">ブライト</span>である。
