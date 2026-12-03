---
spell_id: "geas"
title: "ギアス"
title_en: "Geas"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 6
reverse_spell: "remove-geas"
reverse_of: null
source_md: "references/bx-source-spell/geas.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X18
    pdf: 20
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。"
adopted_rot_specifications:
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名ギアス（T0703）は2026-10-26の決定記録（用語集40 IDの日本語表記の限定承認）で承認済み。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] ギアス

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー6レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 特殊 |
| 効果範囲 | 生物1体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ。成功すると効果なし。判定順は下記[RoT]を参照。 |
| 効果 | ある行動を強制するか、禁じる。 |
| 条件 | 実行可能で、直接死に至らない行動。そうでなければ術者自身にかかる。 |
| 無視した場合 | 従うか死ぬまで、累積する罰（GMが決める）を受ける。 |

### [RoT] 命令の確認と跳ね返り

| 項目 | 内容 |
| --- | --- |
| 判定順 | 命令が実行可能で直接死につながらないかを、セーブの前に確認する。条件を満たさない命令なら、呪文は術者自身に跳ね返る。この場合、元の対象も術者もセーブを行わない。 |

### [RoT] 命令の終わりと罰

| 項目 | 内容 |
| --- | --- |
| 持続 | 一度で果たせる命令の場合は、完了した時点で呪文が終わる。期限のない禁止や繰り返し行う命令は、呪文が解除されるまで続く。 |
| 罰の加算 | 違反していた者が命令に従うようになれば、罰の加算は止まる。命令が続いている間に再び背けば、その行為も違反として扱う。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">ギアス</span>は、相手の行いを縛る呪文である。

術者から30フィート（9.1m）以内の生物1体が対象になる。術者は、ある行いをするよう命じるか、ある行いを禁じる。命令が実行可能で直接死につながらないかを、セーブの前に確認する。条件を満たさない命令なら、呪文は術者自身に跳ね返る。この場合、元の対象も術者もセーブを行わない。条件を満たす命令なら、対象が<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば縛られない。

一度で果たせる命令の場合は、完了した時点で呪文が終わる。期限のない禁止や繰り返し行う命令は、呪文が解除されるまで続く。

命令に背いた者は、従うか死ぬまで、重なっていく罰を受ける。罰の中身はGMが決める。違反していた者が命令に従うようになれば、罰の加算は止まる。命令が続いている間に再び背けば、その行為も違反として扱う。

この呪文の逆呪文は<span class="spell-name">リムーヴ・ギアス</span>である。
