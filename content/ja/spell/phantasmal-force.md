---
spell_id: "phantasmal-force"
title: "ファンタズマル・フォース"
title_en: "Phantasmal Force"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/phantasmal-force.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B17
    pdf: 19
  - book: Basic
    printed: B18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/decisions/2026-11-06-ascending-ac.md（上昇型AC）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ファンタズマル・フォース（T0663）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ファンタズマル・フォース

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 集中 |
| 効果範囲 | 最大20'×20'×20'（6.1m×6.1m×6.1m） |
| セーブ | 幻影を攻撃に使った場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 幻影 | 術者が見たことのあるものを作るべき。そうでない場合、GMはセーブにボーナスを与える。 |
| 攻撃に使わない場合 | 触れられると消える。 |
| モンスターの幻影 | 用途を問わずB/XのAC 9（上昇型ACは下記参照）。攻撃が命中すると消える。外れた場合は消えない。 |
| 消える条件 | 術者が移動するか、戦闘で攻撃を受ける。 |
| ダメージ | 実際のダメージは与えない。殺された者は気絶し、石にされた者は麻痺するなどする。これらは1d4ターンで消える。 |

### [RoT] 幻影の扱い

| 項目 | 内容 |
| --- | --- |
| 作ったモンスターのAC | 上昇型AC 10 |
| 幻影からの攻撃 | 命中ロールなしで対象の<span class="saving-throw">【呪文】</span>セーブだけを行う。 |
| 見かけのダメージ | 模した攻撃（武器、呪文、モンスターの攻撃など）の通常の値を使い、実際のHPとは別に数える。 |
| 気絶 | 見かけのダメージの累計が、今回の見かけのダメージを受ける直前の現在HP以上になった者は気絶する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ファンタズマル・フォース</span>は、本物そっくりの幻を作る呪文である。

術者は、240フィート（73.2m）以内に、最大20×20×20フィート（6.1m×6.1m×6.1m）の範囲で、ものの姿を作り出したり変えたりできる。幻は、術者が精神を集中している間続く。術者が移動するか、戦闘で攻撃を受けると、幻は消えて戻らない。

幻の題材は、術者が見たことのあるものにするべきである。見たことのないものを作った場合、GMはその幻の攻撃に対するセーブにボーナスを与える。

攻撃に使わない幻は、触れられると消える。モンスターの幻は、用途を問わず上昇型AC10として扱う。攻撃が命中すると消え、外れた場合は残る。

幻を攻撃に使った場合、命中ロールは行わず、対象は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば影響を受けない。失敗すると、本物の攻撃と同じ値の見かけのダメージを受ける。見かけのダメージは本当のHPとは別に数え、その累計が、今回の見かけのダメージを受ける直前の現在HP以上になった者は気絶する。石にする攻撃なら、本当に石になる代わりに麻痺する。こうした効果は、1d4ターンで消える。
