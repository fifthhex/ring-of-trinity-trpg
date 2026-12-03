---
schema_version: ms-0.5
id: ms-monster-skeleton
type: monster
title: スケルトン
language: ja
status: generated
source_content:
  - path: content/ja/monster/skeleton.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のSkeleton（p.325）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名スケルトン（T0815）、アンデッド（T1053）は用語集でdraftであり、表記の承認を確認していない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-11-28のオーナーの決定により、[互換]の節の最後に常にエンチャンテッド・モンスターであることを加えた（B/Xが名指ししているため。docs/decisions/2026-11-28-enchanted-monsters.md）。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] スケルトン

| 項目 | 内容 |
| --- | --- |
| HD | 1 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 1回 |
| ダメージ | 1〜6または武器 |
| 出現数 | 3〜12（巣穴・野外3〜30） |
| モラール | 12 |
| 財宝タイプ | なし |
| アラインメント | カオティック |
| 経験点 | 10 |

スケルトンは、動く骸骨である。高レベルのマジック・ユーザーやクレリックが骸骨を動かし、番人として置いていることがある。墓地やダンジョンなど、人の寄りつかない場所でよく出会う。

倒されるまで、戦うのをやめない。クレリックのターニング・アンデッドは、アンデッドであるこのモンスターにも効く。<span class="spell-name">スリープ</span>、魅了の呪文、心を読む効果、毒の影響は受けない。

このモンスターは、常にエンチャンテッド・モンスターである。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 12 |
| セーブの基準 | ファイター1レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |
| 大きさ | ミディアム |
| タイプ | アンデッド |

## [RoT] 兆候

人けのない通路に、かすかな冷気が漂う。どこからか、乾いた骨がぶつかり合うような、かたかたという音が聞こえる。
