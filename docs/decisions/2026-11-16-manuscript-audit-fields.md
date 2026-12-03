# 決定記録：Manuscript MDの独立意味監査をFrontmatterで記録する

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-16 |
| 決定者 | プロジェクトオーナー |
| 対象 | Manuscript MDの独立意味監査（`editorial.rsb_review`）の記録方法 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-16。「manuscript mdと一対一のJSONファイル作るなんてことはしないでよい」「監査日時、監査担当エージェント名、監査ステータスの三つを足せばよい」、修正の指示） |
| 旧決定との関係 | M05-D06（2026-11-13。監査結果をJSONで保存し、閲覧用MarkdownをJSONから生成する）のうち、独立意味監査の記録方法を改める |

## 決定内容

Manuscript MDの独立意味監査の結果は、原稿ごとの監査JSONを作らず、原稿のFrontmatterの`editorial.rsb_review`に次の3つで記録する。

| キー | 内容 |
| --- | --- |
| `status` | 監査の状態。`pending`・`done`・`needs_owner`（既存の値） |
| `audited_at` | 監査日時。UTCで`YYYY-MM-DDThh:mmZ`（秒は任意） |
| `auditor` | 監査を担当したエージェントの名前（確認できればモデル名を含める） |

`status`が`done`のときは、`audited_at`と`auditor`を必須とする。`record`は既存原稿との互換のために残し、`null`のままとする。

監査の後に原稿や出典が変わったかは、Gitで確かめる。たとえば`git log --since=<audited_at> -- <原稿> <出典Content MD>`で、監査日時より後の変更を調べる。変更があれば、その監査は現在の版に当てはまらないものとして扱い、変更箇所を再監査する。

## 判断の経緯

- Manuscript MDは、これからオーナーが手を入れる頻度が上がる工程である。原稿ごとに監査JSONと指紋を持つと、手を入れるたびに記録との不一致が生じ、管理の手間が増える。
- 原稿ごとに1対1のJSONを作ることは、AGENTS.md第2A節が避けるよう求める並行の記録にあたる。日時と担当者があれば、Git履歴と組み合わせて監査後の変更を確かめられる。

## 適用

- `docs/specifications/manuscript-md-schema.md`の§7.1・§15・§17・§23.1・§23.2・§25・§26.1の該当箇所を改める。
- `scripts/manuscript/engine.mjs`の検証を改め、`rsb_review`が`done`のときに`audited_at`と`auditor`を求める。`record`の必須は外す。
- 監査指示の案`prompts/manuscript-independent-audit.md`を、この記録方法に合わせる。

## 適用しないもの

- `reference_review`と`publication_review`の記録方法は変えない。
- 既存の136件の原稿は書き換えない。`audited_at`と`auditor`は、監査を行った原稿にだけ加える。
- 監査の項目、独立性、出版承認との区別は変えない。この記録方法の変更は、監査の合格や出版承認を意味しない。
- 過去の決定記録は書き換えない。
