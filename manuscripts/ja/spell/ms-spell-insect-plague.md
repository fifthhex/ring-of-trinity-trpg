---
schema_version: ms-0.5
id: ms-spell-insect-plague
type: spell
title: インセクト・プレイグ
language: ja
status: generated
source_content:
  - path: content/ja/spell/insect-plague.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "追い払われた生物の退避と再進入の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "呪文名インセクト・プレイグ（T0645）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-11-28のオーナーの決定により、[RoT]の節「現れたモンスターの扱い」を最後に加え、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを示した（docs/decisions/2026-11-28-enchanted-monsters.md）。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:59Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">インセクト・プレイグ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 480'（146.3m） |
| 持続時間 | 1日 |
| 効果範囲 | 直径60'（18.3m）の群れ |
| セーブ | なし |

<span class="spell-name">インセクト・プレイグ</span>は、虫の大群を呼び寄せる呪文である。地上でしか使えない。

術者から480フィート（146.3m）以内に、直径60フィート（18.3m）の虫の群れが現れる。群れの中は見通せず、HD3未満の生物は群れに追い払われる。

群れが射程内にある間、クレリックは群れを1ラウンドに20フィート（6.1m）ずつ動かせる。

効果は最長1日続く。その間、術者は移動せずに集中を保つ必要がある。集中が途切れた時点で呪文は終わり、虫はばらばらに散っていく。

## [RoT] 追い払われた生物

HD3未満の生物は、通れる経路で群れの範囲の外へ逃げ、範囲の外に出れば退避を終える。群れが去った場所には、通常の行動順で戻れる。群れのそのときの範囲に入れば、また追い払われる。

## [RoT] 現れたモンスターの扱い

この呪文によって作られた虫の群れは、ローライフかつエンチャンテッド・モンスターとして扱う。
