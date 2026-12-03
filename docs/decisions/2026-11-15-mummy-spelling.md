# 決定記録：Mummyの日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-15 |
| 決定者 | プロジェクトオーナー |
| 対象 | Mummyの日本語表記（T0905、T1540） |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（「ミイラではなく、マミィだろ？ glossaryに追加しておいて。」に続き、表記の確認に対して「マミー」と回答） |

## 決定内容

| ID | 英語 | 出典 | 正式な日本語表記 | 使用しない表記 |
| --- | --- | --- | --- | --- |
| T0905 | Mummy | B/X-Expert | マミー | ミイラ |
| T1540 | Mummy | SRD5.2.1:Monsters | マミー | ミイラ |

モンスター名としてのMummyを「ミイラ」と訳さない。

## 変更理由

オーナーによる表記方針の決定である。CSVの`ja`はすでに「マミー」であり、本文の一部に残っていた「ミイラ」を正式表記にそろえる。表記だけの変更であり、油・聖水・アンデッド退散などのメカニクスは変更しない。

## 原典上の事実

Expert X25（PDF 27）のOilの段落は、炎で傷つく一部のアンデッドの例としてmummiesを挙げる。Basic B26の同じ段落には挙げられていない。2026-11-15に、購入者透かし行を除いた原典テキストで確認した。

## 適用対象

- `docs/glossary.csv`のT0905・T1540（`forbidden`に「ミイラ」を追加）と、そこから生成した`docs/glossary.md`
- `content/ja/rules/cbt/rl-cbt-020.md`、`rl-cbt-021.md`、`rl-cbt-025.md`、`content/ja/rules/cls/rl-cls-003.md`
- `manuscripts/ja/rule/ms-rule-000013.md`、`ms-rule-000014.md`、`ms-rule-000017.md`
- `docs/bx-index/inventory.csv`、`docs/bx-index/source-differences.csv`

## 適用しないもの

- 過去の決定記録は、`docs/glossary/glossary-change-management.md`第4.8節に従い書き換えない。
- `docs/issues/`の既存Issueと、非公開のB/X Source Markdownは変更していない。これらに旧表記が残っていても、正式表記の根拠にはならない。

## 今後の扱い

本決定は用語の一括承認ではない。T1541（Mummy Lord、マミー・ロード）を含む他の用語の承認状態、およびCSVの`status`を変更しない。
