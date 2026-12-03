---
schema_version: ms-0.5
id: ms-spell-disintegrate
type: spell
title: ディスインテグレイト
language: ja
status: generated
source_content:
  - path: content/ja/spell/disintegrate.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "魔法的でない生物の範囲と、物体の区画の決め方はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ディスインテグレイト（T0702）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000416の修正として（オーナーのUser commentによる）、単体の物体と区画を選ぶ構造物の例（船・壁）を言い換えた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">ディスインテグレイト</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 60'（18.3m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 魔法的でない生物1体、または魔法的でない物体1つ |
| セーブ | 生物だけ。<span class="saving-throw">【死の光線】</span>セーブ。成功すると効果なし |

<span class="spell-name">ディスインテグレイト</span>は、生物や物を跡形もなく消し去る呪文である。

術者から60フィート（18.3m）以内の、魔法的でない生物1体、または魔法的でない物体1つが対象になる。

生物は<span class="saving-throw">【死の光線】</span>セーブを行い、成功すれば消えない。

## [RoT] 魔法的でない生物

魔法的でない生物とは、魔法で招来・創造された生物以外の生物である。

## [RoT] 物体の区画

1つの物体であれば、大きな物でも丸ごと選べる。壁などの続いている構造物では、消す区画を指定する。たとえば長さ10フィート（3.0m）分を選べる。区画の境界は状況に応じてGMが判断する。
