---
schema_version: ms-0.5
id: ms-monster-centipede-giant
type: monster
title: ジャイアント・センティピード
language: ja
status: generated
source_content:
  - path: content/ja/monster/centipede-giant.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：HD1/2は、経験点をモンスターの経験点表の「1未満」の行で求めた。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ジャイアント・センティピード（T0751）は用語集でdraftであり、表記の承認を確認していない。"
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

## [互換] ジャイアント・センティピード

| 項目 | 内容 |
| --- | --- |
| HD | 1/2（HP1〜4） |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 噛みつき1 |
| ダメージ | 毒 |
| 出現数 | 2〜8（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 5 |
| 体長 | 1'（0.3m） |

ジャイアント・センティピードは、湿った暗い場所を好む、足の多い虫である。

噛みつき自体はダメージを与えない。そのかわり、噛まれた者は<span class="saving-throw">【毒】</span>セーブを行い、失敗すると10日間、重い病にかかった状態になる。その間、移動はできても速度は半分で、体を使うほかの行動はとれない。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 10 |
| セーブの基準 | ノーマル・マン |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +1 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | -1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | -2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -3 |
| 大きさ | スモール |
| タイプ | ローライフ |

## [RoT] 兆候

湿った暗がりで、たくさんの足が石の上をかさかさと這う音がする。物陰には、足の長さほどの多足の虫が何匹も見え隠れする。
