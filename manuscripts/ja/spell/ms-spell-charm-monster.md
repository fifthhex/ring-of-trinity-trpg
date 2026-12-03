---
schema_version: ms-0.5
id: ms-spell-charm-monster
type: spell
title: チャーム・モンスター
language: ja
status: generated
source_content:
  - path: content/ja/spell/charm-monster.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - RSBの見出し「[RoT] Charm Personと同じとする点」を、本文では「[RoT] セーブと魅了の続き方」とした。セーブ・再セーブ・命令の扱いをこの節に置いた。
  - 魅了の中身と命令の扱いは、Contentのとおりチャーム・パーソンと同じとする文で示した。呪文名による記述で、仕様§10の参照に当たらない。チャーム・パーソンの内容は取り込んでいない。
  - 持続時間は、RSBの[互換]の値「特殊」を表に残した。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名チャーム・モンスター（T0676）は用語集でdraftであり、表記の承認を確認していない。
  - "全件の自己確認（2026-11-25）で、[RoT]の節の「その値や区分に従う」を「それに応じた間隔で再セーブを行う。間隔はチャーム・パーソンと同じである」に改めた。指す先を明示しただけで、意味は変えていない。"
  - "ISS-000289（2026-11-26、オーナーが案1を採用）により、承認済みの形式（docs/decisions/2026-11-25-spell-monster-manuscript-format.md）が呪文の表に求めるセーブの行を加えた。ContentのRSBに同名の行はなく、値は同じ原稿の本文と[RoT]の節の内容から作った。新しい値は加えていない。"
  - "ISS-000290（2026-11-26、オーナーが「＋の端数を無視して数える」案を採用）により、Content MDのRSBと本文に[RoT]「対象数を決めるHD」を加え、原稿にも同じ節を置いた。スリープとデス・スペルの「HDの端数の＋は無視する」と同じ数え方である。同日のオーナーのレビューにより、表の効果範囲の欄からもこの節を示した（Content MDのRSBにも同じ案内を加えた）。"
  - "2026-11-26のオーナーの決定（日本語記述ガイド§7.1に追記）により、記号として使う全角の＋（ダメージと効果の併記、財宝タイプの組み合わせ、記号そのものを指す文）を半角の+にした。Issueは起票していない。値は変えていない。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T09:15:18Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">チャーム・モンスター</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー4レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 特殊 |
| 効果範囲 | HD3以下なら3d6体、それ以外は1体（HDの数え方は[RoT]の節で定める） |
| セーブ | [RoT]の節で定める |

<span class="spell-name">チャーム・モンスター</span>は、どんな生物でも心をとらえて味方にする呪文である。働きは<span class="spell-name">チャーム・パーソン</span>と同じだが、アンデッド以外のあらゆる生物が対象になる。

術者から120フィート（36.6m）以内の生物が対象になる。相手のHDが3以下なら、3d6を振って出た数だけの生物を対象にできる。HDが4以上なら、対象は1体だけである。

## [RoT] 対象数を決めるHD

対象数を決めるときは、HDの端数の+は無視して数える。たとえばHD3+1の生物はHD3として扱い、3d6体を対象にできる。

## [RoT] セーブと魅了の続き方

対象は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると魅了される。魅了の中身、命令の扱い、知力に応じたセーブのやり直しは、<span class="spell-name">チャーム・パーソン</span>と同じである。

魅了は、再セーブに成功するまで続く。対象の知力値や適用する知力区分が分かる場合は、それに応じた間隔で再セーブを行う。間隔は<span class="spell-name">チャーム・パーソン</span>と同じである。どちらも分からない場合、対象は週に1回再セーブを行う。
