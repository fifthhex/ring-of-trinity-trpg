# 決定記録：モンスターの[RoT]のタイプ（146種）

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-28 |
| 決定者 | プロジェクトオーナー |
| 対象 | `content/ja/monster/`と`manuscripts/ja/monster/`の100ファイル（146種） |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-28、Claude Codeとの会話）。オーナーが示した分類のリストをClaude CodeがB/XのSourceの記述と照合し、オーナーが個別の扱い、名前、書く場所を決めた |

## 決定の性質

- B/Xには、モンスターを種類ごとに分ける仕組みがない。B/Xに分類として明記されているのはアンデッドだけである。
- この分類は、AC9 D&D Creature Catalogueのモンスターの分類を参照した。オーナーは、この分類がB/Xのモンスターの分類に適していると判断した。
- Rules Cyclopediaの分類は使わなかった。グール以外のアンデッドにエンチャンテッドが付いているなど、RoT側で独自の判断が必要になるためである。
- この分類は、オーナーが示したリストによる。Claude Codeが照合したところ、ガーゴイルを除く145種は、B/Xの記述と矛盾しない。
- ガーゴイルは、オーナーが示したリスト（AC9）ではコンジュレーションだったが、モンスターとした。理由は「ガーゴイルの変更」に書く。
- タイプはすべて[RoT]として示す。

## 決定内容

タイプの名前は、アニマル、モンスター、ヒューマノイド、ローライフ、コンジュレーション、アンデッドの6つとし、カタカナで書く。タイプの名前の「モンスター」は、一般の語の「モンスター」と同じ表記になる。

各タイプの範囲は、AC9 D&D Creature Catalogueの分類の説明に従う。要点は次のとおりである。

| タイプ | 範囲 |
| --- | --- |
| アニマル | 普通の動物と、恐竜のような絶滅した動物。実在する動物を巨大にしたものも含む。 |
| コンジュレーション | 別の次元界に住む生物と、別の次元界と強く結びついた生物（エレメンタルなど）。呼び出されて現れるものも多い。魔法で作られた生物（コンストラクト）も含む。 |
| ヒューマノイド | おおむね人の形をし、自分の意思と、ある程度の知性と、言葉などの意思疎通の手段を持つ生物。人の形をしていても、類人猿、アンデッド、コンストラクトは含まない。 |
| ローライフ | ほとんど知性がなく、単純な暮らしをする生物。植物、菌類、粘液状の生物、昆虫、クモの仲間などの無脊椎動物。 |
| モンスター | 幻想的で恐ろしい生物。姿が異様なものと、ほかのタイプに似ていても魔法的な能力などで区別されるもの。 |
| アンデッド | 死んだ生物の体や霊に強い力が働いて存在するもの。 |

1つのファイルに含まれる種類は、すべて同じタイプである。

| タイプ | 種数 | ファイル |
| --- | --- | --- |
| アニマル | 52 | ape-white、bat、bear、boar、camel、cat-great、crab-giant、crocodile、elephant、ferret-giant、hawk、horse、lizards-giant、mastodon、mule、pterodactyl、rat、rhinoceros、rock-baboon、shrew-giant、snake、stegosaurus、titanothere、toad-giant、triceratops、tyrannosaurus-rex、weasel-giant、wolf |
| モンスター | 30 | basilisk、blink-dog、centaur、chimera、cockatrice、doppleganger、gargoyle、gorgon、griffon、harpy、hippogriff、hydra（首5〜12本の8種）、manticore、medusa、minotaur、owl-bear、pegasus、rust-monster、shadow、stirge、treant、unicorn、wyvern |
| ローライフ | 24 | beetle-giant、black-pudding、caecilia、cave-locust、centipede-giant、driver-ant、gelatinous-cube、gray-ooze、green-slime、insect-swarms、killer-bee、leech-giant、ochre-jelly、purple-worm、rhagodessa、robber-fly、scorpion-giant、shrieker、spider-giant、yellow-mold |
| ヒューマノイド | 23 | berserker、bugbear、cyclops、giant（6種）、gnoll、gnome、goblin、hobgoblin、kobold、lizard-man、neanderthal-caveman、normal-human、ogre、orc、pixie、trader、troglodyte、troll |
| コンジュレーション | 10 | golem（4種）、invisible-stalker、living-statue（3種）、salamander（2種） |
| アンデッド | 7 | ghoul、mummy、skeleton、spectre、wight、wraith、zombie |

