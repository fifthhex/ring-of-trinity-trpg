---
schema_version: ms-0.5
id: ms-monster-camel
type: monster
title: キャメル
language: ja
status: generated
source_content:
  - path: content/ja/monster/camel.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：出現数のダンジョン「0」は、ダンジョンでは出現しないことを示すB/Xの値である。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のCamel（p.346）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名キャメル（T0843）は用語集でdraftであり、表記の承認を確認していない。"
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
    audited_at: "2026-12-02T08:43Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] キャメル

| 項目 | 内容 |
| --- | --- |
| HD | 2 |
| 移動 | 1ターン150'（45.7m）、1ラウンド50'（15.2m） |
| 攻撃 | 噛みつき1・蹄1 |
| ダメージ | 1/1〜4 |
| 出現数 | 0（巣穴・野外2〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 20 |

キャメルは、砂漠や荒れ地で、荷物の運搬と乗用に使われる動物である。そうした土地を、平地と同じように扱って移動する。

荷物は3,000cnまでなら通常の速さで運べ、最大で6,000cnまで運べる。十分に水を飲んだ後は、2週間、水なしで旅を続けられる。

気性が荒く、乗り手であっても、邪魔をする者には噛みついたり蹴ったりしがちである。

キャメルに乗ってランスで突撃することはできない。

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
| 大きさ | ラージ |
| タイプ | アニマル |

## [RoT] 荷重による減速

荷物が3,000cnを超え、6,000cn以下なら、その場面での通常の移動速度の半分で移動する。たとえば4,500cnを運ぶ場合は、探索では1ターンに75フィート（22.9m）、遭遇では1ラウンドに25フィート（7.6m）となる。

## [RoT] 兆候

砂漠や荒れ地に、大きな蹄の跡がいくつも並んで続いている。近づくと、気の立った獣の荒い鳴き声と鼻息が聞こえる。
