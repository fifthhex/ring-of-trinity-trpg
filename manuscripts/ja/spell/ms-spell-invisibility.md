---
schema_version: ms-0.5
id: ms-spell-invisibility
type: spell
title: インヴィジビリティ
language: ja
status: generated
source_content:
  - path: content/ja/spell/invisibility.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "物体を直接対象にした場合の終わり方はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名インヴィジビリティ（T0659）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">インヴィジビリティ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 破られるまで |
| 効果範囲 | 術者、または射程内の人・物1つ |
| セーブ | なし |

<span class="spell-name">インヴィジビリティ</span>は、姿を見えなくする呪文である。

術者自身か、術者から240フィート（73.2m）以内の人または物1つが対象になる。人を見えなくすると、その人が身に着けたり持ったりしている物も見えなくなる。ただし、連れている他の生物は見えなくならない。

透明になった人は、攻撃をするか呪文を使った時点で姿が見えるようになる。それまでは見えないままである。人と一緒に見えなくなった所持品は、その人が手放すと見えるようになり、それきり見えたままになる。

光源を見えなくしても、その光は見える。

## [RoT] 物体を直接対象にした場合

物体を直接対象にした場合は、呪文をかけたときにその物を持っていた者が手放すと、物は見えるようになる。かけたときに誰も持っていなかった物は、呪文が解除されるまで見えない。
