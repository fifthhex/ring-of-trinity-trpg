---
schema_version: ms-0.5
id: ms-spell-snake-charm
type: spell
title: スネイク・チャーム
language: ja
status: generated
source_content:
  - path: content/ja/spell/snake-charm.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "呪文名スネイク・チャーム（T0628）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000421の修正として（オーナーのUser commentによる）、蛇の動きの描写を除いた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:31Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">スネイク・チャーム</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 攻撃してきている蛇には1d4+1ラウンド、それ以外は1d4+1ターン |
| 効果範囲 | HDの合計がクレリックのレベル以下の蛇 |
| セーブ | なし |

<span class="spell-name">スネイク・チャーム</span>は、蛇をおとなしくさせる呪文である。

術者から60フィート（18.3m）以内の蛇が対象になる。対象にできる蛇のHDの合計は、クレリックのレベルまでである。たとえば4レベルのクレリックなら、HDの合計が4以下になるように蛇を選ぶ。

対象の蛇は、攻撃しなくなる。

持続時間は、攻撃してきている蛇なら1d4+1ラウンド、それ以外なら1d4+1ターンである。効果が切れると、蛇は元の状態に戻る。
