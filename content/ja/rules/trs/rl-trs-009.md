---
rule_id: "RL-TRS-009"
title: "財宝の地図"
category: "TRS"
output_language: "ja"
optional_rule: false
source_md: "references/bx-source/trs/rl-trs-009.md"
source_language: "ja"
bx_pages: [{"book": "Basic", "printed": "B46", "pdf": 48}, {"book": "Basic", "printed": "B49", "pdf": 51}, {"book": "Expert", "printed": "X45", "pdf": 47}, {"book": "Expert", "printed": "X48", "pdf": 50}, {"book": "Expert", "printed": "X49", "pdf": 51}]
adoption_basis: "docs/decisions/2026-11-01-bx-default-mechanics.md および prompts/rot-category-content-generation.md §0。承認済みRoT仕様を優先し、個別変更のない確認済み機械的仕様にB/X既定値を採用する。 docs/decisions/2026-11-02-trs-mechanics.md の D-TRS-06。"
stat_block_basis: "docs/specifications/content-md-schema.md。本文内RSBと明示的に参照する表・手順を機械的仕様の正本とする。"
source_extraction_status: "VERIFIED（対応Sourceの記録。今回のPDF直接再照合を示さない）"
unresolved_issues: ["宝石1〜60個という原典記録の数量ダイスは新設しない。", "索引が参照する過去のID・配置・個別分類の決定記録は現リポジトリで未確認（NOT VERIFIED）。現行IDと既定採用方針を用い、欠落記録は復元していない。"]
editorial_decisions: ["inventoryのoptional_ruleは空欄。通常の財宝手順としてfalseを用いる。原典内の任意の選択を必須手順へ変えない。", "機械的データを抽出してRSBを作成し、本文は利用目的から独立起草した。原典の例示は転載・翻案しない。", "地図の抽選結果はRL-TRS-003を正本として参照し、同じ表の重複を避ける。原典の複数地図を準備する助言は必須処理にしない。", "原典X49の守護者目安は第5〜6階層以上だが、参照先X55の表見出しは第4〜5・第6〜7階層で一致しない。この不一致を誤記として修正せず、固定対応を設けない。不存在の表へのリンクは置かない。"]
terminology_notes: "再構築済み docs/glossary.csv と docs/glossary.md を参照。GM・セーブ表記および個別決定の対象表記を優先する。他の説明用表記・品名の個別承認はNOT VERIFIEDであり、用語集掲載を正式承認とは扱わない。"
gm_guidance_basis: "掲載範囲を確認できる承認済みRoT独自GM裁定がないため、gm-guidance節は設けない。原典にあるGMの選択権は必須処理と区別する。"
verification_scope: "生成時の検証範囲に加え、今回の明示的オーナー指示、TRS決定記録、既存CBTのRSBと関連正式仕様、前工程で直接照合済みの原典調査記録を用いて修正。今回はPDFの再入力を行わない。表の不変性・YAML・RSB・本文・リンクを検証する。別担当の独立監査は未実施。"
adopted_rot_specifications: ["docs/decisions/2026-11-02-trs-mechanics.md：D-TRS-06"]
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] 財宝地図の準備と利用

| 項目 | 内容 |
| --- | --- |
| 準備する者 | GM。冒険前に地図と、その地図が示す財宝を用意する。 |
| 行き先 | Basicはダンジョン内の財宝の場所。Expertはダンジョンまたは野外での経路も扱う。 |
| 内容の決定 | 地図の抽選結果は [魔法アイテムのランダム生成（RL-TRS-003）](rl-trs-003.md) のBasic・Expert巻物表を参照する。総額が指定されている場合、同額になる財宝の構成をGMが選べる。 |
| 読解 | 地図を読み解く必要がある場合もあり、<span class="spell-name">リード・ランゲージズ</span> が要ることもある。 |
| 防護 | 財宝をどう隠し、何に守らせるかをGMが冒険の前に決める。守護者表への固定対応は設けない。 |
| 利用者 | 一般に誰でも利用できる。呪文巻物のクラス制限を財宝地図へ一律に適用しない。 |

<!-- section: rules -->

## 基本ルール

財宝地図が見つかる冒険では、GMは地図そのものと到達先の財宝を事前に準備する。宝の地図には、ダンジョン内の場所を指すもの（Basic）と、野外へ向かう経路を記したもの（Expert）がある。価値が指定されている場合、その総額に相当する財宝をGMが構成できる。

地図が見つかっても、そのまま財宝が手に入るわけではない。地図の内容を読み解く必要がある場合もあり、<span class="spell-name">リード・ランゲージズ</span>が要ることもある。GMは冒険の前に、財宝をどう隠し、何に守らせるかを決めておく。守護者の選び方に、決まった表との対応は設けない。

抽選で決める地図の結果はRL-TRS-003にまとめている。地図の読解を魔術系の呪文巻物と同じクラス制限へ変更せず、必要に応じて読解のための魔法を扱う。
