---
rule_id: "RL-CLS-001"
title: "人間4クラスの能力と装備制限"
category: "CLS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/cls/rl-cls-001.md"
source_language: "ja"
bx_pages: [{"book":"Basic","printed":"B9","pdf":11},{"book":"Basic","printed":"B10","pdf":12},{"book":"Expert","printed":"X7","pdf":9},{"book":"Expert","printed":"X8","pdf":10}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md と prompts/rot-category-content-generation.md §0。確認できるB/Xの機械的仕様を既定採用し、承認済みRoT仕様を優先する。未確認の種族・クラス変換や独立したGM助言は採用しない。 docs/decisions/2026-11-09-bx-character-and-monster-xp.mdの初期呪文に対する2026-11-09承認を反映する。"
stat_block_basis: "docs/specifications/content-md-schema.md。本稿のRSBと明示した関連表・既存正本を機械的仕様の正本とする。"
source_extraction_status: "Sourceのextraction_statusはVERIFIED、inventoryはPARTIAL。採用・分類の承認、今回のPDF照合、独立監査の状態と区別する。"
editorial_decisions: ["人間4クラスの単一クラス等の確定範囲を独立して記述する。セーブ専用の12組合せとDMGの限定NPCをPC全体の承認へ拡張しない。","RSBを先に整理し、本文は使用目的から独立起草する。原典の文順・段落・具体例を再使用しない。","通常のクラス手順としてoptional_ruleはfalse。任意助言を義務化せず、未承認の独立した提案は掲載しない。"]
terminology_notes: "docs/glossary.csv・docs/glossary.md、日本語執筆規則・単位換算ガイドを参照。ファイター、マジック・ユーザー等は現行の説明用表記であり、既存原稿の表記を変更しない。限定承認外の訳語承認はNOT VERIFIED。"
unresolved_issues: ["最大レベルはdocs/decisions/2026-11-16-race-max-level.mdに基づきRL-CLS-008で扱い、本稿では設定しない。","過去のO-09、ID・配置等の一次決定記録はNOT VERIFIED。現在の既定採用方針と確認できる仕様を根拠とし、欠落記録を復元しない。","マルチ・クラスの能力取得・参照レベル、種族固有能力と装備資格等の対応は本稿で制定しない。"]
gm_guidance_basis: "RoT独自のGM裁定節を掲載する承認は確認していないためgm-guidance節を設けない。原典の必要なGM判断と、未承認の任意助言・高レベル能力提案を区別する。"
verification_scope: "従来の検証記録：対応Source、正式索引・ID対応、関連CHR・CBT・SPL・ADV・TRS・CAM・DMGと承認済み仕様を照合。カテゴリ生成ではBasic B9・B10・B22とExpert X5〜X8・X22の必要箇所を入力前確認済みの範囲で直接確認し、X6の技能表・魔術師とシーフの成長表は画像でも確認。個々の全出典ページの全面再照合、独立監査は未実施。 2026-11-09：初期選択と呪文書はBasic B5・B16、既存の追加習得との境界はExpert X11の購入者透かし除外テキストと関連Sourceで照合。CHR-001・CLS-001・002・SPL-001・005・CLS-007の対象・使用数・参照を確認。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 人間4クラスの単一クラス

| クラス | 主要能力値 | HD | 装備の制限・基本能力 |
| --- | --- | --- | --- |
| クレリック | 判断力 | d6 | 鎧・盾はすべて使用可。宗教上、ソード、アローなど刃のある武器は使えず、メイス・スリング等の刃のない武器を使う。1レベルでは呪文なし、2レベルから使用。アンデッド退散を行える。 |
| シーフ | 敏捷力 | d4 | 鎧はレザーまで。盾は使えず、武器はすべて使える。技能と不意を突く背後攻撃を持つ。 |
| ファイター | 筋力 | d8 | すべての武器・鎧・盾を使える。 |
| マジック・ユーザー | 知力 | d4 | 鎧・盾は使えず、武器はダガーのみ。呪文を使用する。 |

| 項目 | 条件・参照 |
| --- | --- |
| 範囲 | 人間の上記単一クラスを扱う。全種族の選択可能クラス一覧やマルチ・クラス方式は制定しない。 |
| 退散 | [RL-CLS-003](rl-cls-003.md)の表・手順による。 |
| シーフ | 技能・背後攻撃は[RL-CLS-004](rl-cls-004.md)、高レベルの読解・巻物等は[RL-CLS-011](rl-cls-011.md)による。 |
| 初期呪文 | 人間／マジック・ユーザーの作成時の選択は[RL-CHR-001](../chr/rl-chr-001.md)による。 |
| 呪文と成長 | [RL-CLS-006](rl-cls-006.md)のXP、[RL-CLS-007](rl-cls-007.md)のHD・呪文数を参照。準備・消費は[RL-SPL-001](../spl/rl-spl-001.md)。 |
| クレリックの信仰 | 神格・宗教・アラインメントへの忠実さを求められる。神格の怒りによる罰の内容はGMが決める。固定ペナルティや自動喪失条件は定めない。 |
| 魔術師の研究・製作 | 呪文研究、9レベル以上での魔法の品の製作はCLS-011の参照による。 |
| 命中・セーブ | [RL-CBT-012](../cbt/rl-cbt-012.md)と[RL-CBT-027](../cbt/rl-cbt-027.md)の確定範囲を参照し、下降型の値へ戻さない。 |

<!-- section: rules -->

## 基本ルール

クラスの能力を記録するときは、主要能力値とHDだけでなく、使える装備を確認する。人間4クラスでは武器・鎧・盾の制限が異なり、ファイターの装備資格を他のクラスへ移すことはない。

クレリックは退散を行えるが、1レベルではまだ呪文を使えない。信仰に背く行動についてはGMが神格の反応を扱うものの、本稿から一律の命中低下や呪文喪失を発生させない。人間のマジック・ユーザーは、作成時に[RL-CHR-001](../chr/rl-chr-001.md)の初期呪文を選ぶ。その後の呪文の準備や消費、シーフの技能や背後攻撃は、それぞれの参照先の条件を使う。

レベルを上げる際の経験点・HD・呪文数は別の表で確認する。ここにある人間のクラスの説明を、他種族の能力やマルチ・クラスの一般仕様へ拡張しない。
