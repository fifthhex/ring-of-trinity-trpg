---
schema_version: ms-0.5
id: ms-monster-lizard-man
type: monster
title: リザード・マン
language: ja
status: generated
source_content:
  - path: content/ja/monster/lizard-man.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名リザード・マン（T0787）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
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
    audited_at: "2026-12-02T08:48Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] リザード・マン

| 項目 | 内容 |
| --- | --- |
| HD | 2+1 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m）／水中：1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 武器1 |
| ダメージ | 2〜7または武器+1 |
| 出現数 | 2〜8（巣穴・野外6〜36） |
| モラール | 12 |
| 財宝タイプ | D |
| アラインメント | ニュートラル |
| 経験点 | 25 |

リザード・マンは、水に住む人型の生物で、トカゲの頭と尾を持つ。ある程度の知性があり、部族を作って暮らす。

スピアや大きなクラブ（メイスとして扱う）などの武器を使う。武器で攻撃するときは、武器のダメージに、怪力による+1を1回だけ加える。武器を使わないときは、ダメージ欄の2〜7点を使う。

人間やデミヒューマンを捕まえて、部族の巣穴に連れ帰ろうとする。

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
| 大きさ | ミディアム |
| タイプ | ヒューマノイド |

## [RoT] 兆候

水辺のぬかるみに、尾を引きずった跡を伴う人のような足跡が、群れをなして水の中へ続いている。
