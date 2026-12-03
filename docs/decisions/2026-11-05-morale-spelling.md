# 決定記録：Moraleの日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-05 |
| 決定者 | プロジェクトオーナー |
| 対象 | Morale・Morale Checkの日本語表記（T0557、T0558） |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（「リポジトリ全体で、士気ではなく、モラールにして」） |

## 決定内容

| ID | 英語 | 正式な日本語表記 | 使用しない表記 |
| --- | --- | --- | --- |
| T0557 | Morale | モラール | 士気 |
| T0558 | Morale Check | モラール判定 | 士気判定 |

「士気」を含む複合語（モラール値、モラール表など）にも同じ表記を用いる。

## 変更理由

オーナーによる表記方針の決定である。表記だけの変更であり、判定処理・数値・選択ルールとしての扱いなどのメカニクスは変更しない。

## 原典上の事実

CSVの`source`はいずれも`B/X-Basic`である。`docs/bx-index/inventory.csv`は、モラール判定（RL-CBT-028）の出典をB27とX26としている。今回の決定にあたって原典PDFとの再照合は行っていない。

## 適用対象

- `docs/glossary.csv`のT0557・T0558（`meaning`、`ja`、`rationale`の読み、`forbidden`）と、そこから生成した`docs/glossary.md`
- `content/ja/rules/`の該当原稿
- `docs/bx-index/inventory.csv`、`docs/bx-index/source-differences.csv`
- `README.md`、`AGENTS.ja.md`

## 適用しないもの

- 過去の決定記録（`docs/decisions/2026-10-26-game-master-terminology.md`、`docs/decisions/2026-11-02-cam-mechanics.md`）は、`docs/glossary/glossary-change-management.md`第4.8節に従い、当時の記録として本文を書き換えない。
- `docs/issues/`の既存Issueと、非公開のB/X Source Markdownは本決定の適用作業で変更していない。これらに旧表記が残っていても、正式表記の根拠にはならない。

## 今後の扱い

本決定は用語の一括承認ではない。T0557・T0558以外の用語の承認状態、およびCSVの`status`を変更しない。
