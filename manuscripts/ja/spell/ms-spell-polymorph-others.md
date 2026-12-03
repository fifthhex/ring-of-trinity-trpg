---
schema_version: ms-0.5
id: ms-spell-polymorph-others
type: spell
title: ポリモーフ・アザーズ
language: ja
status: generated
source_content:
  - path: content/ja/spell/polymorph-others.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "セーブの種別（【石化】）と変身後の値（AC、移動、通常攻撃、セーブ）はRSBで[RoT]のため、[RoT]の節に分けた。表のセーブの行から「種別は下記[RoT]」の注記を除いた。"
  - "ポリモーフ・セルフとの違いの文は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ポリモーフ・アザーズ（T0682）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] <span class="spell-name">ポリモーフ・アザーズ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 解除されるか、対象が死ぬまで |
| 効果範囲 | 生きている生物1体 |
| セーブ | 望まない対象だけ。成功すると効果なし |

<span class="spell-name">ポリモーフ・アザーズ</span>は、他の生物を別の生物に作り変える呪文である。

術者から60フィート（18.3m）以内の、生きている生物1体が対象になる。望まない対象はセーブを行い、成功すれば変わらない。

変える先の生物のHDは、もとのHDの2倍までである。それを超える生物を選ぶと、呪文は失敗する。特定の個人そっくりに変えることもできない。

対象は、新しい生物そのものになる。その生物の特殊能力をすべて持ち、考え方やふるまいもその生物のものになる。HPは変わらない。<span class="spell-name">ポリモーフ・セルフ</span>と違い、姿だけを借りるのではない点に注意する。

効果は、解除されるか、対象が死ぬまで続く。

## [RoT] セーブの種別と変身後の値

望まない対象が行うセーブは<span class="saving-throw">【石化】</span>セーブである。

変身した対象のAC、移動、通常攻撃の命中とダメージ、セーブは、変身先の生物の値を使う。HPは変わらない。
