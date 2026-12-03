---
schema_version: ms-0.5
id: ms-spell-cure-disease
type: spell
title: キュア・ディジーズ
language: ja
status: generated
source_content:
  - path: content/ja/spell/cure-disease.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "グリーン・スライムを殺す時点と、付着された生物の扱いはRSBで[RoT]のため、[RoT]の節に分けた。グリーン・スライムを殺せることは[互換]に残した。"
  - "逆呪文コーズ・ディジーズとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "呪文名キュア・ディジーズ（T0631）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000296（2026-11-26、オーナーが案1を採用）により、[RoT]の節の1文目をContentの本文どおり「呪文をかけた時点で死ぬ」とした。取り除かれて変化が止まるのは、生物に付着していて完全に変化する前の場合だけである。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T03:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">キュア・ディジーズ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 永続 |
| 効果範囲 | 生物1体 |
| セーブ | なし |

<span class="spell-name">キュア・ディジーズ</span>は、病気を治す呪文である。

術者から30フィート（9.1m）以内の生物1体の病気が、1ラウンドのうちにすべて治る。ライカンスロープの病や、マミーの腐れ病も治せる。

この呪文はグリーン・スライムを殺せる。

この呪文の逆呪文は<span class="spell-name">コーズ・ディジーズ</span>である。

## [RoT] グリーン・スライム

スライムは、呪文をかけた時点で死ぬ。生物に付着している場合、その生物が完全に変化する前なら、スライムが取り除かれて変化は止まり、その生物はこの除去でダメージを受けない。完全に変化した後は元の姿に戻らず、呪文は変化後のグリーン・スライムを殺すだけである。
