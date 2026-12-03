---
schema_version: ms-0.5
id: ms-spell-fly
type: spell
title: フライ
language: ja
status: generated
source_content:
  - path: content/ja/spell/fly.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの飛行速度の行にあった探索中の移動（RL-ADV-002）と遭遇時の時間管理（RL-CBT-001）へのリンクを除いた。速度の値は本文に残した。"
  - "持続時間の1〜6ターンを1d6で決めることはRSBで[RoT]のため、[RoT]の節に分けた。表の持続時間から「振り方は下記[RoT]」の注記を除いた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名フライ（T0669）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T08:48Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">フライ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 0'（術者または触れた人） |
| 持続時間 | 1〜6ターン+術者レベル1につき1ターン |
| 効果範囲 | 術者または触れた人1人 |
| セーブ | なし |

<span class="spell-name">フライ</span>は、空を飛べるようにする呪文である。

術者自身か、術者が触れた人1人が対象になる。効果は、1〜6ターンに術者レベルと同じターン数を加えた時間続く。

対象は、上下を含むどの方向にも好きな速さで飛べる。探索中は1ターンに360フィート（109.7m）まで、遭遇中は1ラウンドに120フィート（36.6m）まで移動できる。<span class="spell-name">レヴィテイト</span>と同じように、空中で静止することもできる。

## [RoT] 持続時間の決め方

持続時間のうち1〜6ターンの部分は、1d6を振って決める。
