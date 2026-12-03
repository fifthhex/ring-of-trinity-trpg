---
spell_id: "conjure-elemental"
title: "コンジャー・エレメンタル"
title_en: "Conjure Elemental"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/conjure-elemental.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X16
    pdf: 18
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
  - "docs/decisions/2026-11-28-enchanted-monsters.md"
  - "docs/decisions/2026-11-28-monster-types.md"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "2026-11-28のオーナーの決定により、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを[RoT]で示す（docs/decisions/2026-11-28-enchanted-monsters.md、docs/decisions/2026-11-28-monster-types.md）。エンチャンテッド・モンスターの範囲の定義はプロテクション・フロム・イーヴルの[RoT]による。"
terminology_notes: "呪文名コンジャー・エレメンタル（T0689）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues:
  - "招来したエレメンタルの能力値を収録するモンスターのContent MDは未作成（ISS-000137）。"
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] コンジャー・エレメンタル

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 無期限 |
| 効果範囲 | エレメンタル1体 |
| セーブ | なし |
| 招来 | 空気・大地・火・水から術者が選ぶ。1日に各種類1体まで。 |
| 集中 | 命令に従わせるには集中し続ける。命令中は戦闘も他の呪文もできず、移動は半分の速さまで。 |
| 制御を失った場合 | 取り戻せない。エレメンタルは通れる経路のうち最も短いものをたどって術者のもとへ向かい、その経路上にいる者はすべて死ぬ。術者にたどり着くと襲いかかる。 |
| 終了 | 倒されるか、制御下で術者が帰還を命じる。<span class="spell-name">ディスペル・マジック</span>か<span class="spell-name">ディスペル・イーヴル</span>でも消せる。 |

### [RoT] 現れたモンスターの扱い

| 項目 | 内容 |
| --- | --- |
| エレメンタル | コンジュレーションかつエンチャンテッド・モンスターとして扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">コンジャー・エレメンタル</span>は、エレメンタルを呼び出して働かせる呪文である。

術者は空気、大地、火、水のどれかを選び、240フィート（73.2m）以内にエレメンタルを1体呼び出す。同じ種類は1日に1体しか呼べない。エレメンタルの能力値はモンスターの項目による。

エレメンタルは術者の命令に従って働くが、そのためには術者が精神を集中し続けなければならない。命令している間、術者は戦うことも、ほかの呪文を使うこともできず、移動も通常の半分の速さまでになる。

集中が切れると、制御は失われ、二度と戻らない。エレメンタルは、通れる経路のうち最も短いものをたどって、術者のもとへ向かう。その経路上にいる者は、すべて死ぬ。術者にたどり着くと、術者に襲いかかる。

エレメンタルは、戦いで倒されるか、制御が続いている間に術者が帰るよう命じるまで、この世界にとどまる。<span class="spell-name">ディスペル・マジック</span>か<span class="spell-name">ディスペル・イーヴル</span>で消すこともできる。

この呪文によって呼び出されたエレメンタルは、コンジュレーションかつエンチャンテッド・モンスターとして扱う。
