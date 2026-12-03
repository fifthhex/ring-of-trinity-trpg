---
schema_version: ms-0.5
id: ms-monster-cockatrice
type: monster
title: コカトリス
language: ja
status: generated
source_content:
  - path: content/ja/monster/cockatrice.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。数値のない大きさの表現も、B/Xの記述どおりに示す。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名コカトリス（T0846）、スネイク（T0816）は用語集でdraftであり、表記の承認を確認していない。"
  - "2026-11-26のオーナーの決定（日本語記述ガイド§7.1に追記）により、記号として使う全角の＋（ダメージと効果の併記、財宝タイプの組み合わせ、記号そのものを指す文）を半角の+にした。Issueは起票していない。値は変えていない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "2026-12-02、ISS-000374の修正として、基本ルールの文を、旧版とRSBから取り出した事実をもとに、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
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

## [互換] コカトリス

| 項目 | 内容 |
| --- | --- |
| HD | 5** |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m）／飛行：1ターン180'（54.9m）、1ラウンド60'（18.3m） |
| 攻撃 | くちばし1+特殊 |
| ダメージ | 1〜6+石化 |
| 出現数 | 1〜4（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | D |
| アラインメント | ニュートラル |
| 経験点 | 425 |
| 大きさ | 小さい |

コカトリスは、小さな魔法のモンスターである。雄鶏の頭、翼、脚と、蛇の尾を持つ。

コカトリスに触れられた者は、セーブを行い、失敗すると石になる。攻撃は、くちばしで突く1回だけで、1〜6点のダメージを与える。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 13 |
| セーブの基準 | ファイター5レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |
| 大きさ | スモール |
| タイプ | モンスター |

## [RoT] 兆候

石になった小さな生き物が、あちこちに転がっている。地面の鳥の足跡には、細い尾を引きずった跡が混じる。

<!-- ms-part: gm-guidance -->

## [RoT] GM裁定の指針

### [RoT] 石化に対するセーブ

コカトリスに触れられた者のセーブには、<span class="saving-throw">【麻痺・石化】</span>を使う。
