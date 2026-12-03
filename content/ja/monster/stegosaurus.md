---
monster_id: "stegosaurus"
title: "ステゴサウルス"
title_en: "Stegosaurus"
category: "MON"
output_language: "ja"
optional_rule: false
monster_origin: "BX"
subtypes: []
source_md: "references/bx-source-monster/stegosaurus.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X40
    pdf: 42
adoption_basis: "B/X原典の能力値と特殊能力を[互換]として採用する。ACとセーブは承認済みの変換で[RoT]の表に示し、経験点はモンスターの経験点表で求める。"
adopted_rot_specifications:
  - "content/ja/rules/cbt/rl-cbt-012.md（上昇型AC = 19 - B/XのAC）"
  - "content/ja/rules/dmg/rl-dmg-006.md（一般モンスター用Save Asの変換）"
  - "content/ja/rules/mon/rl-mon-002.md（モンスターの経験点）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-22-monster-issue-rulings.md（ISS-000121で承認された大きさの区分）"
  - "docs/decisions/2026-11-28-monster-types.md（[RoT]のモンスター・タイプ）"
editorial_decisions:
  - "出現数のダンジョン「0」は、ダンジョンでは出現しないことを示すB/Xの値である。"
  - "「失われた世界」にだけいるという記述は、遭遇の場所を限る設定のため入れない。"
  - "ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。"
  - "仕組みに関係しない生態の描写は入れない。"
  - "兆候の導出：尾の先に4本の長いとげを持ち、脅かすものには何にでも尾を振るうこと（基本ルール）から、なぎ払われた低木と、とげでえぐられた木の幹（視覚）。根拠が視覚だけのため1行とした。聴覚・嗅覚・味覚・触覚は根拠がないため書かない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した（Manuscript MDと同じ文。参照と併記はContent MDの書き方を保つ）。値、条件、セーブの種類は変えていない。"
terminology_notes: "モンスター名ステゴサウルス（T0931）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ステゴサウルス

| 項目 | ステゴサウルス |
| --- | --- |
| HD | 11 |
| 移動 | 1ターン60'（18.3m）、1ラウンド20'（6.1m） |
| 攻撃 | 尾または踏みつけ |
| ダメージ | 2〜16または2〜16 |
| 出現数 | 0（巣穴・野外1〜4） |
| モラール | 7 |
| 財宝タイプ | なし |
| アラインメント | ニュートラル |
| 経験点 | 1,100 |

### [RoT] 変換した値

| 項目 | ステゴサウルス |
| --- | --- |
| 上昇型AC | 16 |
| セーブ（B/Xの指定） | ファイター6レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +5 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +3 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +2 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +4 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +1 |

## [RoT] 大きさ

| 項目 | 内容 |
| --- | --- |
| 大きさ | ラージ |
| タイプ | アニマル |

<!-- section: rules -->

## 基本ルール

ステゴサウルスは、ずんぐりした体つきの恐竜である。背中には硬い骨の板が並び、尾の先には長いとげが4本ある。草食ではあるが、脅かしてくるものには何であれ尾を振るって攻撃する。

## [RoT] 兆候

低木がなぎ払われたように折れ、木の幹には、長いとげで深くえぐられた跡が点々と残っている。
