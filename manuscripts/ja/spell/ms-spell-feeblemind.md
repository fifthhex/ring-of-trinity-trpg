---
schema_version: ms-0.5
id: ms-spell-feeblemind
type: spell
title: フィーブルマインド
language: ja
status: generated
source_content:
  - path: content/ja/spell/feeblemind.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの[RoT]の行にあったRL-CLS-002へのリンクと、本文とRSBの「B/X対応の」魔術師機能を持つエルフという呼び方を除き、ISS-000126でオーナーが承認した呼び方「エルフのファイター兼マジック・ユーザー」とした。種族だけでは対象にならない条件は残した。オーナーの確認事項とする。"
  - "エルフの対象条件と、無力になったときの行動はRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名フィーブルマインド（T0691）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-11-26T08:48Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">フィーブルマインド</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー5レベル |
| 射程 | 240'（73.2m） |
| 持続時間 | <span class="spell-name">ディスペル・マジック</span>で打ち消されるまで |
| 効果範囲 | マジック・ユーザーまたはエルフ1人 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブに-4。成功すると効果なし |

<span class="spell-name">フィーブルマインド</span>は、魔法の使い手から思考力を奪う呪文である。

術者から240フィート（73.2m）以内の、マジック・ユーザーかエルフ1人が対象になる。それ以外の生物やクラスには効かない。

対象は<span class="saving-throw">【呪文】</span>セーブを-4の修正付きで行う。失敗すると、ものを考えることも呪文を使うこともできなくなり、無力になる。この状態は、<span class="spell-name">ディスペル・マジック</span>で打ち消されるまで続く。

## [RoT] 対象になるエルフ

対象になるエルフは、エルフのファイター兼マジック・ユーザーである。エルフであるだけでは対象にならない。

## [RoT] 無力になったときの行動

作戦を立てたり、複雑な命令をこなしたりするなど、意思決定を要する行動はできない。危険から離れる、身をかばうといった単純な反応が可能かは、状況に応じてGMが判断する。この状態を理由とする固定のACや命中の修正は加えない。
