# 決定記録：-ationで終わる語の日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-08 |
| 決定者 | プロジェクトオーナー |
| 対象 | 用語集に残っていた「〜イション」の形の8項目 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-08、Levitationと同じように「〜ーション」にそろえる候補の一覧に対する回答「全部修正してください」） |

## 決定内容

| ID | 英語 | 修正前 | 正式な日本語表記 |
| --- | --- | --- | --- |
| T0969 | Rod of Cancellation | ロッド・オヴ・キャンセレイション | ロッド・オヴ・キャンセレーション |
| T0966 | Wand of Paralyzation | ワンド・オヴ・パラライゼイション | ワンド・オヴ・パラライゼーション |
| T1029 | Wand of Negation | ワンド・オヴ・ネゲイション | ワンド・オヴ・ネゲーション |
| T0361 | Sphere of Annihilation | スフィア・オヴ・アナイアレイション | スフィア・オヴ・アナイアレーション |
| T1128 | Creation | クリエイション | クリエーション |
| T1147 | Divination | ディヴィネイション | ディヴィネーション |
| T1295 | Prestidigitation | プレスティディジテイション | プレスティディジテーション |
| T1364 | Teleportation Circle | テレポーテイション・サークル | テレポーテーション・サークル |

承認範囲は、上表の各IDと正式な日本語表記の対応、およびその表記である。CSVのほかの列や出典確認の正確さは承認の対象に含めない。

表記だけの決定である。アイテムや呪文の効果、その他のゲーム上の効果は変更しない。

T1364は`docs/decisions/2026-10-26-glossary-spelling-40-ids.md`で対象外とされていた。本決定はその記録を書き換えず、新しい指示としてT1364を対象に含める。

## 適用対象

- `docs/glossary.csv`の上表の8項目の`ja`を改め、`docs/glossary.md`を再生成した。`id`・`status`・`forbidden`・その他の列は変更しない。
- `content/ja/rules/trs/rl-trs-003.md`、`content/ja/rules/trs/rl-trs-008.md`

作業は項目を指定した編集で行った。`scripts/replace_terms.py --write`は使わず、自動一括置換機能は再有効化していない。

## 適用しないもの

- Createなど、英語が別の語である項目は対象外とする。
- 過去の決定記録と監査記録は書き換えない。

## 関連資料

- `docs/decisions/2026-11-08-levitation-spelling.md`
- `docs/glossary/glossary-change-management.md`
