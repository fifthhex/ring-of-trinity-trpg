---
spell_id: "cause-disease"
title: "コーズ・ディジーズ"
title_en: "Cause Disease"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "クレリック"
    level: 3
reverse_spell: null
reverse_of: "cure-disease"
source_md: "references/bx-source-spell/cure-disease.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X12
    pdf: 14
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
terminology_notes: "呪文名コーズ・ディジーズ（T0716）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コーズ・ディジーズ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 永続（治されるまで） |
| 効果範囲 | 生物1体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |
| 病気の効果 | 命中ロールに－2。傷は魔法で治せない。自然回復には通常の2倍の時間がかかる。 |
| 死亡 | <span class="spell-name">キュア・ディジーズ</span>で治されない限り、死に至る（日数は下記[RoT]）。 |

### [RoT] 死に至るまでの日数

| 項目 | 内容 |
| --- | --- |
| 日数 | 2d12日 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">コーズ・ディジーズ</span>は、相手を重い病にかからせる呪文である。

術者から30フィート（9.1m）以内の生物1体が対象になる。対象は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると病にかかる。

病にかかった者は、命中ロールに－2の修正を受ける。傷を魔法で治すことはできず、自然に治るのにも通常の2倍の時間がかかる。

<span class="spell-name">キュア・ディジーズ</span>で治されなければ、2d12日後に死ぬ。

この呪文は<span class="spell-name">キュア・ディジーズ</span>の逆呪文である。
