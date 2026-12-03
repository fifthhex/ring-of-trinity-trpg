---
spell_id: "death-spell"
title: "デス・スペル"
title_en: "Death Spell"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/death-spell.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名デス・スペル（T0701）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] デス・スペル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 1ラウンド |
| 効果範囲 | 一辺60'（18.3m）の立方体 |
| セーブ | <span class="saving-throw">【死の光線】</span>セーブ。成功すると効果なし。 |
| 効果 | HD8未満の生物を、レベルの合計で4d8まで殺す。余った分は失われる。 |
| 対象外 | HD8以上の生物、アンデッド |

### [RoT] 殺す順と数え方

| 項目 | 内容 |
| --- | --- |
| 4d8の上限 | すべての対象候補をHDで数え、HDの合計を4d8の出目までとする。[HD・固定HPの成長表（RL-CLS-007）](../rules/cls/rl-cls-007.md)を使うHD8未満のキャラクターでは、経験レベルとHDの個数が一致する。 |
| 選定とセーブ | まずアンデッドとHD8以上の生物を候補から除く。上限の範囲で対象を先に確定し、選ばれた者にセーブを行わせる。セーブに成功してもその対象のHD分は上限に戻らず、次の候補は追加しない。 |
| 扱い | HDの低い生物から順に効く。HDの端数の＋は無視し、HD1未満はHD1として数える（<span class="spell-name">スリープ</span>と同じ）。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">デス・スペル</span>は、範囲内の生物に死をもたらす呪文である。

術者は、240フィート（73.2m）以内に一辺60フィート（18.3m）の立方体の範囲を選ぶ。GMが4d8を振り、出た数がHDの合計の上限になる。範囲内の生物から、アンデッドとHD8以上の生物を先に除く。残った生物をHDの低い順に数え、合計が上限を超えない範囲で、セーブの前に対象を確定する。HDの端数の＋は無視し、HD1未満の生物はHD1として数える。使い切れなかった分は失われる。

対象は<span class="saving-throw">【死の光線】</span>セーブを行い、失敗すると死ぬ。セーブに成功してもその対象のHD分は上限に戻らず、次の候補は追加しない。
