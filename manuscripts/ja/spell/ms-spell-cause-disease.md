---
schema_version: ms-0.5
id: ms-spell-cause-disease
type: spell
title: コーズ・ディジーズ
language: ja
status: generated
source_content:
  - path: content/ja/spell/cause-disease.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - 死に至るまでの日数（2d12日）はRSBで[RoT]のため、[RoT]の節に分けた。
  - 通常呪文キュア・ディジーズとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。
  - 呪文名コーズ・ディジーズ（T0716）は用語集でdraftであり、表記の承認を確認していない。
  - "ISS-000317（2026-11-26、オーナーが範囲を呪文・モンスターの原稿全体に広げて採用）により、本文の数値の符号と、式の演算子（ダイス式・持続時間・経験点）の＋・－を、日本語記述ガイド§7.1の半角にそろえた。値は変えていない。"
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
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

## [互換] <span class="spell-name">コーズ・ディジーズ</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | クレリック3レベル |
| 射程 | 30'（9.1m） |
| 持続時間 | 永続（治されるまで） |
| 効果範囲 | 生物1体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">コーズ・ディジーズ</span>は、相手を重い病にかからせる呪文である。

術者から30フィート（9.1m）以内の生物1体が対象になる。対象は<span class="saving-throw">【呪文】</span>セーブを行い、失敗すると病にかかる。

病にかかった者は、命中ロールに-2の修正を受ける。傷を魔法で治すことはできず、自然に治るのにも通常の2倍の時間がかかる。<span class="spell-name">キュア・ディジーズ</span>で治されなければ、やがて死ぬ。

この呪文は<span class="spell-name">キュア・ディジーズ</span>の逆呪文である。

## [RoT] 死に至るまでの日数

病にかかった者は、<span class="spell-name">キュア・ディジーズ</span>で治されなければ、2d12日後に死ぬ。
