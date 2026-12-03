---
schema_version: ms-0.5
id: ms-spell-invisible-stalker
type: spell
title: インヴィジブル・ストーカー
language: ja
status: generated
source_content:
  - path: content/ja/spell/invisible-stalker.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの効果の行と本文にあった、モンスターのインヴィジブル・ストーカー（content/ja/monster/invisible-stalker.md）の命令の解釈の段落へのリンクを除いた。リンク先の内容は取り込まず、「命令の受け取り方は、モンスターのインヴィジブル・ストーカーの項目による」とした。コンジャー・エレメンタルの「能力値はモンスターの項目による」と同じく、モンスター名による記述として扱ったが、別の章を見させる文でもあるため、オーナーの確認事項とする。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名インヴィジブル・ストーカー（T0704）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-11-28のオーナーの決定により、[RoT]の節「現れたモンスターの扱い」を最後に加え、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを示した（docs/decisions/2026-11-28-enchanted-monsters.md）。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-28T10:47Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">インヴィジブル・ストーカー</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 0' |
| 持続時間 | 任務を果たすまで |
| 効果範囲 | インヴィジブル・ストーカー1体 |
| セーブ | なし |

<span class="spell-name">インヴィジブル・ストーカー</span>は、姿の見えない追跡者を呼び出す呪文である。呼び出されるのはインヴィジブル・ストーカー1体で、能力値はモンスターの項目による。

追跡者は、呼び出したマジック・ユーザーから与えられた任務に取りかかり、どれほど時間がかかっても、どれほど遠くへ行くことになっても、やり遂げるまでやめない。命令の受け取り方は、モンスターのインヴィジブル・ストーカーの項目による。

呼び出した追跡者を帰らせるには、戦って倒すか、クレリックの<span class="spell-name">ディスペル・イーヴル</span>を使うしかない。

## [RoT] 現れたモンスターの扱い

この呪文によって呼び出されたインヴィジブル・ストーカーは、コンジュレーションかつエンチャンテッド・モンスターとして扱う。
