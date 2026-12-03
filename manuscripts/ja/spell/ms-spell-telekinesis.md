---
schema_version: ms-0.5
id: ms-spell-telekinesis
type: spell
title: テレキネシス
language: ja
status: generated
source_content:
  - path: content/ja/spell/telekinesis.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "複数の物や生物を総重量で同時に動かす扱いと、望まない生物ごとのセーブはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名テレキネシス（T0695）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000422の修正として（オーナーのUser commentによる）、重さの上限の計算例を除き、移動と集中・持続時間の文を組み直した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000430の修正として（オーナーのUser commentによる）、精神集中が必要なのは物を動かしている間だけであることを、ISS-000422の修正前と同じ範囲に戻した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">テレキネシス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ラウンド |
| 効果範囲 | 術者レベル1につき200コインまでの重さ |
| セーブ | 望まない生物だけ。<span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし |

<span class="spell-name">テレキネシス</span>は、念じる力で物を動かす呪文である。

術者は、120フィート（36.6m）以内の物を浮かせて動かせる。動かせる重さは、術者レベル1につき200コインまでである。

術者は、物を1ラウンドに20フィート（6.1m）まで、好きな方向へ動かせる。生き物を動かす場合、その生き物が望まなければ<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば動かない。

効果は6ラウンド続く。術者は、物を動かし続けるあいだ集中を保つ必要がある。集中が途切れると、浮かせていた物は落ちる。

## [RoT] 同時に動かす対象

浮かせる物や生き物の総重量が、術者レベル1につき200コインまでなら、複数を同時に動かせる。生き物の重さには携行品も含める。

望まない生き物が複数いれば、それぞれがセーブを行う。
