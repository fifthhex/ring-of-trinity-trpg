---
spell_id: "continual-light"
title: "コンティニュアル・ライト"
title_en: "Continual Light"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: "continual-darkness"
reverse_of: null
source_md: "references/bx-source-spell/continual-light.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X12
    pdf: 14
  - book: Basic
    printed: B17
    pdf: 19
  - book: Basic
    printed: B16
    pdf: 18
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "クレリック版とマジック・ユーザー版は光の強さが異なるため、RSBを分ける。"
terminology_notes: "呪文名コンティニュアル・ライト（T0630）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コンティニュアル・ライト（クレリック）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 解除されるまで |
| 効果範囲 | 直径60'（18.3m）の球 |
| セーブ | 目に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 明るさ | 昼光と同じ。この光の中で戦う場合、明るい光で戦うと不利になる生物は、その不利をそのまま受ける。 |
| 目への使用 | セーブに失敗した生物は、呪文が解除されるまで盲目。 |
| 物体 | 物体にかけられる。 |

### [互換] コンティニュアル・ライト（マジック・ユーザー）

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 永続（解除されるまで） |
| 効果範囲 | 直径60'（18.3m）の球 |
| セーブ | 目に向けた場合だけ。<span class="spell-name">ライト</span>と同じ<span class="saving-throw">【呪文】</span>セーブ。 |
| 明るさ | 昼光には及ばない。 |
| 目への使用 | セーブに失敗すると、呪文の持続中は盲目。呪文が解除されると盲目も解ける。 |

### [RoT] 物体を光源にする場合

| 項目 | 内容 |
| --- | --- |
| マジック・ユーザー版 | クレリック版と同じく、物体にかけられる。 |
| 両クラス共通 | 物体にかけると、その物体が光の中心となり、物体が動けば光の範囲も移動する。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">コンティニュアル・ライト</span>は、消えない光を生み出す呪文である。

術者は射程120フィート（36.6m）以内の地点か物体を選ぶ。そこを中心に、直径60フィート（18.3m）の球の範囲が明るくなる。光は、呪文が解除されるまで消えない。両クラスとも、物体にかけると、その物体が光の中心となり、物体が動けば光の範囲も移動する。

生物の目を選ぶこともできる。その生物は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると、呪文が解除されるまで盲目になる。

光の強さはクラスによって違う。クレリックの光は昼光と同じ強さなので、この光の中で戦う場合、明るい光で戦うと不利になる生物は、その不利をそのまま受ける。マジック・ユーザーの光は昼光に届かない。

この呪文の逆呪文は<span class="spell-name">コンティニュアル・ダークネス</span>である。
