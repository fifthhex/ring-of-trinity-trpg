---
spell_id: "telekinesis"
title: "テレキネシス"
title_en: "Telekinesis"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/telekinesis.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名テレキネシス（T0695）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] テレキネシス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 6ラウンド |
| 効果範囲 | 術者レベル1につき200コインまでの重さ |
| セーブ | 望まない生物だけ。<span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし。 |
| 移動 | 1ラウンドに20'（6.1m）まで、好きな方向へ。 |
| 集中 | 動かしている間は集中する。妨げられると物は落ちる。 |

### [RoT] 同時に動かす対象

| 項目 | 内容 |
| --- | --- |
| 重量の上限 | 同時に浮かせる物体と生物の総重量が、術者レベル1につき200コインまでなら、複数を動かせる。生物の重量には携行品を含める。 |
| 望まない生物 | 該当する生物ごとに上記のセーブを行う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">テレキネシス</span>は、念じる力で物を動かす呪文である。

術者は、120フィート（36.6m）以内の物を浮かせて動かせる。動かせる重さは、術者レベル1につき200コインまでである。複数の物や生き物を同時に動かすときは、その総重量で判定する。生き物の重さには携行品も含める。

術者は、物を1ラウンドに20フィート（6.1m）まで、好きな方向へ動かせる。生き物を動かす場合、その生き物が望まなければ<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば動かない。望まない生き物が複数いれば、それぞれがセーブを行う。

効果は6ラウンド続く。術者は、物を動かし続けるあいだ集中を保つ必要がある。集中が途切れると、浮かせていた物は落ちる。
