# 決定記録：T0539 Game Masterの英語見出しと出典

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 記録作成日 | 2026-10-26 |
| 決定日（承認日） | 未確認。英語見出しの変更は、2026-10-25〜26の来歴監査Stage 1の是正作業で、確定済みの事項として正本に反映された。出典・意味欄の扱いは、同じ作業で未解決として報告された後にオーナーが決定した。どちらも正確な承認日は、利用できる記録からは確認できない |
| 決定者 | プロジェクトオーナー |
| 対象 | 用語集T0539の英語見出し・英語略語・出典・意味欄 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（Stage 1の是正作業の指示）。経緯はGit管理外の監査成果物に記録されている |
| 正本への反映 | 完了（`docs/glossary.csv`、生成済みの`docs/glossary.md`） |

## 決定内容

| 項目 | 変更前 | 変更後 |
| --- | --- | --- |
| 英語見出し（`en`） | Dungeon Master | Game Master |
| 英語略語（`en_alt`） | DM | GM |
| 日本語（`ja`） | ゲーム・マスター | ゲーム・マスター（変更なし） |
| 出典（`source`） | `B/X-Basic` | `SRD5.2.1:Playing the Game` |
| 意味欄（`meaning`） | `B/X-Basic／rule：原典固有の定義・処理` | `SRD5.2.1:Playing the Game／rule：ゲームを進行する役割。場面を描写し、行動の解決と判定の目標値を決め、NPCを演じる` |

`status`は`draft`のまま、`review`・`flag`・`objection`も変更していない。

## 原典上の事実

ページ番号は、`references/srd/DND_5e_SRD_CC_v5.2.1.pdf`のページ下部に印刷された番号である。確認した3ページでは、PDFのページ番号（1ページ目を1とする）と一致した。

- p.5（Playing the Game／Rhythm of Play）：手順の第1段階を「The Game Master Describes a Scene.」とし、続く文から「GM」と略記する。
- p.5：戦闘外では、GMが各キャラクターの行動の機会を保証し、その解決方法を決める。続く段階で、GMが行動の結果を語る。
- p.6：「The Game Master determines target numbers」とあり、GMが判定の目標値を決め、成否をプレイヤーに伝える。
- p.10：社会的な交流では、Game Masterが、参加しているノンプレイヤー・キャラクターの役を担う。
- SRD 5.2.1には、「Dungeon Master」の語は出現しない。
- B/Xは、ゲーム進行役をDungeon Master（略語DM）と呼ぶ。監査記録はBasic B3・B14、Expert X51などを出現箇所として記録している。B/Xには「Game Master」の語はない。

## オーナーの編集判断

1. RoTの英語見出しには、Game Masterを採用する。
2. 英語略語には、GMを採用する。
3. 日本語表記は、ゲーム・マスターを維持する。
4. 出典は、`SRD5.2.1:Playing the Game`とする。
5. 意味欄は、SRD 5.2.1が説明するGMの役割（場面の描写、行動の解決、判定の目標値の決定、NPCの役）に基づく記述とする。
6. DMは、現在の`en_alt`に再登録しない。

この判断は、ゲーム進行役を表す英語の名称と、その出典の選択である。B/XのDungeon Masterが担う機能や、B/Xに基づくRoTのゲーム進行手順を削除・変更するものではない。

## 今後の扱い

- T0539の上記の確定値を維持する。
- 本決定を、B/X由来のゲーム進行手順（反応判定、士気判定、ワンダリング・モンスターなど）を変更する根拠として扱わない。
- 本決定を、B/Xの用語をSRDの用語へ一般的に置き換える規則として扱わない。他の用語の英語見出しは、個別に判断する。
- 来歴監査Stage 1の監査記録では、T0539は是正済みである。当初の指摘は履歴として保持されている。
- 本決定は、来歴監査で`NOT_VERIFIED`のまま保留した26件（`docs/glossary/glossary-report.md`の「来歴監査Stage 1の保留項目」）とは別の問題である。

## 関連資料

- `docs/glossary.csv`（T0539）
- `docs/glossary/glossary-report.md`
- 原典：`references/srd/DND_5e_SRD_CC_v5.2.1.pdf`（pp.5、6、10）
