---
schema_version: ms-0.5
id: ms-monster-titanothere
type: monster
title: タイタノテア
language: ja
status: generated
source_content:
  - path: content/ja/monster/titanothere.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "Contentのeditorial_decisions：出現数のダンジョン「0」は、ダンジョンでは出現しないことを示すB/Xの値である。 「失われた世界」にだけいるという記述は、遭遇の場所を限る設定のため入れない。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名タイタノテア（T0933）、ライノセラス（T0912）は用語集でdraftであり、表記の承認を確認していない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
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
    audited_at: "2026-12-02T08:52Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] タイタノテア

| 項目 | 内容 |
| --- | --- |
| HD | 12 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 頭突きまたは踏みつけ |
| ダメージ | 2〜12/3〜24 |
| 出現数 | 0（巣穴・野外1〜6） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 1,100 |
| 肩の高さ | 12'（3.7m） |

タイタノテアは、先史時代の大型の哺乳類で、サイに似ており、先端の丸い角を持つ。小さな群れで暮らし、草や木の葉を食べる。手出しをしなければ、ふつうはおとなしい。戦うときは、頭突きか踏みつけで攻撃する。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 14 |
| セーブの基準 | ファイター6レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |
| 大きさ | ヒュージ |
| タイプ | アニマル |

## [RoT] 兆候

木々の高いところまで葉が食いちぎられ、大きく重い獣の足跡が、小さな群れになって続いている。

<!-- ms-part: gm-guidance -->

## [RoT] GM裁定の指針

### [RoT] 頭突きと踏みつけのダメージ

ダメージ欄の値は攻撃と同じ順に対応させ、頭突きは2〜12点、踏みつけは3〜24点とする。
