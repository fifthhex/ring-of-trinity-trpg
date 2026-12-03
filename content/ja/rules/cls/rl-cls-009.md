---
rule_id: "RL-CLS-009"
title: "14レベルを超える成長"
category: "CLS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cls/rl-cls-009.md"
source_language: "ja"
bx_pages: [{"book":"Expert","printed":"X8","pdf":10}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。未確認の種族・クラス変換や独立したGM助言は採用しない。最大レベルはdocs/decisions/2026-11-16-race-max-level.mdに従い人間14とし、原典の14レベルを超える成長（36レベルまで）は採用しない。docs/decisions/2026-11-05-race-as-class.mdの最大レベル20による15〜20レベルの扱いは、この決定で改められた。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。採用・分類の承認、今回のPDF照合、独立監査の状態と区別する。"
editorial_decisions: ["2026-11-16：docs/decisions/2026-11-16-race-max-level.mdにより、最大レベルを種族ごとの値（人間14、ドワーフ12、エルフ10、ハーフリング8）に改めた。人間の最大レベルが14となったため、15〜20レベルのXP・固定HPの表と説明を除き、14レベルを超える成長がないことを示す内容に改めた。題名を「15〜20レベルのXP・固定HP」から改めた。","人間4クラスの単一クラス等の確定範囲を独立して記述する。セーブ専用の12組合せとDMGの限定NPCをPC全体の承認へ拡張しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体例を再使用しない。","通常のクラス手順としてoptional_ruleはfalse。任意助言を義務化せず、未承認の独立した提案は掲載しない。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。ファイター、マジック・ユーザー等は現行の説明用表記であり、既存原稿の表記を変更しない。限定承認外の訳語承認はNOT VERIFIED。"
unresolved_issues: ["過去のO-09、ID・配置等の一次決定記録はNOT VERIFIED。現在の既定採用方針と確認できる仕様を根拠とし、欠落記録を復元しない。","マルチ・クラスの能力取得・参照レベル、種族固有能力と装備資格等の対応は本稿で制定しない。"]
gm_guidance_basis: "RoT独自のGM裁定節を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と、未承認の任意助言・高レベル能力提案を区別する。"
verification_scope: "対応Source、正式索引・ID対応、関連CHR・CBT・SPL・ADV・TRS・CAM・DMGと承認済み仕様を照合。カテゴリ生成ではBasic B9・B10・B22とExpert X5〜X8・X22の必要箇所を入力前確認済みの範囲で直接確認し、X6の技能表・魔術師とシーフの成長表は画像でも確認。個々の全出典ページの全面再照合、独立監査は未実施。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [RoT] 14レベルを超える成長

| 項目 | 内容 |
| --- | --- |
| 対象 | 人間4クラス。 |
| 最大レベル | 人間の最大レベルは14である（[RL-CLS-008](rl-cls-008.md)）。14レベルを超えて成長しない。 |
| 原典との関係 | B/Xには人間4クラスが36レベルまで成長する規則があるが、RoTでは採用しない（[決定記録](../../../../docs/decisions/2026-11-16-race-max-level.md)）。 |
| デミヒューマン | 種族ごとの最大レベル（ドワーフ12、エルフ10、ハーフリング8）を超えて成長しない。 |

<!-- section: rules -->

## 基本ルール

人間のキャラクターは14レベルが最大である。14レベルを超えるXP・HP・命中・セーブ・呪文使用数の成長はなく、14レベルに達したら、それ以上レベルは上がらない。
