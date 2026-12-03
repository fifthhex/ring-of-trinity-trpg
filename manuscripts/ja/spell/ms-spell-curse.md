---
schema_version: ms-0.5
id: ms-spell-curse
type: spell
title: カース
language: ja
status: generated
source_content:
  - path: content/ja/spell/curse.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "セーブの種別（【呪文】）はRSBで[RoT]のため、[RoT]の節に分けた。表のセーブの行から「下記[RoT]」の注記を除いた。"
  - "通常呪文リムーヴ・カースとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名カース（T0717）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000416の修正として（オーナーのUser commentによる）、呪いの強さの目安の例を一つにした。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">カース</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 触れた1体 |
| セーブ | あり。成功すると効果なし |

<span class="spell-name">カース</span>は、相手に呪いをかける呪文である。

術者は相手に触れて呪文をかける。相手はセーブを行い、成功すれば呪いを受けない。

呪いの内容は術者が決める。強さの目安は、命中ロールに-4を与える程度である。GMは、強すぎると判断した呪いを術者自身に返してもよい。

同じ相手に何度でも呪いをかけられる。ただし、それぞれ違う形で不利を与えるものでなければならない。

この呪文は<span class="spell-name">リムーヴ・カース</span>の逆呪文である。

## [RoT] セーブの種別

この呪文に対するセーブは、<span class="saving-throw">【呪文】</span>セーブである。
