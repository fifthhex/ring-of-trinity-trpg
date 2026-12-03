---
schema_version: ms-0.5
id: ms-spell-read-magic
type: spell
title: リード・マジック
language: ja
status: generated
source_content:
  - path: content/ja/spell/read-magic.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - "2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。"
  - "RSBの効果の行と本文にあった巻物の読解と使用（RL-TRS-007）へのリンクの文（巻物の読解や使用の条件はそちらに従う）を除いた。リンク先の内容は取り込んでいない。この呪文の効果の記述は、リンクを除いても欠けない。"
  - "リード・ランゲージズとの関係は、呪文名による関係文として本文に残した（仕様§10で呪文名は参照に当たらない）。"
  - "Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。"
  - "呪文名リード・マジック（T0653）は用語集でdraftであり、表記の承認を確認していない。"
  - "ISS-000308（2026-11-26、オーナーが案1を採用）により、巻物を読んで使うための条件は巻物の読解と使用の共通規則によることを、規則の名前で示した。リンクとRL-IDは置かず、参照先の資格の規定は写していない。"
  - "AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。"
editorial:
  reference_review:
    status: pending
    record: null
  rsb_review:
    status: done
    record: null
    audited_at: "2026-12-03T10:02Z"
    auditor: "Codex"
  publication_review:
    status: not_requested
    evidence: null
---

<!-- ms-part: rules -->

## [互換] <span class="spell-name">リード・マジック</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 0 |
| 持続時間 | 1ターン |
| 効果範囲 | 術者 |
| セーブ | なし |

<span class="spell-name">リード・マジック</span>は、魔法の文字を読めるようにする呪文である。

魔法の言葉やルーンは、マジック・ユーザーであっても、なじみのないものは読めない。1ターンの間、術者は品物や巻物に書かれたそうした文字を読み、理解できる。一度この呪文で読んだものは、それ以後は呪文なしで読める。巻物を読んで使うための条件は、巻物の読解と使用の共通規則による。

マジック・ユーザーやエルフの呪文書も、持ち主でなければこの呪文がないと読めない。未知の一般の言語や暗号には<span class="spell-name">リード・ランゲージズ</span>を使う。
