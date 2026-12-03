---
rule_id: "RL-TRS-005"
title: "魔法の武器・防具と呪い（確定範囲）"
category: "TRS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/trs/rl-trs-005.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B48", "pdf": 50}, {"book": "Expert", "printed": "X45", "pdf": 47}, {"book": "Expert", "printed": "X48", "pdf": 50}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md および prompts/rot-category-content-generation.md §0。承認済みRoT仕様を優先し、個別変更のない確認済み機械的仕様にB/X既定値を採用する。 docs/decisions/2026-11-02-trs-mechanics.md の D-TRS-01・D-TRS-02。 docs/decisions/2026-11-09-bx-character-and-monster-xp.mdにより通常防具・盾・敏捷力の参照のみ更新。魔法修正と呪いの仕様は維持する。"
stat_block_basis: "docs/specifications/content-md-schema.md。本文内RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "VERIFIED（対応Sourceの記録。今回のPDF直接再照合を示さない）"
unresolved_issues: ["通常防具・盾・敏捷力は2026-11-09承認のEQP-001・CHR-003を参照する。ACの範囲の制限は廃止し、呪いの固定ACは[RoT]で上昇型AC10とする（2026-11-30オーナー決定、docs/decisions/2026-11-30-ac-range-and-cursed-armor.md）。", "CBTに承認元として記録された2026-10-30作業指示§4の一次証跡はNOT VERIFIED。今回新たにAC式を制定していない。", "cnのメートル法換算は未決。", "索引が参照する過去のID・配置・個別分類の決定記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針を用い、欠落記録は復元していない。"]
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の財宝手順としてfalseを用いる。原典内の任意の選択を必須手順へ変えない。", "機械的データを抽出してRSBを作成し、本文は利用目的から独立起草した。原典の例示は転載・翻案しない。", "ISS-000335（2026-11-26、オーナーが採用）：本文の「特定の相手への修正が通常値より高い場合は高い方の値を用いる」を、RSBの「通常値に加算せず置き換える」にそろえた。魔法アイテム生成表の特定の相手への修正値はどれも通常値より高く、結果は変わらない。"]
terminology_notes: "再構築済み docs/glossary.csv と docs/glossary.md を参照。GM・セーブ表記および個別決定の対象表記を優先する。他の説明用表記・品名の個別承認はNOT VERIFIEDであり、用語集掲載を正式承認とは扱わない。"
gm_guidance_basis: "掲載範囲を確認できる承認済みRoT独自GM裁定がないため、gm-guidance節は設けない。原典にあるGMの選択権は必須処理と区別する。"
verification_scope: "従来の検証記録：生成時の検証範囲に加え、今回の明示的オーナー指示、TRS決定記録、既存CBTのRSBと関連正式仕様、前工程で直接照合済みの原典調査記録を用いて修正。今回はPDFの再入力を行わない。表の不変性・YAML・RSB・本文・リンクを検証する。別担当の独立監査は未実施。"
adopted_rot_specifications: ["docs/decisions/2026-11-02-trs-mechanics.md：D-TRS-01", "docs/decisions/2026-11-02-trs-mechanics.md：D-TRS-02"]
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 魔法武具の共通処理（確定範囲）

| 項目 | 内容 |
| --- | --- |
| 対象範囲 | 武器の修正・使用制限・呪いからの離脱と、鎧の種類の決定を扱う。魔法鎧荷重はExpert値を採用する。ACは下の既存CBT方式の確認済み範囲で扱う。 |
| 魔法武器 | 魔法の修正値を命中判定とダメージに加える。特定対象に対する別の修正値は通常値に加算せず置き換える。 |
| 使用資格 | 魔法の武器にも通常のクラス別武器制限を適用する。 |
| 呪いの武器 | 実戦で使用すると捨てられなくなる。手放しても取り戻そうとし、戦闘ではその武器を抜く。 |
| 武器の呪いからの離脱 | Basicでは高レベルNPCの援助を要する。Expertは <span class="spell-name">リムーヴ・カース</span> または <span class="spell-name">ディスペル・マジック</span> による離脱を認める。 |
| 呪いの鎧 | Basicの呪いの鎧は試験では+1に見えるが、命を懸けた戦闘で呪いが判明する。脱ぐには高レベル術者の呪文が必要。ACの採用値は保留。 |
| Expertの呪いの鎧・盾 | -1・-2の品の呪いは実戦で判明する。離脱には <span class="spell-name">リムーヴ・カース</span> または <span class="spell-name">ディスペル・イーヴル</span> が必要。AC計算は本稿の対象外。 |
| 鎧の種類 | GMが選ぶか、下記「鎧の種類」で1d8を振る。 |

