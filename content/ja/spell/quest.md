---
spell_id: "quest"
title: "クエスト"
title_en: "Quest"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 5
reverse_spell: "remove-quest"
reverse_of: null
source_md: "references/bx-source-spell/quest.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X13
    pdf: 15
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名クエスト（T0646）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] クエスト

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック5レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 任務を果たすまで |
| 効果範囲 | キャラクター1人 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし。 |
| 任務 | クレリックが命じた特別な任務を果たさせる。自殺に等しい任務は課せない。 |
| 拒んだ場合 | 任務に取りかかることを拒んだ場合も、途中で拒んだ場合も、着手または再開するまで呪われる。呪いの種類はGMが決める。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">クエスト</span>は、相手に任務を課す呪文である。

術者から30フィート（9.1m）以内のキャラクター1人が対象になる。術者は呪文をかけるときに、果たすべき任務を告げる。対象は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば任務に縛られない。

失敗した対象は、その任務を果たさなければならない。自殺に等しい任務は課せない。任務を果たすと呪文は終わる。

対象が任務への着手を拒んだ場合は取りかかるまで、途中で拒んだ場合は再開するまで呪いを受ける。呪いの種類はGMが決める。

この呪文の逆呪文は<span class="spell-name">リムーヴ・クエスト</span>である。
