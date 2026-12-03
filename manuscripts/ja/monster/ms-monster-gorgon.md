---
schema_version: ms-0.5
id: ms-monster-gorgon
type: monster
title: ゴルゴン
language: ja
status: generated
source_content:
  - path: content/ja/monster/gorgon.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のGorgon（p.292）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ゴルゴン（T0881）は2026-10-26の決定記録（用語集40 IDの日本語表記の限定承認）で承認済み。"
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
    audited_at: "2026-12-02T08:47Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ゴルゴン

| 項目 | 内容 |
| --- | --- |
| HD | 8* |
| 移動 | 1ターン120'（36.6m）、1ラウンド40'（12.2m） |
| 攻撃 | 角1または息 |
| ダメージ | 2〜12または石化 |
| 出現数 | 1〜2（巣穴・野外1〜4） |
| モラール | 8 |
| 財宝タイプ | E |
| アラインメント | カオティック |
| 経験点 | 1,200 |

ゴルゴンは、魔法のモンスターである。雄牛に似ていて、体は大きな鉄のうろこで覆われている。

石化させる蒸気を吐く。蒸気は、長さ60フィート（18.3m）、幅10フィート（3.0m）の雲になる。雲の中にいる者は<span class="saving-throw">【石化】</span>セーブを行い、失敗すると石になる。ゴルゴンは、自分の吐いた蒸気の影響を受けない。

大きな角でも攻撃する。突撃して角が当たったときは、ダメージが2倍になる。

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

石になった生き物の像が、帯のように一直線に並んで立っている。地面には、雄牛のような大きな蹄の跡と、突進でえぐれた跡が残っている。

<!-- ms-part: gm-guidance -->

## [RoT] GM裁定の指針

### [RoT] 石化の息の使用頻度

石化の息を使える回数には上限を設けない。ゴルゴンが必要と判断すれば、毎ラウンド使う。
