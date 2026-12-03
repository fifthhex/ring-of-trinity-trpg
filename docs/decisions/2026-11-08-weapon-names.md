# 決定記録：武器名のカタカナ表記とジャヴェリン

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-08 |
| 決定者 | プロジェクトオーナー |
| 対象 | B/XのJavelinの日本語表記と、漢字で書かれていた武器名の表記 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-08、ISS-000049の表記候補に対する回答「ジャヴェリンとする」「投げ槍も、ジャヴェリンかスピアか別のものなのかわからないので、カタカナ表記にしてください」「剣、斧、槍、弓、弩、刀など、漢字表記のものはカタカナ表記にしてください」） |

## 決定内容

武器名は、原典の英語名をカタカナで書く。漢字の武器名は、どの武器を指すのかが分かりにくいため使わない。Javelinはジャヴェリンとする。

カタカナの形は、`docs/glossary/glossary-rules.md`のオーナー指定（v音は「ヴ」、2語以上に由来する語は中黒でつなぐ）と、原稿で既に使われている武器名に合わせた。

2語以上の英単語からなる語は、オーナーが例外として指定した語を除き、中黒でつなぐ（2026-11-08のオーナーの指示）。中黒を省いていたショートボウ・ロングボウも、この規則に合わせて改めた。

| 英語 | 修正前 | 正式な日本語表記 |
| --- | --- | --- |
| Javelin | ジャベリン | ジャヴェリン |
| Sword、Normal Sword | 剣 | ソード |
| Two-handed Sword | 両手剣 | トゥー・ハンデッド・ソード |
| Arrow | 矢 | アロー |
| Bow | 弓 | ボウ |
| Short Bow | ショートボウ | ショート・ボウ |
| Long Bow | ロングボウ | ロング・ボウ |
| Axe（投擲） | 投げ斧 | アックス（投擲） |
| Spear（投擲） | 投げ槍 | スピア（投擲） |
| Lance | 騎乗槍 | ランス |

承認範囲は、上表の英語と日本語表記の対応、およびその表記である。

ランスを使う突撃の規則名は、武器名に合わせて「騎乗槍突撃」から「ランス突撃」へ改めた。突撃の条件と効果は変更しない。

表記だけの決定である。価格、ダメージ、射程、両手使用、使用制限、その他のゲーム上の効果は変更しない。

## 原典上の事実

購入者情報を含む透かし行を除いたローカル抽出で、次の用法を確認した。原典の文章は本記録に転載しない。

- Expert X9（PDF 11）の武器価格表と、PDF 27の武器別ダメージ表は、どちらもJavelinを挙げる。RL-EQP-002とRL-CBT-018は同じ武器を扱う。
- Basic B27（PDF 29）の射程表は、投擲する武器をAxe、Dagger、Spear等と書く。Hand Axeの名は使わない。
- Expertの荷重表は、弓と矢を「Bow + 20 arrows」とまとめて挙げる。

## 適用対象

次の原稿で、武器名をカタカナへそろえた。

- `content/ja/rules/adv/rl-adv-003.md`
- `content/ja/rules/cam/rl-cam-008.md`
- `content/ja/rules/cbt/rl-cbt-013.md`、`rl-cbt-018.md`、`rl-cbt-024.md`
- `content/ja/rules/cls/rl-cls-001.md`、`rl-cls-002.md`
- `content/ja/rules/dmg/rl-dmg-003.md`、`rl-dmg-007.md`
- `content/ja/rules/eqp/rl-eqp-001.md`、`rl-eqp-002.md`、`rl-eqp-003.md`
- `content/ja/rules/mon/rl-mon-005.md`
- `content/ja/rules/spl/rl-spl-009.md`
- `content/ja/rules/trs/rl-trs-001.md`、`rl-trs-003.md`、`rl-trs-010.md`
- `docs/bx-index/inventory.csv`

武器名を中黒で並べていた一覧は、武器名の中の中黒と区別するため読点で区切った。

`docs/glossary.csv`の`meaning`・`rationale`列にあった漢字の武器名も、同じ表記へ改めた。`ja`・`id`・`status`は変更しない。単独の武器名は用語集に項目がない。新規候補の採番方式が未決定のため（`docs/glossary/glossary-change-management.md`）、CSVへの登録を保留する。

## 適用しないもの

- 兵種名（弓兵、弩兵、長弓兵、騎乗弓兵、騎乗弩兵）は武器名ではないため、本決定の対象外とする。
- 矢筒、矢狭間、鏃、木槌等の、武器ではない道具・建築・部品の名は対象外とする。
- 鎧・盾等の防具の名は対象外とする。
- 過去の決定記録と監査記録は書き換えない。

## 今後の扱い

本決定は用語の一括承認ではない。上表以外の用語の承認状態を変更しない。

単独の武器名は、採番方式が決まった後に、本決定の表記でCSVへ登録する。

## 関連資料

- `docs/glossary/glossary-rules.md`
- `docs/japanese-writing-guide.md`
- `docs/glossary/glossary-change-management.md`
