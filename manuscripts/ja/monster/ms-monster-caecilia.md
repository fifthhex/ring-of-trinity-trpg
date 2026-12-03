---
schema_version: ms-0.5
id: ms-monster-caecilia
type: monster
title: カエキリア
language: ja
status: generated
source_content:
  - path: content/ja/monster/caecilia.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名カエキリア（T0842）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] カエキリア

| 項目 | 内容 |
| --- | --- |
| HD | 6* |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 噛みつき1 |
| ダメージ | 1〜8 |
| 出現数 | 1〜3（巣穴・野外1〜3） |
| モラール | 9 |
| 財宝タイプ | B |
| アラインメント | ニュートラル |
| 経験点 | 500 |
| 体長 | 約30'（9.1m） |

カエキリアは、灰色をした巨大な虫である。体は細長く、足がない。大きな口に鋭い歯が並び、これで噛みついて攻撃する。

カエキリアの修正前の命中ロールが19か20なら、噛みついた相手を丸呑みにする。呑み込まれると、次のラウンドから毎ラウンド1〜8点のダメージを受け、これは自分とカエキリアのどちらかが死ぬまで続く。

丸呑みにされた者は、中からダガーで攻撃することしかできず、その命中ロールに-4の修正を受ける。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 13 |
| セーブの基準 | ファイター3レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |
| 大きさ | ラージ |
| タイプ | ローライフ |

## [RoT] 兆候

足跡のない、太く長いものが這った溝のような跡が、地面に続いている。争った跡があっても、獲物の骨ひとつ残っていない。
