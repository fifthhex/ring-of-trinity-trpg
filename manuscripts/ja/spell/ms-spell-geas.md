---
schema_version: ms-0.5
id: ms-spell-geas
type: spell
title: ギアス
language: ja
status: generated
source_content:
  - path: content/ja/spell/geas.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "命令の確認の順序と跳ね返り時のセーブ、命令の終わりと罰の加算はRSBで[RoT]のため、[RoT]の節に分けた。表のセーブの行から「判定順は下記[RoT]を参照」の注記を除いた。"
  - "通常呪文リムーヴ・ギアスとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ギアス（T0703）は2026-10-26の決定記録（用語集40 IDの日本語表記の限定承認）で承認済み。"
  - "ISS-000300（2026-11-26、オーナーが案1を採用）により、[互換]の本文で、命令の条件の確認をセーブの前に置き、条件を満たす命令にだけセーブを行う順にした。表のセーブの欄と本文から、判定の順を定める[RoT]の節を示した。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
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

## [互換] <span class="spell-name">ギアス</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 特殊 |
| 効果範囲 | 生物1体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし（判定の順は[RoT]の節で定める） |

<span class="spell-name">ギアス</span>は、相手の行いを縛る呪文である。

術者から30フィート（9.1m）以内の生物1体が対象になる。術者は、ある行いをするよう命じるか、ある行いを禁じる。

命令は、実行できて、直接死につながらないものでなければならない。この条件を満たさない命令をすると、呪文は術者自身にかかる。条件を満たす命令なら、対象は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば縛られない。判定の順は[RoT]の節で定める。

命令に背いた者は、従うか死ぬまで、重なっていく罰を受ける。罰の中身はGMが決める。

この呪文の逆呪文は<span class="spell-name">リムーヴ・ギアス</span>である。

## [RoT] 命令の確認と跳ね返り

命令が実行できて直接死につながらないかは、セーブの前に確認する。条件を満たさない命令なら、呪文は術者自身に跳ね返る。この場合、元の対象も術者もセーブを行わない。

## [RoT] 命令の終わりと罰

一度で果たせる命令の場合は、果たした時点で呪文が終わる。期限のない禁止や、繰り返し行う命令は、呪文が解除されるまで続く。

違反していた者が命令に従うようになれば、罰の加算は止まる。命令が続いている間に再び背けば、その行為も違反として扱う。