エレメンタルは、原稿がなく100ファイルに含まれないが、オーナーの決定でコンジュレーションとした（コンジャー・エレメンタルの呪文の`[RoT]`に示す。`docs/decisions/2026-11-28-enchanted-monsters.md`）。

ホーク、ライノセラス、ステゴサウルス、タイタノテア、ジャイアント・ウィーゼルは、オーナーが示したリストの表になかったが、オーナーの決定でアニマルとした。シャドウは、B/Xでアンデッドではないと明記されているため、モンスターである。

## ガーゴイルの変更

ガーゴイルは、最初の反映ではコンジュレーションとしたが、同じ日（2026-11-28）のオーナーの決定でモンスターに改めた。

- B/Xは、ガーゴイルを魔法的なモンスターとしているだけで、魔法で作られた、呼び出された、動かされたとは書いていない。B/Xの用語集では、魔法的な力を持つモンスターと、魔法で作られた・呼び出された・動かされたモンスター（エンチャンテッド）は別のものである（`docs/decisions/2026-11-28-enchanted-monsters.md`）。
- オーナーが、ガーゴイルを生物として扱う資料を見つけた。Polyhedron #21（1985年1月、TSR／RPGA Network）の9ページの記事「Why Gargoyles Don't Have Wings But Should」（Gary Gygax、AD&D第1版向け）で、ガーゴイルは爬虫類に近く、雌雄があり、卵を産み、育って長く生きる生物として書かれている。次の号（Polyhedron #22）の、同じ著者によるガーゴイルの近縁種の記事も、同じ扱いである。
- この資料は、ガーゴイルが魔法で作られた存在ではないことの裏付けに使った。同じ日のオーナーの決定で、記事のうち、ガーゴイルが爬虫類に近く卵を産むという点だけを、ガーゴイルのGM裁定の指針「ガーゴイルの生まれ」にRoTの言葉で書いた（`content/ja/monster/gargoyle.md`、`manuscripts/ja/monster/ms-monster-gargoyle.md`）。記事の文章は写さない。雌雄・成長・寿命などのほかの設定は、RoTのルールにも原稿にも取り入れない。

## 承認の範囲と未決事項

- この決定は、タイプの名前と各モンスターへの割り当てだけを定める。タイプに伴う処理（呪文や能力の対象など）は定めていない。能力値・攻撃・大きさ・兆候は変えない。
- ジャイアント・クラブとジャイアント・トードはアニマル、ジャイアント・スコーピオンとジャイアント・スパイダーはローライフである。B/Xには、この線引きの根拠がない。
- 用語集には、アニマル（T0837）とアンデッド（T1053）の項目があるが、この決定のタイプとしての項目はない。用語集への追加は、用語集の変更手続きで扱う。

## 反映したもの

- 100ファイルの`content/ja/monster/`：`[RoT] 大きさ`の表の末尾に「タイプ」の行、`editorial_decisions`、`adopted_rot_specifications`
- 100ファイルの`manuscripts/ja/monster/`：見出しを`## [RoT] AC・セーブ・大きさ・タイプ`に変え、表の大きさの行の下に「タイプ」の行、`notes`。`rsb_review`は`pending`に戻した
- `prompts/manuscript-independent-audit.md`：モンスターの本文の構成の説明の見出し名と表の項目
- ガーゴイルの変更：`content/ja/monster/gargoyle.md`と`manuscripts/ja/monster/ms-monster-gargoyle.md`のタイプの行をモンスターにし、ガーゴイルだけの注記を書き換えた。原稿の`rsb_review`は`pending`に戻した
- この決定は、`docs/decisions/2026-11-25-spell-monster-manuscript-format.md`に書かれた見出し名`## [RoT] AC・セーブ・大きさ`を`## [RoT] AC・セーブ・大きさ・タイプ`に改める。それ以外の形式は変えない
