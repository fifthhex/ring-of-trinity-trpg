---
schema_version: ms-0.5
id: ms-spell-dispel-magic
type: spell
title: ディスペル・マジック
language: ja
status: generated
source_content:
  - path: content/ja/spell/dispel-magic.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "タランテラの踊りの解除はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ディスペル・マジック（T0667）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T12:43Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ディスペル・マジック</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続 |
| 効果範囲 | 20'×20'×20'（6.1m×6.1m×6.1m）の立方体 |
| セーブ | なし |

<span class="spell-name">ディスペル・マジック</span>は、呪文の効果を打ち消す呪文である。

術者は、120フィート（36.6m）以内に20×20×20フィート（6.1m×6.1m×6.1m）の立方体の範囲を選ぶ。範囲内では、マジック・ユーザー（エルフを含む）やクレリックがかけた呪文の効果を取り除ける。魔法の品の力は消えない。

通常の呪文の解除では、この呪文の術者と元の術者のレベルを比べる。術者と同じかそれより低いレベルの者がかけた効果は、必ず消える。術者より高いレベルの者がかけた効果は、レベル差1につき5%の確率で消えずに残る。たとえば6レベルの術者が9レベルの者の効果を消そうとすると、15%の確率で残る。

## [RoT] タランテラの踊りの解除

効果範囲内にいる者のタランテラの踊りは、レベルを比べずに止まる。噛みつきで失ったHPは回復しない。
