---
schema_version: ms-0.5
id: ms-monster-hippogriff
type: monster
title: ヒポグリフ
language: ja
status: generated
source_content:
  - path: content/ja/monster/hippogriff.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "Contentのeditorial_decisions：出現数のダンジョン「0」は、ダンジョンでは出現しないことを示すB/Xの値である。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のHippogriff（p.298）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ヒポグリフ（T0886）、ホース（T0887）、ペガサス（T0908）は用語集でdraftであり、表記の承認を確認していない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T08:47Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ヒポグリフ

| 項目 | 内容 |
| --- | --- |
| HD | 3+1 |
| 移動 | 1ターン180'（54.9m）、1ラウンド60'（18.3m）／飛行：1ターン360'（109.7m）、1ラウンド120'（36.6m） |
| 攻撃 | かぎ爪2・噛みつき1 |
| ダメージ | 1〜6/1〜6/1〜10 |
| 出現数 | 0（巣穴・野外2〜16） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 50 |

ヒポグリフは、頭と前半身が巨大なワシ、後ろ半身が馬の生物である。ペガサスとは敵どうしで、出会えばふつうは襲いかかる。慣らせば、乗ることができる。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 14 |
| セーブの基準 | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |
| 大きさ | ラージ |
| タイプ | モンスター |

## [RoT] 兆候

ワシのかぎ爪と馬の蹄が混じった足跡が、群れで続いている。頭上から、大きな翼の羽ばたきが聞こえることもある。
