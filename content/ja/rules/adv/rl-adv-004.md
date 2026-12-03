---
rule_id: "RL-ADV-004"
title: "扉の操作・隠し扉の捜索・聞き耳"
category: "ADV"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/adv/rl-adv-004.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B21", "pdf": 23}, {"book": "Basic", "printed": "B19", "pdf": 21}, {"book": "Basic", "printed": "B7", "pdf": 9}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.mdとprompts/rot-category-content-generation.md第0節。承認済みRoT仕様を優先し、未承認の解釈・助言・種族クラス変換を除くB/X由来の確定範囲を既定採用する。 docs/decisions/2026-11-09-bx-character-and-monster-xp.mdの聞き耳に対する2026-11-09承認を反映する。"
stat_block_basis: "docs/specifications/content-md-schema.mdに従い、RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "対応Sourceのextraction_statusと出典はVERIFIED、inventoryのverification_statusはPARTIAL。今回のPDF直接再照合やContentの承認結果ではない。"
bx_default_scope: "扉開けの成功範囲、固定、一般の捜索・聞き耳。種族・クラス固有の成功率は除く。"
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の探索手順を扱い、選択ルールを新設しないためfalseとする。参照先の選択ルールを必須化しない。", "筋力が高いほど扉開けが不利になる出目加算にはせず、成功範囲の上限を筋力修正で増減し1〜5の範囲に収める記述とする。", "Sourceの文順・原典の装飾的な例示を再利用せず、探索で判断・宣言・処理する目的に沿って独立起草する。必要な条件・例外は保持する。"]
terminology_notes: "現用語集と日本語記述ガイドを参照し、対象Sourceの意味に対応する説明用表記を使用する。個別訳語承認の未確認事項はNOT VERIFIED。B/Xのインフラヴィジョン・休息・能力をSRDの同名・類似の能力・休憩・状態と自動的に同一視しない。"
unresolved_issues: ["エルフの隠し扉発見は、B/X対応3組合せについてRL-CLS-005による（docs/decisions/2026-11-02-cls-bx-baseline.md）。B/X互換3構成の聞き耳は2026-11-09承認によりRL-CLS-005に記載。その他の構成への適用・シーフ技能との未承認の重複処理は確定しない。シーフの技能確率はRL-CLS-004によるものとし、本稿で補わない。", "索引が参照する過去のID・配置等の承認記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針に従い、欠落記録を復元しない。", "説明用表記の個別訳語承認は未確認。"]
gm_guidance_basis: "RoT独自のGM裁定を掲載する個別承認は確認していないためgm-guidance節を設けない。原典の手順で必要なGM判断と、未承認の任意GM助言を区別する。"
verification_scope: "従来の検証記録：対応Source、ADVの索引・ID対応・差異記録、必要な既存CHR・EQP・CBT・MON・SPL原稿、既定採用方針、構造・用語・執筆・単位換算規則を確認。原典PDF直接再照合、他カテゴリの再帰的監査、独立監査は未実施。 2026-11-09：Basic B21の購入者透かし除外テキストとreferences/bx-source/adv/rl-adv-004.mdを直接照合。B/X互換3構成の1d6で1〜2、GMによる各人の判定と同じ扉1回の制限、ADV-004からの参照、CLS-004との区別を確認。CLS-005の従来Sourceは聞き耳を含まないため、同Sourceの全体照合済みとは扱わない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 扉を扱う

| 項目 | 処理 |
| --- | --- |
| 施錠 | 通常はシーフが開錠する。クラス固有の技能値は本稿では定めない。 |
| 鍵のない扉 | 押し開けには1d6で1〜2が基本の成功範囲。 |
| 筋力 | [RL-CHR-003](../chr/rl-chr-003.md)の筋力修正で、成功範囲の上限2を増減する。上限は最低1、最大5とする。 |
| 開いた後 | 固定しなければ通常閉まる。 |
| モンスター | 固定・魔法などの妨げがなければ通常は自動で開く。 |

### [互換] 宣言して探す・聞く

| 項目 | 条件・判定 |
| --- | --- |
| 隠し扉の捜索 | 正しい場所を意識して探す。宣言がある場合だけGMが判定し、種族等の固有補正がない一般値は1d6で1。 |
| 捜索時間・回数 | 1ターン。同じ扉について各キャラクター1回。 |
| 聞き耳 | GMが各人について1d6を振り、一般値は1で扉の向こうの音を聞く。同じ扉は各人1回。 |
| 個別の技能・種族 | B/X互換3構成の種族別成功率は[RL-CLS-005](../cls/rl-cls-005.md)の聞き耳表による。シーフの聞き耳は[RL-CLS-004](../cls/rl-cls-004.md)のクラス技能。種族の成功率を一般値へ加算しない。対象外構成での重複処理は未確定。 |
| 音を出さない相手 | アンデッドは音を立てない。 |

<!-- section: rules -->

## 基本ルール

扉は施錠と押し開けを区別する。鍵は通常シーフが扱い、鍵がなくても押し開けの判定が必要になる。1d6の成功範囲は基本1〜2で、筋力修正を成功範囲の上限へ反映する。上限は1未満にも5超にもせず、高い筋力を不利な修正にしない。開いた扉は固定しなければ通常閉まる。モンスターには、固定や魔法等の妨げがなければ通常自動で開く。

隠し扉を探す場合は、正しい場所を意識して調べると宣言する。GMは宣言がある場合だけ判定する。一般の発見は1d6で1、時間は1ターンで、同じ扉は各人1回までである。

聞き耳はGMが各人に1d6を振り、一般値では1で音を聞く。同じ扉について各人1回。アンデッドは音を立てない。B/X互換3構成は[RL-CLS-005](../cls/rl-cls-005.md)の聞き耳表を使い、一般値へ加算しない。シーフのクラス技能は[RL-CLS-004](../cls/rl-cls-004.md)を参照し、種族能力との未承認の重複処理は補わない。
