---
schema_version: ms-0.5
id: ms-spell-conjure-elemental
type: spell
title: コンジャー・エレメンタル
language: ja
status: generated
source_content:
  - path: content/ja/spell/conjure-elemental.md
origin: derived
optional_rule: false
ms_unresolved:
  - 招来したエレメンタルの能力値を収録するモンスターのContent MDは未作成（ISS-000137）。
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - 「エレメンタルの能力値はモンスターの項目による」はContentの本文どおり残した。モンスター名による記述として扱ったが、別の章を見させる文でもあるため、オーナーの確認事項とする。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名コンジャー・エレメンタル（T0689）は用語集でdraftであり、表記の承認を確認していない。
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
  - "2026-11-28のオーナーの決定により、[RoT]の節「現れたモンスターの扱い」を最後に加え、この呪文で現れたモンスターのタイプと、エンチャンテッド・モンスターであることを示した（docs/decisions/2026-11-28-enchanted-monsters.md）。"
  - "2026-12-02、ISS-000415の修正として（オーナーのUser commentによる）、制御を失ったエレメンタルが術者へ向かう描写を言い換えた。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000428の修正として（オーナーのUser commentによる）、制御を失ったエレメンタルが通れる最短の経路をたどることと、経路上の者がすべて死ぬことを、ISS-000415の修正前と同じ範囲に戻した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-02T15:05Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">コンジャー・エレメンタル</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | 無期限 |
| 効果範囲 | エレメンタル1体 |
| セーブ | なし |

<span class="spell-name">コンジャー・エレメンタル</span>は、エレメンタルを呼び出して働かせる呪文である。

術者は空気、大地、火、水のどれかを選び、240フィート（73.2m）以内にエレメンタルを1体呼び出す。同じ種類は1日に1体しか呼べない。エレメンタルの能力値はモンスターの項目による。

エレメンタルは術者の命令に従って働くが、そのためには術者が精神を集中し続けなければならない。命令している間、術者は戦うことも、ほかの呪文を使うこともできず、移動も通常の半分の速さまでになる。

集中が切れると、制御は失われ、二度と戻らない。エレメンタルは、通れる経路のうち最も短いものをたどって、術者のもとへ向かう。その経路上にいる者は、すべて死ぬ。術者にたどり着くと、術者に襲いかかる。

エレメンタルは、戦いで倒されるか、制御が続いている間に術者が帰るよう命じるまで、この世界にとどまる。<span class="spell-name">ディスペル・マジック</span>か<span class="spell-name">ディスペル・イーヴル</span>で消すこともできる。

## [RoT] 現れたモンスターの扱い

この呪文によって呼び出されたエレメンタルは、コンジュレーションかつエンチャンテッド・モンスターとして扱う。
