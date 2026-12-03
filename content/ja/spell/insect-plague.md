---
spell_id: "insect-plague"
title: "インセクト・プレイグ"
title_en: "Insect Plague"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/insect-plague.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
  - "docs/decisions/2026-11-28-monster-types.md"
editorial_decisions:
  - "2026-11-28のオーナーの決定により、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを[RoT]で示す（docs/decisions/2026-11-28-enchanted-monsters.md、docs/decisions/2026-11-28-monster-types.md）。エンチャンテッド・モンスターの範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
terminology_notes: "呪文名インセクト・プレイグ（T0645）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] インセクト・プレイグ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 480'（146.3m） |
| 持続時間 | 1日 |
| 効果範囲 | 直径60'（18.3m）の群れ |
| セーブ | なし |
| 効果 | 視界を遮る。HD3未満の生物を追い払う。 |
| 移動 | 1ラウンドに20'（6.1m）。射程内にある間、クレリックが動きを指示できる。 |
| 集中 | 術者は動かず精神を集中し続ける。妨げられると虫は散り、呪文は終わる。 |
| 制限 | 地上でしか使えない。 |

### [RoT] 追い払われた生物

| 項目 | 内容 |
| --- | --- |
| 退避 | HD3未満の生物は、可能な経路で群れの範囲外へ逃げ、範囲外に出れば退避を終える。群れが去った場所には通常の行動順で戻れる。群れの現在の範囲に入れば、また追い払われる。 |

### [RoT] 現れたモンスターの扱い

| 項目 | 内容 |
| --- | --- |
| 虫の群れ | ローライフかつエンチャンテッド・モンスターとして扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">インセクト・プレイグ</span>は、虫の大群を呼び寄せる呪文である。地上でしか使えない。

術者から480フィート（146.3m）以内に、直径60フィート（18.3m）の虫の群れが現れる。群れの中は見通せず、HD3未満の生物は群れに追い払われる。

HD3未満の生物は、可能な経路で群れの範囲外へ逃げ、範囲外に出れば退避を終える。群れが去った場所には通常の行動順で戻れる。群れの現在の範囲に入れば、また追い払われる。

群れが射程内にある間、クレリックは群れを1ラウンドに20フィート（6.1m）ずつ動かせる。

効果は最長1日続く。その間、術者は移動せずに集中を保つ必要がある。集中が途切れた時点で呪文は終わり、虫はばらばらに散っていく。

この呪文によって作られた虫の群れは、ローライフかつエンチャンテッド・モンスターとして扱う。
