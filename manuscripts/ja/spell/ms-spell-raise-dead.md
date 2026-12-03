---
schema_version: ms-0.5
id: ms-spell-raise-dead
type: spell
title: レイズ・デッド
language: ja
status: generated
source_content:
  - path: content/ja/spell/raise-dead.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "7レベルのクレリックの蘇生期限（死後1日）はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "逆呪文フィンガー・オヴ・デスとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "呪文名レイズ・デッド（T0647）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000421の修正として（オーナーのUser commentによる）、生き返った後の制限を、安静の期間を先に置く箇条書きに組み直した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">レイズ・デッド</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続 |
| 効果範囲 | 死体1つ、またはアンデッド1体 |
| セーブ | アンデッドに向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">レイズ・デッド</span>は、死者を生き返らせる呪文である。

術者から120フィート（36.6m）以内の、人間、ドワーフ、ハーフリング、エルフの死体が対象になる。生き返らせられるのは、死んでから一定の日数までである。8レベルのクレリックなら死後4日までで、8を超える1レベルごとに4日ずつ延びる。たとえば9レベルなら8日までである。

生き返った者のHPは1である。2週間続けて安静にするまでは、次の制限を受ける。この期間を魔法で縮めることはできない。

- 移動は通常の半分の速さまでになる。
- 重い荷物を運べない。
- 戦闘できない。
- 呪文や能力を使えない。

アンデッド1体に向けてかけることもできる。そのアンデッドは<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると滅びる。

この呪文の逆呪文は<span class="spell-name">フィンガー・オヴ・デス</span>である。

## [RoT] 7レベルの蘇生期限

7レベルのクレリックは、死後1日までの死者を生き返らせられる。
