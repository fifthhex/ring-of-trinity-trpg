---
schema_version: ms-0.5
id: ms-spell-remove-fear
type: spell
title: リムーヴ・フィアー
language: ja
status: generated
source_content:
  - path: content/ja/spell/remove-fear.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "ContentのRSBにセーブの行がないため、RSBの魔法の恐怖の行から表のセーブの行を作った。値は変えていない。"
  - "魔法によらない恐怖と、逃げていない対象の魔法の恐怖を接触だけで取り除く扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "逆呪文コーズ・フィアーとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "呪文名リムーヴ・フィアー（T0620）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000310（2026-11-26、オーナーが案1を採用）により、[互換]の本文で、恐怖が無条件に消えるとは書かず、魔法による恐怖で逃げている生物はセーブに成功した場合だけ消えることを示した。触れるだけで消える恐怖は[RoT]の節にある。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000422の修正として（オーナーのUser commentによる）、ボーナスの計算例を除いた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T13:53Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">リムーヴ・フィアー</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック1レベル |
| 射程 | 0'（接触） |
| 持続時間 | 2ターン |
| 効果範囲 | 触れた生物1体 |
| セーブ | 魔法の恐怖で逃げている対象だけ。<span class="saving-throw">【呪文】</span>セーブにクレリックのレベルのボーナス |

<span class="spell-name">リムーヴ・フィアー</span>は、恐怖を取り除く呪文である。

術者が生物1体に触れて呪文をかけると、その生物は落ち着きを取り戻す。魔法による恐怖で逃げている生物の恐怖は、次のセーブに成功した場合にだけ消える。

魔法による恐怖で逃げている生物は、<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば恐怖が消える。このセーブには、クレリックのレベルと同じ値のボーナスが付く。

この呪文の逆呪文は<span class="spell-name">コーズ・フィアー</span>である。

## [RoT] 触れるだけで消える恐怖

魔法によらない恐怖は、触れるだけで消える。セーブは要らない。

魔法による恐怖も、対象が逃げていなければ、触れるだけで消える。セーブは要らない。
