---
schema_version: ms-0.5
id: ms-monster-pegasus
type: monster
title: ペガサス
language: ja
status: generated
source_content:
  - path: content/ja/monster/pegasus.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のPegasus（p.313）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ペガサス（T0908）、ホース（T0887）、ヒポグリフ（T0886）は用語集でdraftであり、表記の承認を確認していない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "2026-12-02、ISS-000370の修正として、基本ルールの文を、旧版とRSBから取り出した事実をもとに、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:59Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ペガサス

| 項目 | 内容 |
| --- | --- |
| HD | 2+2 |
| 移動 | 1ターン240'（73.2m）、1ラウンド80'（24.4m）／飛行：1ターン480'（146.3m）、1ラウンド160'（48.8m） |
| 攻撃 | 蹄2 |
| ダメージ | 1〜6/1〜6 |
| 出現数 | —（巣穴・野外1〜12） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ローフル |
| 経験点 | 25 |

ペガサスは、翼を持つ馬である。ある程度の知性がある。

野生で、臆病である。ヒポグリフの天敵である。

そのままでは手なずけられない。幼いうちに捕まえて訓練した場合だけ仕えるようになり、仕える相手はローフルのキャラクターに限られる。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 13 |
| セーブの基準 | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |
| 大きさ | ラージ |
| タイプ | モンスター |

## [RoT] 兆候

馬の蹄の跡が、ある所でふっと途切れ、その先へは続いていない。そばには、馬ほどの体に見合う大きな羽根が落ちている。

<!-- ms-part: gm-guidance -->

## [RoT] GM裁定の指針

### [RoT] ダンジョンでの出現

通常、ペガサスはダンジョンでは出現しない。
