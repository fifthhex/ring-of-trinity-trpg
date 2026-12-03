---
spell_id: "charm-monster"
title: "チャーム・モンスター"
title_en: "Charm Monster"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 4
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/charm-monster.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X15
    pdf: 17
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名チャーム・モンスター（T0676）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] チャーム・モンスター

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 特殊 |
| 効果範囲 | HD3以下なら3d6体、それ以外は1体（HDの数え方は下記[RoT]） |
| 対象 | アンデッド以外のすべての生物 |
| 効果 | <span class="spell-name">チャーム・パーソン</span>と同じ。 |

### [RoT] Charm Personと同じとする点

| 項目 | 内容 |
| --- | --- |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |
| 持続時間と再セーブ | <span class="spell-name">チャーム・パーソン</span>と同じく、再セーブに成功するまで。対象の知力値や適用する知力区分が分かる場合は、その値や区分に従う。どちらも分からない場合、対象は週に1回再セーブを行う。 |
| 命令 | <span class="spell-name">チャーム・パーソン</span>と同じ。 |

### [RoT] 対象数を決めるHD

| 項目 | 内容 |
| --- | --- |
| HDの数え方 | 対象数を決めるときは、HDの端数の＋は無視して数える。たとえばHD3+1の生物はHD3として扱い、3d6体を対象にできる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">チャーム・モンスター</span>は、どんな生物でも心をとらえて味方にする呪文である。働きは<span class="spell-name">チャーム・パーソン</span>と同じだが、アンデッド以外のあらゆる生物が対象になる。

術者から120フィート（36.6m）以内の生物が対象になる。相手のHDが3以下なら、3d6を振って出た数だけの生物を対象にできる。HDが4以上なら、対象は1体だけである。

対象は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると魅了される。魅了の中身、命令の扱い、知力に応じたセーブのやり直しは、<span class="spell-name">チャーム・パーソン</span>と同じである。対象の知力値や適用する知力区分が分かる場合は、その値や区分に従う。どちらも分からない場合、対象は週に1回再セーブを行う。

### [RoT] 対象数を決めるHD

対象数を決めるときは、HDの端数の＋は無視して数える。たとえばHD3+1の生物はHD3として扱い、3d6体を対象にできる。
