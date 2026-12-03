---
spell_id: "silence-15-radius"
title: "サイレンス・15フィート・レイディアス"
title_en: "Silence 15' Radius"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 2
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/silence-15-radius.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名サイレンス・15フィート・レイディアス（T0627）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] サイレンス・15フィート・レイディアス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック2レベル |
| 射程 | 180'（54.9m） |
| 持続時間 | 12ターン |
| 効果範囲 | 直径30'（9.1m）の範囲 |
| セーブ | 人に向けた場合だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 効果 | 範囲内は完全に無音になり、会話も呪文もできない。範囲内から外の物音を聞くことはできる。 |
| 人に向けた場合 | セーブに失敗すると、無音の範囲はその人とともに移動する。成功すると、範囲はかけた場所にとどまる。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">サイレンス・15フィート・レイディアス</span>は、音を消す呪文である。

術者は射程180フィート（54.9m）以内の地点を選ぶ。そこを中心に、直径30フィート（9.1m）の範囲が12ターンの間、完全に無音になる。範囲の中にいる者は、話すことも呪文を使うこともできない。消えるのは範囲の中で生じる音だけである。

地点の代わりに、人を選ぶこともできる。その人は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると、無音の範囲がその人について回る。セーブに成功した場合は、範囲が術をかけた地点に残り、その人は範囲の外へ出ていける。
