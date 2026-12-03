---
schema_version: ms-0.5
id: ms-monster-unicorn
type: monster
title: ユニコーン
language: ja
status: generated
source_content:
  - path: content/ja/monster/unicorn.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のUnicorn（p.334）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ユニコーン（T0939）、ホース（T0887）は用語集でdraftであり、表記の承認を確認していない。"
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
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ユニコーン

| 項目 | 内容 |
| --- | --- |
| HD | 4* |
| 移動 | 1ターン240'（73.2m）、1ラウンド80'（24.4m） |
| 攻撃 | 蹄2・角1 |
| ダメージ | 各1〜8 |
| 出現数 | 1〜6（巣穴・野外1〜8） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ローフル |
| 経験点 | 125 |

ユニコーンは、額に角のある、細身の馬の姿をした生物である。

1日に1回、魔法で瞬間移動できる。距離は360フィート（109.7m）までで、乗り手も一緒に移動する。

ユニコーンに話しかけたり、乗ったりできるのは、清らかな乙女だけである。

気性は荒い。また、臆病でもある。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 17 |
| セーブの基準 | ファイター8レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +7 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +5 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +6 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +3 |
| 大きさ | ラージ |
| タイプ | モンスター |

## [RoT] 兆候

すらりとした馬の蹄の跡が、森の奥へ続いている。木立の向こうに、額に長い角を生やした馬の姿が一瞬見え、すぐに消えることもある。
