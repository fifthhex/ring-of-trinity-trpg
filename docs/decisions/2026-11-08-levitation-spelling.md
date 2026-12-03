# 決定記録：Levitationの日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-08 |
| 決定者 | プロジェクトオーナー |
| 対象 | Levitationを含む魔法のアイテム名の日本語表記 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | ISS-000058のUser commentにあるオーナーの指示（Levitationの日本語表記を「レヴィテーション」に統一する方針を、オーナー承認事項として扱い、T0954を含む対象IDの承認範囲を決定記録に明記する） |

## 決定内容

Levitationの日本語表記は、レヴィテーションとする。

| ID | 英語 | 正式な日本語表記 | 承認の状況 |
| --- | --- | --- | --- |
| T0954 | Potion of Levitation | ポーション・オヴ・レヴィテーション | 本決定で承認 |
| T0175 | Boots of Levitation（SRD 5.2.1） | ブーツ・オヴ・レヴィテーション | `docs/decisions/2026-10-26-glossary-spelling-40-ids.md`で承認済み。本決定でも確認 |
| T1032 | Boots of Levitation（B/X） | ブーツ・オヴ・レヴィテーション | 同上 |

承認範囲は、上表の各IDと正式な日本語表記の対応、およびその表記である。CSVのほかの列や出典確認の正確さは承認の対象に含めない。

表記だけの決定である。アイテムの効果、抽選の確率、その他のゲーム上の効果は変更しない。

## 変更理由

同じ英語Levitationが、ポーションではレヴィテイション、ブーツではレヴィテーションと書かれていた。T0954は、2026-10-26の決定で対象外とされていた。

## 適用対象

- `docs/glossary.csv`のT0954の`ja`を改め、`docs/glossary.md`を再生成した。`id`・`status`・`forbidden`・その他の列は変更しない。T0175・T1032は既に一致している。
- `content/ja/rules/trs/rl-trs-003.md`の抽選表の2行

作業は個別の編集で行った。`scripts/replace_terms.py --write`は使わず、自動一括置換機能は再有効化していない。

## 適用しないもの

- レヴィテイト（T0661・T1244）は英語が別の語（Levitate）であり、変更しない。
- 他のイションで終わる語（Cancellation等）の表記は、本決定の対象外とする。
- 過去の決定記録と監査記録は書き換えない。

## 関連資料

- `docs/decisions/2026-10-26-glossary-spelling-40-ids.md`
- `docs/glossary/glossary-change-management.md`
