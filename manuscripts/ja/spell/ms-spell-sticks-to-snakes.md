---
schema_version: ms-0.5
id: ms-spell-sticks-to-snakes
type: spell
title: スティックス・トゥ・スネイクス
language: ja
status: generated
source_content:
  - path: content/ja/spell/sticks-to-snakes.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの[互換]の蛇の能力値にある「B/XのAC 6」は本文に載せず、[RoT]の上昇型AC 13だけを示した。アニメイト・デッド、ファンタズマル・フォース、シールドと同じ扱い。Contentの本文も上昇型ACだけを示している。"
  - "蛇のAC、セーブの修正値、毒の判定を蛇ごとに行うこと、毒の効果はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "RSBの毒の効果の行にあった「モンスターの毒の共通ルール（RL-MON-006）に従う」はRL-IDを除き、「モンスターの毒の共通ルールによる」とした。ルールの内容は取り込んでいない。コンジャー・エレメンタルの「能力値はモンスターの項目による」と同じ形。"
  - "呪文名スティックス・トゥ・スネイクス（T0641）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-11-28のオーナーの決定により、[RoT]の節「現れたモンスターの扱い」を最後に加え、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを示した（docs/decisions/2026-11-28-enchanted-monsters.md）。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-28T10:47Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">スティックス・トゥ・スネイクス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ターン |
| 効果範囲 | 2d8本の棒 |
| セーブ | なし |

<span class="spell-name">スティックス・トゥ・スネイクス</span>は、棒を蛇に変える呪文である。

術者から120フィート（36.6m）以内にある棒のうち、2d8本が蛇になる。蛇はクレリックの命令に従い、6ターンたつか殺されると棒に戻る。

蛇の能力値は、HD 1、移動90フィート（27.4m）（戦闘中は1ラウンドに30フィート（9.1m））、攻撃回数1、ダメージ1d4である。セーブはモンスター用のF1として行う。モラールは7、アラインメントは中立である。

蛇は50%の確率で毒を持つ。

## [RoT] 蛇の補足

蛇の上昇型ACは13である。

蛇のセーブの修正値は、<span class="saving-throw">【死の光線・毒】</span>+3、<span class="saving-throw">【麻痺・石化】</span>+1、<span class="saving-throw">【ドラゴン・ブレス】</span>±0、<span class="saving-throw">【ワンド】</span>+2、<span class="saving-throw">【呪文・ロッド・スタッフ】</span>-1である。

毒を持つかどうかは、蛇1匹ごとに判定する。毒の効果は、モンスターの毒の共通ルールによる。

## [RoT] 現れたモンスターの扱い

この呪文によって蛇に変わった棒は、アニマルかつエンチャンテッド・モンスターとして扱う。
