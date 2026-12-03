---
schema_version: ms-0.5
id: ms-monster-shrieker
type: monster
title: シュリーカー
language: ja
status: generated
source_content:
  - path: content/ja/monster/shrieker.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：出現数の野外「0」は、野外では出現しないことを示すB/Xの値である。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のShrieker Fungus（p.286）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。 B/XのShriekerに当たるSRDの項目として、Shrieker Fungusを使った。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名シュリーカー（T0814）は用語集でdraftであり、表記の承認を確認していない。"
  - "能力値の表の攻撃「下記参照」は、ほかの項目の表記に合わせて「特殊」とした。叫び声の効果は基本ルールの文にある。"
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
    audited_at: "2026-12-03T10:31Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] シュリーカー

| 項目 | 内容 |
| --- | --- |
| HD | 3 |
| 移動 | 1ターン9'（2.7m）、1ラウンド3'（0.9m） |
| 攻撃 | 特殊 |
| ダメージ | なし |
| 出現数 | 1〜8（巣穴・野外0） |
| モラール | 12 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 35 |

シュリーカーは、地下の洞窟に住む、巨大なキノコのような生物である。ゆっくりとなら動くことができる。

60フィート（18.3m）以内に光が、または30フィート（9.1m）以内に動きがあると、甲高い叫び声を上げる。叫び声は1〜3ラウンド続く。

叫んでいる各ラウンドに、50%の確率で放浪モンスターとの遭遇が発生する。その放浪モンスターは、2d6ラウンド後にやって来る。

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
| タイプ | ローライフ |

## [RoT] 叫び出す条件

光と動きはそれぞれ単独で叫びを起こす。60フィート（18.3m）以内に光があれば動きがなくても叫び、30フィート（9.1m）以内に動きがあれば光がなくても叫ぶ。

## [RoT] 兆候

洞窟の床に、人の背丈ほどもある巨大なキノコのようなものが、いくつも生えているのが見える。
