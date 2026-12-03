---
schema_version: ms-0.5
id: ms-spell-remove-quest
type: spell
title: リムーヴ・クエスト
language: ja
status: generated
source_content:
  - path: content/ja/spell/remove-quest.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "持続時間（瞬時）と、レベルが同じか高ければ成功率100%とする扱いはRSBで[RoT]のため、[RoT]の節に分けた。表の持続時間は「[RoT]の節で定める」とした。"
  - "クエストとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "呪文名リムーヴ・クエスト（T0720）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] <span class="spell-name">リムーヴ・クエスト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | [RoT]の節で定める |
| 効果範囲 | キャラクター1人 |
| セーブ | なし |

<span class="spell-name">リムーヴ・クエスト</span>は、<span class="spell-name">クエスト</span>を解く呪文である。

術者から30フィート（9.1m）以内のキャラクター1人から、望まない<span class="spell-name">クエスト</span>と、任務に関係する呪いを取り除く。これらは、この呪文でしか解けない。

<span class="spell-name">クエスト</span>をかけたクレリックのレベルに届かない場合は、足りないレベル1つにつき成功率が5%下がる。

この呪文は<span class="spell-name">クエスト</span>の逆呪文である。

## [RoT] 持続時間と成功率

この呪文の持続時間は瞬時である。

術者のレベルが、<span class="spell-name">クエスト</span>をかけたクレリックと同じかそれより高ければ、必ず成功する。
