---
schema_version: ms-0.5
id: ms-spell-wizard-lock
type: spell
title: ウィザード・ロック
language: ja
status: generated
source_content:
  - path: content/ja/spell/wizard-lock.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "開けた後に再び閉ざされることと、ホールド・ポータルの力で押し開ける例外を適用しないことはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "ホールド・ポータル、ノックとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ウィザード・ロック（T0665）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:11Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ウィザード・ロック</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 永続 |
| 効果範囲 | 錠のある物1つ |
| セーブ | なし |

<span class="spell-name">ウィザード・ロック</span>は、錠のある物をいつまでも閉ざしておく呪文である。

術者から10フィート（3.0m）以内の、錠のある物1つが対象になる。扉に限らず、箱などでもよい。<span class="spell-name">ホールド・ポータル</span>と同じように閉ざされるが、効果は消えない。

術者本人は、この呪文をそのままにして開けられる。<span class="spell-name">ノック</span>でも、この呪文を壊さずに開けられる。

術者より3レベル以上高い魔法の使い手は、呪文を使わずに通り抜けられる。

## [RoT] 開け方と開けた後

術者や<span class="spell-name">ノック</span>が開けた後も、閉じれば再び閉ざされた状態に戻る。

<span class="spell-name">ホールド・ポータル</span>には、強い生物が力で押し開けられるという例外があるが、この呪文にはその例外を当てはめない。
