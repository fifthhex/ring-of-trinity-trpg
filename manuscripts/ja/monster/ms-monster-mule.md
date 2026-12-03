---
schema_version: ms-0.5
id: ms-monster-mule
type: monster
title: ミュール
language: ja
status: generated
source_content:
  - path: content/ja/monster/mule.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のMule（p.357）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ミュール（T0797）、ホース（T0887）は用語集でdraftであり、表記の承認を確認していない。"
  - "基本ルールの「これは荷重の選択ルール（RL-EQP-003）のラバの表と同じである」は、ほかの章の表との一致を述べるだけの参照の文のため除いた。荷重と移動の値は本文に残した。"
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

## [互換] ミュール

| 項目 | 内容 |
| --- | --- |
| HD | 2 |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 蹴り1または噛みつき1 |
| ダメージ | 1〜4または1〜3 |
| 出現数 | 1〜8（巣穴・野外2〜12） |
| モラール | 8 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 20 |

ミュールは、馬とロバをかけ合わせた動物である。GMが認めれば、ダンジョンにも連れて行ける。

荷物が2,000cnまでなら、1ターンに120フィート（36.6m）移動する。2,000cnを超えて4,000cnまでなら、1ターンに60フィート（18.3m）移動する。4,000cnより多くは運べない。

頑固な性格で、困らされたり興奮したりすると、噛んだり蹴ったりすることがある。攻撃を教え込むことはできない。ただし自衛のためなら戦う。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 12 |
| セーブの基準 | ノーマル・マン |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +1 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | -1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | -2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -3 |
| 大きさ | ミディアム |
| タイプ | アニマル |

## [RoT] 兆候

馬のものより小さな蹄の跡がいくつも並び、ときおり、いら立ったような鳴き声が聞こえる。
