---
schema_version: ms-0.5
id: ms-spell-death-spell
type: spell
title: デス・スペル
language: ja
status: generated
source_content:
  - path: content/ja/spell/death-spell.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの[RoT]の行にあったRL-CLS-007（HD・固定HPの成長表）へのリンクを、本文に参照を書かない規則により削除した。表の名前で対象を限定していた部分は「キャラクターの場合、HD8未満なら」とした。成長表の内容は取り込んでいない。オーナーの確認事項とする。"
  - "殺す順と数え方はRSBで[RoT]のため、[RoT]の節に分けた。4d8まで殺すこと、余った分が失われること、対象外は[互換]に残した。"
  - "スリープとの関係は、呪文名による記述として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名デス・スペル（T0701）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000299（2026-11-26、オーナーが案1を採用）により、[互換]の本文では4d8で上限を決めることだけを示し、対象をHDで数えて選ぶ規則は[RoT]の節に委ねた（2026-11-26のオーナーのレビューにより、[互換]の「レベルの合計」と[RoT]の「HDの合計」の二通りに読める書き方を改めた）。[RoT]の節で、経験レベルとHDの個数が一致するのはHD・固定HPの成長表を使うキャラクターに限る条件を、表の名前で戻した。表の値は写していない。"
  - "2026-11-26のオーナーの決定（日本語記述ガイド§7.1に追記）により、記号として使う全角の＋（ダメージと効果の併記、財宝タイプの組み合わせ、記号そのものを指す文）を半角の+にした。Issueは起票していない。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T09:15:18Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">デス・スペル</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 1ラウンド |
| 効果範囲 | 一辺60'（18.3m）の立方体 |
| セーブ | <span class="saving-throw">【死の光線】</span>セーブ。成功すると効果なし |

<span class="spell-name">デス・スペル</span>は、範囲内の生物に死をもたらす呪文である。

術者は、240フィート（73.2m）以内に一辺60フィート（18.3m）の立方体の範囲を選ぶ。GMが4d8を振り、出た数を上限として、HD8未満の生物を殺す。上限に対して対象をどう数えて選ぶかは、[RoT]の節で定める。使い切れなかった分は失われる。アンデッドとHD8以上の生物には効かない。

対象は<span class="saving-throw">【死の光線】</span>セーブを行い、失敗すると死ぬ。

## [RoT] 殺す順と数え方

4d8の上限は、すべての対象候補をHDで数えた合計で判定する。範囲内の生物から、アンデッドとHD8以上の生物を先に除く。残った生物をHDの低い順に数え、合計が上限を超えない範囲で、セーブの前に対象を確定する。HDの端数の+は無視し、HD1未満の生物はHD1として数える（<span class="spell-name">スリープ</span>と同じ）。HD・固定HPの成長表を使うHD8未満のキャラクターでは、経験レベルとHDの個数が一致する。

セーブに成功してもその対象のHD分は上限に戻らず、次の候補は追加しない。
