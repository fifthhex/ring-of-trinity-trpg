---
schema_version: ms-0.5
id: ms-spell-detect-evil
type: spell
title: ディテクト・イーヴル
language: ja
status: generated
source_content:
  - path: content/ja/spell/detect-evil.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBのクレリック版とマジック・ユーザー版の2表を、クラスごとの列を持つ1つの表にまとめた。値は変えていない。"
  - "光が術者にだけ見えることはRSBで[RoT]のため、[RoT]の節に分けた。"
  - "Contentの本文にある「取り決めがなければ、GMがその場で判断する」は、本文どおり残した。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名ディテクト・イーヴル（T0615）は用語集でdraftであり、表記の承認を確認していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
  - "2026-12-02、ISS-000416の修正として（オーナーのUser commentによる）、光らないものの例から理由づけを除き、文を組み直した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000431・ISS-000426の修正として（オーナーのUser commentによる）、光らないもの（機械仕掛けでないものを含む物理的な罠と毒）を、悪の判断の説明から切り離して探知の対象外として示した。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">ディテクト・イーヴル</span>

| 項目 | クレリック | マジック・ユーザー |
| --- | --- | --- |
| クラス・レベル | クレリック1レベル | マジック・ユーザー2レベル |
| 射程 | 120'（36.6m） | 60'（18.3m） |
| 持続時間 | 6ターン | 2ターン |
| 効果範囲 | 術者から120'（36.6m）以内 | 術者から60'（18.3m）以内 |
| セーブ | なし | なし |

<span class="spell-name">ディテクト・イーヴル</span>は、悪の気配を見つける呪文である。

持続時間の間、射程内にいる悪意を持つ生物と、悪の魔法がかけられた物体が光って見える。わかるのは悪の気配だけで、相手が何を考えているかまではわからない。物理的な罠は、機械仕掛けかどうかにかかわらず、それ自体では光らない。毒も光らない。

何を悪とみなすかはGMが決める。あらかじめプレイヤーと話し合っておくとよい。取り決めがなければ、GMがその場で判断する。アラインメントが混沌でも、悪であるとは限らない。

射程と持続時間はクラスによって違う。クレリックの場合は射程120フィート（36.6m）・6ターン、マジック・ユーザーの場合は射程60フィート（18.3m）・2ターンである。

## [RoT] 光が見える者

この呪文による光は、術者にだけ見える。対象自身や術者以外の者には見えない。見つけた対象を仲間に知らせるには、術者が伝える。
