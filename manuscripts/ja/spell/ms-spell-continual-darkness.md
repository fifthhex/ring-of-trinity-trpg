---
schema_version: ms-0.5
id: ms-spell-continual-darkness
type: spell
title: コンティニュアル・ダークネス
language: ja
status: generated
source_content:
  - path: content/ja/spell/continual-darkness.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - 物体を暗闇の中心にする扱いはRSBで[RoT]のため、[RoT]の節に分けた。
  - 通常呪文コンティニュアル・ライトとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名コンティニュアル・ダークネス（T0715）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000292（2026-11-26、オーナーが案1を採用）により、[互換]の本文で選べる対象を地点だけにした。物体にかける場合は[RoT]の節にある（ContentのRSBで[RoT]）。同日のオーナーのレビューにより、[RoT]の節の物体への使用を「射程内の物体」とし、地点と同じ射程がかかることを示した。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T03:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">コンティニュアル・ダークネス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル、マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 解除されるまで |
| 効果範囲 | 直径60'（18.3m）の球 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">コンティニュアル・ダークネス</span>は、消えない暗闇を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点を選ぶ。そこを中心に、直径60フィート（18.3m）の球の範囲が暗闇になる。暗闇は、呪文が解除されるまで消えない。

この暗闇の中では、どんな光源も光を放たない。<span class="spell-name">ライト</span>の呪文でも同じである。インフラヴィジョンでも見通せない。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると、呪文が解除されるまで盲目になる。

<span class="spell-name">コンティニュアル・ダークネス</span>と<span class="spell-name">コンティニュアル・ライト</span>は互いを打ち消す。一方を他方にかけると、かけられたほうが消える。

この呪文は<span class="spell-name">コンティニュアル・ライト</span>の逆呪文である。

## [RoT] 物体にかける場合

クレリックもマジック・ユーザーも、この呪文を射程内の物体にかけられる。物体にかけると、その物体が暗闇の中心となり、物体が動けば暗闇の範囲も移動する。
