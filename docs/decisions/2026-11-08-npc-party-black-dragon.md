# 決定記録：NPC PartyとBlack Dragonの日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-08 |
| 決定者 | プロジェクトオーナー |
| 対象 | B/XのNPC Party（T0803）とBlack Dragon（T0755）の日本語表記 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-08、ISS-000056の候補に対する回答「NPC PartyはNPCパーティ」「Black Dragonはブラック・ドラゴン」） |

## 決定内容

| ID | 英語 | 意味 | 正式な日本語表記 |
| --- | --- | --- | --- |
| T0803 | NPC Party | B/XのNPCの一行 | NPCパーティ |
| T0755 | Black Dragon | B/Xのモンスター | ブラック・ドラゴン |

承認範囲は、上表の各IDと正式な日本語表記の対応、およびその表記である。CSVのほかの列や出典確認の正確さは承認の対象に含めない。

NPC Partyは、語末に長音符を付けない。Black Dragonは、色を説明する言い換え（黒いドラゴン等）を使わず、モンスター名として書く。

表記だけの決定である。ドラゴンのブレス、NPCとの遭遇、NPCパーティの生成、その他のゲーム上の効果は変更しない。

## 原典上の事実

購入者情報を含む透かし行を除いたローカル抽出で、次の用法を確認した。原典の文章は本記録に転載しない。

- RL-MON-006の酸のブレスの記述は、Basic B30（PDF 32）のblack dragonの酸のブレスに対応し、モンスターのBlack Dragonを指す。
- RL-DMG-007・008の題名は、Basic B52・Expert X53の「Creating an NPC Party」に対応する。モンスター項目（Basic B40）と野外遭遇表のNPC Partyと同じ語である。

## 適用対象

`docs/glossary.csv`のT0803は、`ja`をNPCパーティーからNPCパーティへ改めた。T0755は、`ja`が既にブラック・ドラゴンであり、変更しない。両IDとも`id`・`status`・その他の列は変更しない。

次の原稿で表記をそろえた。

- `content/ja/rules/dmg/rl-dmg-006.md`、`rl-dmg-011.md`（NPCパーティー→NPCパーティ）
- `content/ja/rules/mon/rl-mon-006.md`（黒いドラゴン→ブラック・ドラゴン）

`content/ja/rules/dmg/rl-dmg-007.md`・`rl-dmg-008.md`の題名と`docs/bx-index/inventory.csv`は既にNPCパーティであり、変更しない。

## 適用しないもの

- PCの一行等を指す一般語の「パーティ」には、本決定を広げない。
- SRD 5.2.1のBlack Dragon Wyrmling（T1415）等、別の項目は対象外とする。
- 過去の決定記録と監査記録（`docs/glossary/glossary-report.md`等）は書き換えない。

## 今後の扱い

本決定は用語の一括承認ではない。上表以外の用語の承認状態を変更しない。

## 関連資料

- `docs/glossary/glossary-rules.md`
- `docs/glossary/glossary-change-management.md`
