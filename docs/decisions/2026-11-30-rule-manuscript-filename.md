# 決定記録：一般ルール原稿のファイル名

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-30 |
| 決定者 | プロジェクトオーナー |
| 対象 | 一般ルールのManuscript MD（`manuscripts/ja/rule/`）のファイル名 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-30。「ms-rule-にオーナー判断で変える」、スクリプトの変更、`rule`以下136本すべての変更、パスの修正を指示） |

## 決定内容

1. **ファイル名：** 一般ルール原稿のファイル名は、`ms-rule-`に原稿IDの6桁の番号を付けたものとする。
   - 例：`MS-RUL-000001` → `manuscripts/ja/rule/ms-rule-000001.md`
   - 従来の「IDの小文字形」（`ms-rul-000001.md`）は使わない。
2. **原稿ID：** Frontmatterの`id`は`MS-RUL-`＋6桁のまま変えない。採番の規定（M05-D01）も変えない。
3. **既存原稿：** `manuscripts/ja/rule/`の136本をすべて新しい名前に改めた。原稿の内容は変えていない。

## 適用範囲と制限

- 個別呪文・個別モンスター（`ms-spell-<slug>`・`ms-monster-<slug>`）の配置と識別子は変えない。
- 使われていない`MS-SPL`・`MS-MON`＋6桁の予約のファイル名は、IDの小文字形のままとする。`ms-spell-`・`ms-monster-`のslug形式と区別できなくなるためである。
- 採番のためにGit履歴を読む処理は、旧名`ms-rul-NNNNNN.md`の過去の版も引き続き読み、IDとの一致を確かめる。
- これより前の決定記録にある原稿のパスは、同日のオーナーの指示により新しい名前に改めた。パス以外の記載は変えていない。
- Issue記録にある旧名のパスは変更しない。原稿IDで対応する新しいファイルを特定できる。
- ゲームの機械的仕様、原稿の本文、工程状態を変えるものではない。

## 仕様への反映

- `docs/specifications/manuscript-md-schema.md`：§4
- `docs/specifications/rule-id-policy.md`：§7
- `scripts/manuscript/`：`document.mjs`（`manuscriptFileStem`）、`engine.mjs`、`identity.mjs`、`workflow.mjs`、テスト
