---
schema_version: ms-0.5
id: ms-spell-web
type: spell
title: ウェブ
language: ja
status: generated
source_content:
  - path: content/ja/spell/web.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "燃える糸からダメージを受ける時点と回数はRSBで[RoT]のため、[RoT]の節に分けた。Content本文の「焼き切れる前に抜け出しても受けたダメージは残る」も同じ節に置いた。"
  - "ガントレッツ・オヴ・オーガ・パワーは、魔法の品の名前として本文に残した（仕様§10で魔法の品の名前は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ウェブ（T0664）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:11Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ウェブ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 48ターン |
| 効果範囲 | 10'×10'×10'（3.0m×3.0m×3.0m） |
| セーブ | なし |

<span class="spell-name">ウェブ</span>は、粘りつく糸で通り道をふさぐ呪文である。

術者から10フィート（3.0m）以内に、10×10×10フィート（3.0m×3.0m×3.0m）の範囲を埋める糸のかたまりができ、48ターン残る。糸は火を使わなければなかなか切れない。

糸に捕まった者が抜け出すのにかかる時間は、力しだいである。ふつうの力の人間なら2d4ターンかかる。ジャイアントのように力の強い生物は2ラウンド、ガントレッツ・オヴ・オーガ・パワーを着けた者は4ラウンドで抜け出せる。

火を使えば2ラウンドで糸を焼き切れる。糸の中にいる生物は、1d6点のダメージを受ける。

## [RoT] 燃える糸から受けるダメージ

火をつけたときに糸の中にいる生物は、その時点で1d6点のダメージを受ける。火をつけた後に入った生物は、燃えている糸に最初に入ったときに同じダメージを受ける。1回の点火でダメージを受けるのは、生物1体につき1回だけである。糸が焼き切れる前に抜け出しても、受けたダメージは残る。
