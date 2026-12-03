---
spell_id: "wizard-lock"
title: "ウィザード・ロック"
title_en: "Wizard Lock"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/wizard-lock.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ウィザード・ロック（T0665）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ウィザード・ロック

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー2レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 永続 |
| 効果範囲 | 錠のある物1つ |
| セーブ | なし |
| 効果 | <span class="spell-name">ホールド・ポータル</span>と同様に閉ざす。扉に限らず、錠のある物ならかけられる。 |
| 開ける方法 | 術者本人と<span class="spell-name">ノック</span>は、この呪文を壊さずに開けられる。 |
| 高レベルの使い手 | 術者より3レベル以上高い魔法の使い手は、呪文を使わずに通り抜けられる。 |

### [RoT] 開け方と開けた後

| 項目 | 内容 |
| --- | --- |
| 扱い | 術者や<span class="spell-name">ノック</span>が開けた後も、閉じれば再び閉ざされた状態になる。 |
| 力による開放 | <span class="spell-name">ホールド・ポータル</span>で強い生物が力で押し開けられる例外は、この呪文には適用しない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ウィザード・ロック</span>は、錠のある物をいつまでも閉ざしておく呪文である。

術者から10フィート（3.0m）以内の、錠のある物1つが対象になる。扉に限らず、箱などでもよい。<span class="spell-name">ホールド・ポータル</span>と同じように閉ざされるが、効果は消えない。<span class="spell-name">ホールド・ポータル</span>で強い生物が力で押し開けられる例外は、この呪文には適用しない。

術者本人は、この呪文をそのままにして開け閉めできる。<span class="spell-name">ノック</span>でも、この呪文を壊さずに開けられる。どちらの場合も、閉じれば再び閉ざされた状態に戻る。

術者より3レベル以上高い魔法の使い手は、呪文を使わずに通り抜けられる。
