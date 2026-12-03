---
schema_version: ms-0.5
id: ms-spell-wizard-eye
type: spell
title: ウィザード・アイ
language: ja
status: generated
source_content:
  - path: content/ja/spell/wizard-eye.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "ディテクト・インヴィジブルによる目の探知の扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ウィザード・アイ（T0686）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000420の修正として（オーナーのUser commentによる）、目の大きさのたとえと、宙を漂う動きの描写を除いた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000429の修正として（オーナーのUser commentによる）、目の大きさを「本物の目と同じ大きさ」として記し直した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T15:05Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ウィザード・アイ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 6ターン |
| 効果範囲 | 見えない目1つ |
| セーブ | なし |

<span class="spell-name">ウィザード・アイ</span>は、離れた場所を見るための見えない目を作る呪文である。

目は本物の目と同じ大きさで、ほかの者には見えない。術者は精神を集中している間、この目を通して物を見られる。目は60フィート（18.3m）のインフラヴィジョンを持つ。

目は、1ターンに120フィート（36.6m）まで空中を移動する。固い物は通り抜けられず、術者から240フィート（73.2m）より先へは行けない。効果は6ターン続く。

## [RoT] 目の探知

目は、<span class="spell-name">ディテクト・インヴィジブル</span>で見える不可視の物体として扱う。その呪文の射程と持続時間の範囲内で、その呪文の術者だけに目が見える。

この探知で、目の不可視は解けない。<span class="spell-name">ウィザード・アイ</span>の効果も続く。
