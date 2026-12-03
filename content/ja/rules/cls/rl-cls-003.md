---
rule_id: "RL-CLS-003"
title: "クレリックのアンデッド退散"
category: "CLS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cls/rl-cls-003.md"
source_language: "ja"
bx_pages: [{"book":"Basic","printed":"B8","pdf":10},{"book":"Basic","printed":"B9","pdf":11},{"book":"Expert","printed":"X5","pdf":7},{"book":"Expert","printed":"X7","pdf":9}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。未確認の種族・クラス変換や独立したGM助言は採用しない。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。採用・分類の承認、今回のPDF照合、独立監査の状態と区別する。"
editorial_decisions: ["人間4クラスの単一クラス等の確定範囲を独立して記述する。セーブ専用の12組合せとDMGの限定NPCをPC全体の承認へ拡張しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体例を再使用しない。","通常のクラス手順としてoptional_ruleはfalse。任意助言を義務化せず、未承認の独立した提案は掲載しない。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。ファイター、マジック・ユーザー等は現行の説明用表記であり、既存原稿の表記を変更しない。限定承認外の訳語承認はNOT VERIFIED。"
unresolved_issues: ["HDの『+1』等を退散でどう数えるかの一般則は未確定。原典の特定の計算例から全対象の切り捨て規則を作らない。","再試行の間隔、退散の持続や解除条件等の未指定事項を補完しない。表にないアンデッドの対応は本稿では定めない。","過去のO-09、ID・配置等の一次決定記録はNOT VERIFIED。現在の既定採用方針と確認できる仕様を根拠とし、欠落記録を復元しない。","マルチ・クラスの能力取得・参照レベル、種族固有能力と装備資格等の対応は本稿で制定しない。"]
gm_guidance_basis: "RoT独自のGM裁定節を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と、未承認の任意助言・高レベル能力提案を区別する。"
verification_scope: "対応Source、正式索引・ID対応、関連CHR・CBT・SPL・ADV・TRS・CAM・DMGと承認済み仕様を照合。カテゴリ生成ではBasic B9・B10・B22とExpert X5〜X8・X22の必要箇所を入力前確認済みの範囲で直接確認し、X6の技能表・魔術師とシーフの成長表は画像でも確認。個々の全出典ページの全面再照合、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 退散・消滅

| 項目 | 条件・処理 |
| --- | --- |
| 選択 | 戦う代わりに退散を試みる。クレリックのレベルと相手の種類から下表を読む。 |
| 数字 | 2d6がその値以上なら成功、未満なら失敗。 |
| — | 効果なし。 |
| T | 自動退散。 |
| D | 自動消滅。対象を破壊・分解する。 |
| 影響する量 | 成功・T・Dのいずれも、別に2d6を振り、影響する合計HDを求める。 |
| 対象の選び方 | 弱い個体から先に、全HDを満たせる個体へ効果を与える。ただし成功すれば最低1体には影響する。余りが次の1体の全HDを満たせなければ、その1体への効果は増えない。 |
| 退散した相手 | クレリックに触れず、可能ならその場から逃げる。 |

#### レベルと対象

| クレリックLv | スケルトン | ゾンビ | グール | ワイト | レイス | マミー | スペクター | ヴァンパイア |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 7 | 9 | 11 | — | — | — | — | — |
| 2 | T | 7 | 9 | 11 | — | — | — | — |
| 3 | T | T | 7 | 9 | 11 | — | — | — |
| 4 | D | T | T | 7 | 9 | 11 | — | — |
| 5 | D | D | T | T | 7 | 9 | 11 | — |
| 6 | D | D | D | T | T | 7 | 9 | 11 |
| 7 | D | D | D | D | T | T | 7 | 9 |
| 8 | D | D | D | D | D | T | T | 7 |
| 9 | D | D | D | D | D | D | T | T |
| 10 | D | D | D | D | D | D | D | T |
| 11+ | D | D | D | D | D | D | D | D |

<!-- section: rules -->

## 基本ルール

最初の2d6が必要かどうかは、表の結果で決まる。数字の欄だけ成功判定を行い、TとDではその判定を省く。成功の確認と、何体に影響するかの決定は別である。

影響量の2d6は、体数ではなく合計HDを表す。弱い個体から全HDを満たす順に数え、次の1体に届かない余りを部分的な効果へ変えない。ただし最低1体への効果は保持する。退散なら対象はクレリックへ触れず、逃げられるなら離れる。Dなら消滅として扱う。
