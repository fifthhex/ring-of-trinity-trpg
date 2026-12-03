---
schema_version: ms-0.5
id: ms-spell-continual-light
type: spell
title: コンティニュアル・ライト
language: ja
status: generated
source_content:
  - path: content/ja/spell/continual-light.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - RSBのクレリック版とマジック・ユーザー版の2表を、クラスごとの列を持つ1つの表にまとめた。値は変えていない。
  - 物体を光の中心にする扱い（マジック・ユーザー版も物体にかけられること、光の範囲が物体とともに動くこと）はRSBで[RoT]のため、[RoT]の節に分けた。
  - Contentのeditorial_decisions：クレリック版とマジック・ユーザー版は光の強さが異なるため、RSBを分ける。マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 逆呪文コンティニュアル・ダークネスとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - 呪文名コンティニュアル・ライト（T0630）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000292（2026-11-26、オーナーが案1を採用）により、[互換]の本文で選べる対象を地点とし、クレリックの呪文は物体にもかけられること（ContentのRSBで[互換]）を残した。マジック・ユーザーの呪文を物体にかける場合と、物体とともに光が動くことは[RoT]の節にある。同日のオーナーのレビューにより、物体への使用はどちらも「射程内の物体」とし、地点と同じ射程がかかることを示した。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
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

## [互換] <span class="spell-name">コンティニュアル・ライト</span>

| 項目 | クレリック | マジック・ユーザー |
| --- | --- | --- |
| クラス・レベル | クレリック3レベル | マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） | 120'（36.6m） |
| 持続時間 | 解除されるまで | 永続（解除されるまで） |
| 効果範囲 | 直径60'（18.3m）の球 | 直径60'（18.3m）の球 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ | 目に向けた場合だけ。<span class="spell-name">ライト</span>と同じ<span class="saving-throw">【呪文】</span>セーブ |
| 明るさ | 昼光と同じ | 昼光には及ばない |

<span class="spell-name">コンティニュアル・ライト</span>は、消えない光を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点を選ぶ。そこを中心に、直径60フィート（18.3m）の球の範囲が明るくなる。光は、呪文が解除されるまで消えない。クレリックの呪文は、射程内の物体にもかけられる。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると、呪文が解除されるまで盲目になる。

光の強さはクラスによって違う。クレリックの光は昼光と同じ強さなので、この光の中で戦う場合、明るい光で戦うと不利になる生物は、その不利をそのまま受ける。マジック・ユーザーの光は昼光に届かない。

この呪文の逆呪文は<span class="spell-name">コンティニュアル・ダークネス</span>である。

## [RoT] 物体にかける場合

マジック・ユーザーの呪文も、クレリックの呪文と同じく射程内の物体にかけられる。どちらのクラスでも、物体にかけると、その物体が光の中心となり、物体が動けば光の範囲も移動する。
