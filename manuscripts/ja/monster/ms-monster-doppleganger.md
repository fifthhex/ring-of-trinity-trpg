---
schema_version: ms-0.5
id: ms-monster-doppleganger
type: monster
title: ドッペルゲンガー
language: ja
status: generated
source_content:
  - path: content/ja/monster/doppleganger.md
origin: derived
optional_rule: false
ms_unresolved:
  - "命中に使う攻撃ボーナスは、HDからRL-CBT-015で求める。本稿には数値を書かない。"
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの「セーブ（B/Xの指定）」の行は「セーブの基準」とした（2026-11-25のオーナー承認。修正値と照合するために残す）。"
  - "RSBの[互換]特殊能力の表は、同じ内容が基本ルールの文にあるため、表としては置いていない。"
  - "Contentのeditorial_decisions：B/XのSave Asは明示された「Fighter: 10」で、HDから計算しない（RL-DMG-006）。 見出しの綴りは、B/X原典のDopplegangerに従う。 ダメージと出現数は、B/Xの範囲表記のまま示す。範囲をダイスに読み替えない。 仕組みに関係しない生態の描写は入れない。 大きさは、B/Xに数値が書かれているものだけを[互換]の大きさの表に示す。B/Xの「about」「over」「nearly」「at least」は、それぞれ「約」「超」「近く」「以上」として原単位の側に付けた。数値のない大きさの表現も、B/Xの記述どおりに示す。"
  - "兆候の導出は、Contentのeditorial_decisionsの「兆候の導出」の行にある。"
  - "モンスター名ドッペルゲンガー（T0752）は用語集でdraftであり、表記の承認を確認していない。"
  - "[RoT]の大きさの区分（2026-11-26に加えたもの）は、オーナーがSRD 5.2.1の区分や実物の体長・体重を参考に主観的に判断して定めた（docs/decisions/2026-11-26-monster-size-categories.md）。見直す可能性がある。B/Xの記述など客観的な根拠がない限り、この区分についてIssueを起票しない。"
  - "[RoT]のモンスター・タイプ（2026-11-28に加えたもの）は、オーナーの決定による（docs/decisions/2026-11-28-monster-types.md）。B/Xにはモンスターの分類がなく、分類として明記されているのはアンデッドだけである。"
  - "2026-12-02、オーナーの指示により、基本ルールの文を、原典の文の順序と描写をたどらない構成に書き直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "2026-12-02、ISS-000370、ISS-000374の修正として、基本ルールの文を、旧版とRSBから取り出した事実をもとに、正体と見分け方、戦闘での能力と耐性、行動の傾向、集団・巣穴・財宝の順に書き起こし直した。値、条件、セーブの種類は変えていない。Content MDは同じ記述のままである。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:01Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] ドッペルゲンガー

| 項目 | 内容 |
| --- | --- |
| HD | 4* |
| 移動 | 1ターン90'（27.4m）、1ラウンド30'（9.1m） |
| 攻撃 | 1回 |
| ダメージ | 1〜12 |
| 出現数 | 1〜6（巣穴・野外1〜6） |
| モラール | 10 |
| 財宝タイプ | E |
| アラインメント | カオティック |
| 経験点 | 125 |
| 大きさ | 人間大 |

ドッペルゲンガーは、人間ほどの大きさの、知的で邪悪な生物である。目にした人型の生物の姿を、細部まで写し取れる。写し取れるのは、身長7フィート（2.1m）以下の生物である。死ぬと、本来の姿があらわになる。

<span class="spell-name">スリープ</span>と魅了の呪文は効かない。セーブは、ファイター10レベルとして行う。

行動には、次の傾向がある。

- 姿を写し取った相手の本人は、必ず攻撃の対象にする。
- 好む手口は、一行に知られないように本人を殺して入れ替わり、そのあとで残りの者に不意打ちをかけることである。
- 一行がすでに何かと戦闘をしているさなかを狙うことが多い。

## [RoT] AC・セーブ・大きさ・タイプ

| 項目 | 内容 |
| --- | --- |
| 上昇型AC | 14 |
| セーブの基準 | ファイター10レベル |
| <span class="saving-throw">【死の光線・毒】</span>セービング・スロー | +9 |
| <span class="saving-throw">【麻痺・石化】</span>セービング・スロー | +7 |
| <span class="saving-throw">【ドラゴン・ブレス】</span>セービング・スロー | +7 |
| <span class="saving-throw">【ワンド】</span>セービング・スロー | +8 |
| <span class="saving-throw">【呪文・ロッド・スタッフ】</span>セービング・スロー | +5 |
| 大きさ | ミディアム |
| タイプ | モンスター |

## [RoT] 兆候

見覚えのある人物が、こちらの名前やいきさつをよく知らないかのように振る舞い、どこか話がかみ合わない。仲間と同じ姿の者を、別の場所で見かけることもある。