#### 鎧の種類

| 1d8 | 種類 | Expert魔法鎧荷重 |
| --- | --- | --- |
| 1〜2 | レザー | 100cn |
| 3〜6 | チェイン | 200cn |
| 7〜8 | プレート | 250cn |


### [互換] 魔法鎧荷重

| 項目 | 内容 |
| --- | --- |
| 採用値 | 上の「鎧の種類」のExpert魔法鎧荷重欄を関連表とする。Basicの75／150／200cnは採用値にしない。 |
| 単位 | cnを原単位で用いる。メートル法への換算係数は定めない。 |


### [RoT] 既存CBT方式による防具AC

| 項目 | 内容 |
| --- | --- |
| 正本と範囲 | [攻撃判定とAC](../cbt/rl-cbt-012.md)を参照する。AC = 19 - D。ACの値は問わない。 |
| 基本の鎧 | 通常のレザーD7は上昇AC12、チェインD5は14、プレートD3は16。 |
| 通常の魔法修正 | 呪いのない鎧・盾の魔法ボーナスは原典の下降ACをその分改善するため、上昇ACを同じ値だけ増やす。盾自体の通常の寄与と魔法の上乗せを混同しない。 |
| 負の修正 | Expertの-1・-2の呪いは防御を悪化させる。既知の下降ACに対応する負の修正は上昇ACを下げる方向となる。 |
| 命中処理 | [基礎攻撃ボーナス表](../cbt/rl-cbt-015.md)のBからT = min(20, max(2, AC - B))を先に求め、d20 + M >= Tを判定する。BをMへ重複加算しない。自然1失敗・20命中と必要な武器条件を保持する。 |
| 呪いの固定AC | AC9と判明する呪いの鎧・盾は、呪いが判明すると着用者の上昇ACを10に固定する。敏捷力・盾・魔法の修正は加えない（2026-11-30オーナー決定、docs/decisions/2026-11-30-ac-range-and-cursed-armor.md）。 |
| 通常防具の参照 | 通常防具・盾・敏捷力のACは[RL-EQP-001](../eqp/rl-eqp-001.md)・[RL-CHR-003](../chr/rl-chr-003.md)を参照する。 |

<!-- section: rules -->

## 基本ルール

魔法武器の修正は命中とダメージの両方へ適用する。特定の相手への修正値は、通常値に加算せず置き換える。二つを合計する処理ではない。また、魔法であってもクラスの武器制限は変わらない。

呪いの武具は、試験だけでは性質が分からず、実戦で問題が明らかになる場合がある。呪いの武器を実戦で使った者は、その武器を手放せなくなる。離脱には上記の援助または呪文を必要とする。鎧・盾の呪いについても、解除条件と実戦で判明する時点を区別して扱う。

魔法の鎧は、種類をGMが選ぶか1d8で決め、レザー100cn、チェイン200cn、プレート250cnの荷重を用いる。Basicの荷重へ切り替えず、cnを推測でメートル法へ換算しない。

防具ACは既存CBTの式を参照する。魔法の正のボーナスは防御を改善し、負の修正は悪化させる。AC9と判明する呪いの鎧・盾は、判明後の着用者の上昇ACを10に固定し、敏捷力・盾・魔法の修正を加えない。
