# 決定記録：StrongholdとCastleの日本語表記

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-08 |
| 決定者 | プロジェクトオーナー |
| 対象 | B/XのStronghold（T0605）とCastleの日本語表記、および城・塔・隠れ家をまとめて指す箇所の書き方 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-08、ISS-000040の対照表と判断候補に対する回答「Strongholdの正式訳語を要塞とする」「Castleを城と訳す」、および使い分けの選択肢に対する回答「Bとする」） |

## 決定内容

| ID | 英語 | 意味 | 正式な日本語表記 |
| --- | --- | --- | --- |
| T0605 | Stronghold | 高レベルのキャラクターが建てる防備した本拠 | 要塞 |
| 未採番 | Castle | 人間の城主が建てる、または保有する城 | 城 |

承認範囲は、上表の各項目と正式な日本語表記の対応、およびその表記である。CSVのほかの列や出典確認の正確さは承認の対象に含めない。

要塞は、原典でstrongholdと書かれている箇所の訳として用いる。原典は、デミヒューマンのクラスの本拠をstrongholdと呼び、人間の城（castle）、シーフの隠れ家（hideout）と区別する。一方、strongholdを防備した建造物の総称としても使う。

城・塔・隠れ家等をまとめて指す見出しや説明には、要塞を用いず、一般語の「拠点」を用いる。シーフは城や要塞を造れないため、総称に要塞を使うと記述が食い違うからである。

原典の「castle or stronghold」は「城または要塞」と書く。漢字の語を中黒でつながない。

## 変更理由

用語集CSVはT0605を要塞とするが、原稿には要塞の語がなかった。原稿は、Strongholdに一般語の「拠点」を、Castleに「城」と「城塞」を混在して使っていた。

T0605の要塞は、2026-10-27のF-2 OWNER REVIEW BATCH 02（`docs/glossary/f2-owner-review-batch-02.md`）でオーナー指定として記録されていたが、`docs/decisions/`に承認記録がなかった。本決定でその表記を正式に承認する。

表記だけの決定である。建設条件、領地運営、費用、レベル要件、その他のゲーム上の効果は変更しない。

## 原典上の事実

購入者情報を含む透かし行を除いたローカル抽出で、Expert Rulebookの次の用法を確認した。原典の文章は本記録に転載しない。

- X5は、人間（シーフを除く）、シーフ、デミヒューマンのクラスが建てる本拠を、それぞれcastle、hideout、strongholdと呼び分ける。
- 巻末の用語集は、strongholdを防備した建造物とし、castleもその一種とする。
- クレリックの建設権利、傭兵の守備対象、巡回範囲の基点は「castle or stronghold」と書かれる。ファイターはcastle、マジック・ユーザーはtower、シーフはhideoutを建てる。
- 城との遭遇の章はcastleを用い、デミヒューマンの本拠だけをstrongholdと書く。

## 適用対象

`docs/glossary.csv`のT0605は、`ja`が既に要塞であり、変更しない。Castleは用語集に項目がない。新規候補の採番方式が未決定のため（`docs/glossary/glossary-change-management.md`）、CSVへの登録を保留する。

次の原稿と索引で、Castleを城へ、Strongholdを要塞へ、総称を拠点へそろえた。

- `content/ja/rules/cam/rl-cam-004.md`、`rl-cam-007.md`〜`rl-cam-012.md`、`rl-cam-014.md`
- `content/ja/rules/cls/rl-cls-002.md`、`rl-cls-012.md`
- `content/ja/rules/dmg/rl-dmg-012.md`、`rl-dmg-013.md`
- `docs/bx-index/inventory.csv`

プロジェクト文書では、英語版の「stronghold construction」にあたる計画上の機能名を、オーナーの指示（2026-11-08、「要塞を使って要塞建設にする」）により要塞建設と書く。

- `AGENTS.ja.md`（第1節の目標、第6節のv3の範囲）
- `README.md`（完全版の説明と版の表）

## 適用しないもの

- 冒険の本拠地（RL-DMG-009）や領地の保有（RL-CAM-013）等、一般語として「拠点」を使う箇所には適用しない。該当するかどうかは、箇所ごとに文脈で確認する。
- T0258（Instant Fortress）は別の項目であり、本決定の対象外とする。
- Hideout（隠れ家）とTower（塔）の表記は本決定の対象外とする。
- 過去の決定記録は書き換えない。

## 今後の扱い

本決定は用語の一括承認ではない。上表以外の用語の承認状態を変更しない。

Castleは、採番方式が決まった後に、本決定の表記でCSVへ登録する。

## 関連資料

- `docs/japanese-writing-guide.md`
- `docs/glossary/glossary-change-management.md`
- `docs/glossary/f2-owner-review-batch-02.md`
