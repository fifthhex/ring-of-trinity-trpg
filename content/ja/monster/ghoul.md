---
monster_id: "ghoul"
title: "グール"
title_en: "Ghoul"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/ghoul.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B35
    pdf: 37
  - book: Basic
    printed: B44
    pdf: 46
  - book: Expert
    printed: X41
    pdf: 43
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "content/ja/rules/mon/rl-mon-006.md（アンデッドと毒）"
  - "content/ja/rules/cls/rl-cls-003.md（クレリックのアンデッド退散）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "references/srd/DND_5e_SRD_CC_v5.2.1.pdf（SRD 5.2.1。大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "大きさは、B/Xに記述がないため、SRD 5.2.1のGhoul（p.288）の大きさの区分を[RoT]として示す。区分の名前はカタカナで示し、SRDで区分に伴う処理（占める空間など）は採用しない。"
  - "兆候の導出：種類がアンデッド（基本ルール）であることから、冷気と悪寒（触覚）、腐臭（嗅覚）。攻撃の噛みつきと、生きている物は何でも襲うこと（基本ルール）から、生のままかじられたような骨（視覚）。遭遇のたびに犠牲者が横たわっているのは不自然なため、犠牲者そのものではなく食べ残しの骨にした（2026-11-25のオーナー指摘）。HD2、大きさミディアム、出現数1〜6のため、兆候の強さは控えめにした。聴覚と味覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
  - "2026-12-02、ISS-000367の修正として、基本ルールの文を、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名グール（T0766）、オーガ（T0801）、アンデッド（T1053）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] グール

| 項目 | グール |
| --- | --- |
| HD | 2* |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | かぎ爪2・噛みつき1 |
| ダメージ | 各1〜3＋特殊 |
| 出現数 | 1〜6（巣穴・野外2〜16） |
| モラール | 9 |
| 財宝タイプ | B |
| アラインメント | カオティック |
| 経験点 | 25 |

### [互換] 特殊能力

| 項目 | 内容 |
| --- | --- |
| 麻痺 | 命中した相手がオーガ以下の大きさで、エルフでなければ、<span class="saving-throw">【麻痺】</span>セーブを行う。失敗すると麻痺する。麻痺は、<span class="spell-name">キュア・ライト・ウーンズ</span>で解かれない限り2〜8ターン続く。 |
| 次の相手 | 相手を麻痺させると次の相手に向かう。グール自身が麻痺するか死ぬか、相手全員が麻痺または死亡するまで続ける。 |
| アンデッド | ターニング・アンデッドの対象になる。<span class="spell-name">スリープ</span>、魅了の呪文、拘束の呪文は効かない。毒の効果も受けない。 |

### [RoT] 変換した値

| 項目 | グール |
| --- | --- |
| 上昇型AC | 13 |
| セーブ（B/Xの指定） | ファイター2レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +3 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +1 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | ±0 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +2 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | -1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ミディアム |
| タイプ | アンデッド |

<!-- section: rules -->

## 基本ルール

グールは、獣じみた醜い人間の姿をしたアンデッドである。クレリックのターニング・アンデッドは、アンデッドであるこのモンスターにも効く。

<span class="spell-name">スリープ</span>、魅了の呪文、拘束の呪文は、グールには効かない。毒の効果も受けない。

グールの攻撃が命中した相手が、エルフ以外の、オーガ以下の大きさの生物であれば、その相手は<span class="saving-throw">【麻痺】</span>セーブを行う。失敗すると麻痺する。麻痺は2〜8ターン続くが、<span class="spell-name">キュア・ライト・ウーンズ</span>で解くことができる。

生きている物は何でも襲う。1人を麻痺させると、すぐ次の相手に攻撃を移す。これは、グール自身が麻痺するか死ぬか、相手が全員麻痺するか死ぬまで続く。

## [RoT] 兆候

あたりの空気が妙に冷たく、腐った肉の臭いが漂って、首筋に悪寒が走る。生のままかじられたような骨が転がっている。
