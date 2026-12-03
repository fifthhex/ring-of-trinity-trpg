# 決定記録：T0613 PetrificationとT0961 Ring of Protectionの出典

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-10-26 |
| 決定者 | プロジェクトオーナー |
| 対象 | 用語集のT0613 Petrification、T0961 Ring of Protectionの`source`欄（B/XのBasicとExpertのどちらを出典とするか） |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | 2026-10-26のオーナーによる明示的な指示（用語集来歴監査Stage 1の是正作業で、2件の出典を指定） |

## 概要

来歴監査Stage 1の是正・再監査で、2件の出典欄は、BasicとExpertのどちらを定義元とするかを原典の記述だけでは決められないとして報告された。オーナーは原典の確認結果を踏まえ、次のとおり出典を定めた。

| ID | 英語 | 日本語 | 採用したsource | 変更前のsource |
| --- | --- | --- | --- | --- |
| T0613 | Petrification | 石化 | `B/X-Expert` | `B/X-Basic` |
| T0961 | Ring of Protection | リング・オヴ・プロテクション | `B/X-Basic` | `B/X-Expert` |

この決定は出典欄の冊の選択であり、訳語・意味の区別・ゲームルールを新たに定めるものではない。

## T0613 Petrification

### 原典で確認できた事実

Basic：

- B26：セービング・スローの区分に「Paralysis or Turn to Stone」がある。
- B39：メデューサの説明に動詞形「petrify」が出る。
- B54：モンスター表の凡例に「petrification」が出る。

Expert：

- X27：モンスターの特殊攻撃を列挙する箇所に「petrification (turn to stone)」とあり、名詞petrificationとturn to stoneが対応づけられている。
- X27に、Petrificationを単独で定義する段落はない。
- X28（バシリスク）、X29（コカトリス）、X33（ゴーゴン）などで、石化が特殊攻撃として扱われている。

### オーナー決定

`source`は`B/X-Expert`とする。Expert X27が、規則本文の中で名詞petrificationとturn to stoneの対応を示しているためである。

- Basicに石化の概念がないという判断ではない。Basicにも、上記の区分・記述がある。
- X27はPetrificationの専用の定義ではない。この採用は、原典の確認を踏まえた編集上の出典選択である。
- 英語の一般語petrificationが「石化」を意味することと、出典欄にB/Xのどちらの冊を採用するかは、別の問題である。

## T0961 Ring of Protection

### 原典で確認できた事実

Basic：

- B49：指輪「Protection +1」の説明がある。着用者のアーマー・クラスを1改善し、すべてのセービング・スローに+1のボーナスを与える。
- B49の見出しは「Protection +1」であり、「Ring of Protection」という完全に一致する名称は記載されていない。

Expert：

- X24：セービング・スローの説明に「ring of protection +1」という呼称がある。
- X44：指輪の表で「(Protection +1)」が括弧付きで示され、Basicで説明済みの品目として扱われている。
- X44とX49には、別の指輪「Protection +1, 5' radius」がある。

### オーナー決定

T0961 Ring of Protectionは、Basic B49で説明される「Protection +1」の指輪に対応する項目として扱う。`source`は`B/X-Basic`とする。

- 「Ring of Protection」という名称とBasic B49の品目との対応は、Expert X24の呼称とX44の扱いを踏まえた編集上の判断である。Basicに同じ名称があるという判断ではない。
- Expertは名称が出る冊ではあるが、品目の説明はBasicにあるため、出典として採用しない。

### T1009との区別

T1009「Ring of Protection +1, 5' radius」は、効果範囲を持つ別の指輪であり、別項目として維持する。本決定でT1009は変更しない。

## 正本への反映

`docs/glossary.csv`への反映は完了しており、`docs/glossary.md`も正本から生成済みである。

| ID | 反映内容 |
| --- | --- |
| T0613 | `source`と`meaning`の接頭辞をB/X-Basic→B/X-Expert。`meaning`は「B/X-Expert／condition：B/Xの石化」 |
| T0961 | `source`と`meaning`の接頭辞をB/X-Expert→B/X-Basic。`meaning`を、着用者のACとセービング・スローを1改善する魔法の指輪（Protection +1）を指す記述に変更 |

ID、英語、日本語、`status`、`review`、`flag`、`objection`は変更していない。

## 今後の扱い

- 将来の再監査では、この2件の出典を、次の基準で判断したものとして扱う。
  - T0613：規則本文で名詞と意味の対応を示す箇所がある冊。ただし専用の定義段落ではない。
  - T0961：品目の説明本文がある冊。名称の対応はExpertの記述に基づく。
- 同じ基準で判断が分かれる新しい根拠が見つかった場合は、出典欄を変更する前にオーナー判断を求める。
- 本決定は、来歴監査で`NOT_VERIFIED`のまま保留した26件（`docs/glossary/glossary-report.md`の「来歴監査Stage 1の保留項目」）とは別の問題である。26件の扱いは変わらない。

## 関連資料

- `docs/glossary.csv`（T0613、T0961、T1009）
- `docs/glossary/glossary-report.md`
- 原典：`references/bx/bx.pdf`（B26、B39、B49、B54、X24、X27、X44、X49）
