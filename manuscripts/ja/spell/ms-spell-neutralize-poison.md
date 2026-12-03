---
schema_version: ms-0.5
id: ms-spell-neutralize-poison
type: spell
title: ニュートラライズ・ポイズン
language: ja
status: generated
source_content:
  - path: content/ja/spell/neutralize-poison.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "10ラウンドの期限を蘇生にだけ適用する扱いはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "呪文名ニュートラライズ・ポイズン（T0638）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:09Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ニュートラライズ・ポイズン</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 0'（接触） |
| 持続時間 | 永続 |
| 効果範囲 | 生物1体、または毒・毒の付いた品1つ |
| セーブ | なし |

<span class="spell-name">ニュートラライズ・ポイズン</span>は、毒を消す呪文である。

術者は、毒を受けた生物か、毒そのもの、または毒の付いた品に触れて呪文をかける。生物にかけた場合は、毒の効果が消える。毒死した者でも、毒を受けてから10ラウンド以内なら生き返る。毒や品にかけた場合は、それが無害になる。

効果があるのは、呪文をかけた時点にある毒だけである。あとから受けた毒は防げない。

## [RoT] 生きている対象と蘇生の期限

毒を受けてから10ラウンド以内という期限は、毒死した者を生き返らせる場合にだけ当てはめる。生きている対象に毒が残っていれば、10ラウンドを過ぎても毒を消せる。この呪文で、すでに失ったHPは回復しない。
