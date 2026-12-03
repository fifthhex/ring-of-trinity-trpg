---
spell_id: "fly"
title: "フライ"
title_en: "Fly"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 3
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/fly.md"
source_language: "ja"
bx_pages:
  - book: Basic
    printed: B18
    pdf: 20
  - book: Expert
    printed: X14
    pdf: 16
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md（範囲からダイスを補う方針）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名フライ（T0669）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] フライ

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー3レベル |
| 射程 | 0'（術者または触れた人） |
| 持続時間 | 1〜6ターン＋術者レベル1につき1ターン（振り方は下記[RoT]） |
| 効果範囲 | 術者または触れた人1人 |
| セーブ | なし |
| 効果 | 上下を含むどの方向にも、下記の上限までの好きな速さで飛べる。<span class="spell-name">レヴィテイト</span>と同じように空中で止まれる。 |
| 探索中の飛行速度 | 1ターンに最大360'（109.7m）。[探索中の移動（RL-ADV-002）](../rules/adv/rl-adv-002.md)を参照。 |
| 遭遇中の飛行速度 | 1ラウンドに最大120'（36.6m）。[遭遇時の時間管理（RL-CBT-001）](../rules/cbt/rl-cbt-001.md)を参照。 |

### [RoT] 持続時間の算出

| 項目 | 内容 |
| --- | --- |
| 追加ターン | 持続時間の1〜6ターンは1d6を振って決める。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">フライ</span>は、空を飛べるようにする呪文である。

術者自身か、術者が触れた人1人が対象になる。効果は、術者レベルと同じターン数に、1d6を振って出たターン数（1〜6ターン）を加えた時間続く。

対象は、上下を含むどの方向にも好きな速さで飛べる。探索中は1ターンに360フィート（109.7m）まで、遭遇中は1ラウンドに120フィート（36.6m）まで移動できる。<span class="spell-name">レヴィテイト</span>と同じように、空中で静止することもできる。
