---
spell_id: "teleport"
title: "テレポート"
title_en: "Teleport"
category: "SPL"
output_language: "ja"
optional_rule: false
spell_origin: "BX"
classes:
  - class: "マジック・ユーザー"
    level: 5
reverse_spell: null
reverse_of: null
source_md: "references/bx-source-spell/teleport.md"
source_language: "ja"
bx_pages:
  - book: Expert
    printed: X17
    pdf: 19
adoption_basis: "B/X原典の射程・持続時間・効果範囲・効果を[互換]として採用する。原典に記載がない点や不明確な点は、docs/decisions/2026-11-18-spell-source-gap-rulings.mdに基づき[RoT]で補う。"
adopted_rot_specifications:
  - "docs/decisions/2026-11-18-spell-source-gap-rulings.md"
  - "docs/saving-throws/README.md（Saving Throws v0.1b）"
  - "docs/japanese-writing-guide.md §8.2（セーブの表記）"
  - "docs/unit-conversion-guide.md（単位の換算と表記）"
editorial_decisions:
  - "マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
terminology_notes: "呪文名テレポート（T0696）は用語集でdraftであり、表記の承認を確認していない。"
unresolved_issues: []
---

<!-- section: stat-block -->

## Rule Stat Block

### [互換] テレポート

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 10'（3.0m） |
| 持続時間 | 瞬時 |
| 効果範囲 | 術者または生物1体（運べる上限までの荷物を含む） |
| セーブ | 望まない生物だけ。<span class="saving-throw">【呪文】</span>セーブ |
| 行き先 | 術者が思い描ける既知の場所。距離は問わない。目標地点の地面の高さにある適当な開けた場所に着く。 |
| ざっとした知識 | 訪れたのが1〜2回だけか、人の話や魔法の偵察でしか知らない。成功01〜50、高すぎ51〜75、低すぎ76〜00。 |
| 一般的な知識 | 何度も訪れているか、何週間も魔法で観察してある。成功01〜80、高すぎ81〜90、低すぎ91〜00。 |
| 正確な知識 | 術者自身がその場所を詳しく調べてある。成功01〜95、高すぎ96〜99、低すぎ00。 |
| 高すぎ | 1d10×10'（3.0m）上に出る。そこが固い物体なら即死。そうでなければ落下し、10'（3.0m）につき1d6点のダメージ。 |
| 低すぎ | 固い物体の中に出て即死する。 |
| 制限 | 意図的に高すぎ・低すぎ・固い物体の中に移すことはできない。 |

### [RoT] 判定とセーブ

| 項目 | 内容 |
| --- | --- |
| 判定のダイス | d%で、上記の知識の段階ごとの範囲を使う。 |
| 望まない生物がセーブに成功した場合 | 移されない。 |

<!-- section: rules -->

## 基本ルール

<span class="spell-name">テレポート</span>は、どれほど遠くでも一瞬で移る呪文である。

術者自身か、術者から10フィート（3.0m）以内の生物1体が対象になる。対象は、持てる限りの荷物とともに、術者が思い浮かべられる場所へ移る。望まない生物は<span class="saving-throw">【呪文】</span>セーブを行い、成功すれば移らない。

着く場所は、目標地点の地面の高さで、開けたところである。うまく着けるかどうかは、術者がその場所をどれだけよく知っているかで決まり、GMがd%を振る（呪文データの表）。知識の段階と結果の範囲は、呪文データの表のとおりである。

高すぎた場合は、1d10×10フィート（3.0m）だけ上に現れる。そこに固い物があれば即死し、なければ落ちて、10フィート（3.0m）につき1d6点のダメージを受ける。低すぎた場合は、地面などの中に現れて即死する。

わざと高すぎる場所や低すぎる場所、固い物の中へ送り込むことはできない。
