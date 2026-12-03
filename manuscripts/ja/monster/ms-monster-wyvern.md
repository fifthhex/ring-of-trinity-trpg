---
schema_version: ms-0.5
id: ms-monster-wyvern
type: monster
title: ワイヴァーン
language: ja
status: generated
source_content:
  - path: content/ja/monster/wyvern.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに記述がないため、SRD 5.2.1のWyvern（p.343）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ワイヴァーン（T0947）、ドラゴン（T0753）は用語集でdraftであり、表記の承認を確認していない。"
  - "2026-11-26のオーナーの決定（日本語記述ガイド§7.1に追記）により、記号として使う全角の＋（ダメージと効果の併記、財宝タイプの組み合わせ、記号そのものを指す文）を半角の+にした。Issueは起票していない。値は変えていない。"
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
    audited_at: "2026-12-02T08:52Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ワイヴァーン

| 項目 | 内容 |
| --- | --- |
| HD | 7* |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m）／飛行：1ターン240'（73.2m）、1ラウンド80'（24.4m） |
| 攻撃 | 噛みつき1・針1 |
| ダメージ | 2〜16/1〜6+毒 |
| 出現数 | 1〜2（巣穴・野外1〜6） |
| モラール | 9 |
| 財宝タイプ | E |
| アラインメント | カオティック |
| 経験点 | 850 |

ワイヴァーンは、翼のある大型の爬虫類である。脚は2本で、尾が長い。

攻撃は、噛みつきと尾の針で行う。尾は頭の上を越えて前へ曲がり、正面にいる相手に届く。針に刺された者は<span class="saving-throw">【毒】</span>セーブを行い、失敗すると死ぬ。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 16 |
| セーブの基準 | ファイター4レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |
| 大きさ | ラージ |
| タイプ | モンスター |

## [RoT] 兆候

上空を、長い尾を持つ、翼のある大きな爬虫類の影が横切る。地面には、2本脚の大きな足跡と、尾を引きずった跡が残っている。
