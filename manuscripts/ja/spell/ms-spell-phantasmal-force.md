---
schema_version: ms-0.5
id: ms-spell-phantasmal-force
type: spell
title: ファンタズマル・フォース
language: ja
status: generated
source_content:
  - path: content/ja/spell/phantasmal-force.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの[互換]のモンスターの幻影の行にある「B/XのAC 9（上昇型ACは下記参照）」は本文に載せず、[RoT]の上昇型AC 10だけを示した。アニメイト・デッドと同じ扱い。Contentの本文も上昇型ACだけを示している。"
  - "幻影のAC、幻影からの攻撃の解決、見かけのダメージと気絶の判定はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ファンタズマル・フォース（T0663）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-25T13:09Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">ファンタズマル・フォース</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 集中 |
| 効果範囲 | 最大20'×20'×20'（6.1m×6.1m×6.1m） |
| セーブ | 幻影を攻撃に使った場合だけ。<span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">ファンタズマル・フォース</span>は、本物そっくりの幻を作る呪文である。

術者は、240フィート（73.2m）以内に、最大20×20×20フィート（6.1m×6.1m×6.1m）の範囲で、ものの姿を作り出したり変えたりできる。幻は、術者が精神を集中している間続く。術者が移動するか、戦闘で攻撃を受けると、幻は消えて戻らない。

幻の題材は、術者が見たことのあるものにするべきである。見たことのないものを作った場合、GMはその幻の攻撃に対するセーブにボーナスを与える。

攻撃に使わない幻は、触れられると消える。モンスターの幻は、用途を問わず、攻撃が命中すると消え、外れた場合は残る。

幻を攻撃に使った場合、対象は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば影響を受けない。幻は本当のダメージを与えない。幻に殺された者は気絶し、石にされた者は本当に石になる代わりに麻痺する。こうした効果は、1d4ターンで消える。

## [RoT] 幻の扱い

モンスターの幻は、上昇型AC10として扱う。

幻からの攻撃では、命中ロールを行わず、対象の<span class="saving-throw">【呪文】</span>セーブだけを行う。

セーブに失敗した者は、まねた攻撃（武器、呪文、モンスターの攻撃など）の通常の値の見かけのダメージを受ける。見かけのダメージは本当のHPとは別に数える。見かけのダメージの累計が、今回の見かけのダメージを受ける直前の現在HP以上になった者は気絶する。
