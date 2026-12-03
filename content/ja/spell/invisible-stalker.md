---
spell_id: "invisible-stalker"
title: "インヴィジブル・ストーカー"
title_en: "Invisible Stalker"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/invisible-stalker.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
  - "docs/decisions/2026-11-28-monster-types.md"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "2026-11-28のオーナーの決定により、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを[RoT]で示す（docs/decisions/2026-11-28-enchanted-monsters.md、docs/decisions/2026-11-28-monster-types.md）。エンチャンテッド・モンスターの範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
terminology_notes: "呪文名インヴィジブル・ストーカー（T0704）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] インヴィジブル・ストーカー

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 0' |
| 持続時間 | 任務を果たすまで |
| 効果範囲 | インヴィジブル・ストーカー1体 |
| セーブ | なし |
| 効果 | 招来した者の命令に従い、時間や距離にかかわらず任務を果たすまで続ける。命令の解釈はモンスターの[インヴィジブル・ストーカー](../monster/invisible-stalker.md#基本ルール)の、命令の解釈を扱う段落を参照。 |
| 送り返す方法 | 戦闘で倒すか、クレリックの<span class="spell-name">ディスペル・イーヴル</span> |

### [RoT] 現れたモンスターの扱い

| 項目 | 内容 |
| --- | --- |
| インヴィジブル・ストーカー | コンジュレーションかつエンチャンテッド・モンスターとして扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">インヴィジブル・ストーカー</span>は、姿の見えない追跡者を呼び出す呪文である。呼び出されるのはインヴィジブル・ストーカー1体で、能力値はモンスターの項目による。

追跡者は、呼び出したマジック・ユーザーから与えられた任務に取りかかり、どれほど時間がかかっても、どれほど遠くへ行くことになっても、やり遂げるまでやめない。命令にどう従うかは、モンスターの[インヴィジブル・ストーカー](../monster/invisible-stalker.md#基本ルール)の、命令の解釈を扱う段落を参照する。

呼び出した追跡者を帰らせるには、戦って倒すか、クレリックの<span class="spell-name">ディスペル・イーヴル</span>を使うしかない。

この呪文によって呼び出されたインヴィジブル・ストーカーは、コンジュレーションかつエンチャンテッド・モンスターとして扱う。
