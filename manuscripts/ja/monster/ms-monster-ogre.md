---
schema_version: ms-0.5
id: ms-monster-ogre
type: monster
title: オーガ
language: ja
status: generated
source_content:
  - path: content/ja/monster/ogre.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：持ち歩く金貨は、B/Xが範囲とダイスを併記しているため、両方を示す。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名オーガ（T0801）、ネアンデルタール（T0798）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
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
    audited_at: "2026-12-03T10:01Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] オーガ

| 項目 | 内容 |
| --- | --- |
| HD | 4+1 |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | クラブ1 |
| ダメージ | 1〜10 |
| 出現数 | 1〜6（巣穴・野外2〜12） |
| モラール | 10 |
| 財宝タイプ | C+1,000gp |
| アラインメント | カオティック |
| 経験点 | 125 |
| 身長 | ふつう8〜10'（2.4〜3.0m） |

オーガは、巨大で恐ろしい人型の生物である。洞窟に住むことが多く、獣の皮を身にまとっている。

ネアンデルタールを憎んでおり、見れば攻撃する。

巣穴以外の場所で出会ったオーガは、100〜600gp（1d6×100）を詰めた大袋を持ち歩いている。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 14 |
| セーブの基準 | ファイター4レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |
| 大きさ | ラージ |
| タイプ | ヒューマノイド |

## [RoT] 兆候

人の背丈を大きく超える者の足跡が洞窟へ続き、入口のあたりには剥いだ獣の皮が散らばっている。中からは、低く太い声が響いてくる。
