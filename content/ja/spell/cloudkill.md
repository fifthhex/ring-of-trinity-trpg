---
spell_id: "cloudkill"
title: "クラウドキル"
title_en: "Cloudkill"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/cloudkill.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名クラウドキル（T0688）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] クラウドキル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 0' |
| 持続時間 | 6ターン |
| 効果範囲 | 直径30'（9.1m）の雲 |
| セーブ | HDが低い生物だけ。<span class="saving-throw">【毒】</span>セーブ |
| 移動 | 探索は1ターンに60'（18.3m、[RL-ADV-002](../rules/adv/rl-adv-002.md)）、遭遇は1ラウンドに20'（6.1m、[RL-CBT-001](../rules/cbt/rl-cbt-001.md)）。風下へ、風がなければ術者から離れる方向へ。 |
| 性質 | 低いほうへ流れる。密な植物に当たると散る。 |
| HD5未満 | セーブに失敗すると死ぬ。成功しても1点のダメージ。 |
| HDが高い生物 | 1点のダメージ。 |
| 頻度 | 雲に触れている間、毎ラウンド。 |

### [RoT] HDちょうど5

| 項目 | 内容 |
| --- | --- |
| 扱い | HDがちょうど5の生物は、5を超える生物と同じ扱いで、受けるダメージは1点。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">クラウドキル</span>は、命を奪う毒の雲を生む呪文である。

術者の手元から、直径30フィート（9.1m）の毒の雲が湧き出す。雲は風に乗って流れる。探索中は1ターンに60フィート（18.3m）、遭遇中は1ラウンドに20フィート（6.1m）移動する。風がなければ術者から遠ざかる。雲は低い場所へ流れ込む。木々などの茂みに当たった雲は散ってしまう。効果は6ターン続く。

雲に触れている生物は、毎ラウンド影響を受ける。HDが5に満たない生物は<span class="saving-throw">【毒】</span>セーブを行う。失敗すれば死ぬ。成功しても1点のダメージを受ける。HD5以上の生物は、1点のダメージを受ける。
