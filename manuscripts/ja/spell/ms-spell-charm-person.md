---
schema_version: ms-0.5
id: ms-spell-charm-person
type: spell
title: チャーム・パーソン
language: ja
status: generated
source_content:
  - path: content/ja/spell/charm-person.md
origin: derived
optional_rule: false
ms_unresolved: []
notes:
  - 2026-11-25の生成（Claude Code、prompts/content-to-manuscript-spell-monster.md、2026-11-25にオーナーが承認した試作の形式）。
  - 代表例にない人型の生物の扱いはRSBで[RoT]のため、[RoT]の節に分けた。
  - 持続時間は、RSBの「下記の再セーブに成功するまで」を「再セーブに成功するまで」とした。再セーブの説明は同じ原稿の本文にある。
  - Contentのeditorial_decisions：マジック・ユーザーの呪文はエルフも魔術師機能（RL-CLS-002）で使うため、クラス欄はマジック・ユーザーだけを記す。
  - 呪文名チャーム・パーソン（T0648）は用語集でdraftであり、表記の承認を確認していない。
  - AIによる生成。生成者の自己確認のみ。独立意味監査は未実施。
  - "2026-12-02、ISS-000414の修正として（オーナーのUser commentによる）、人型の生物の代表例を対象の説明から再セーブの知力帯の説明へ移し、術者を守る効果と命令の文を組み直した。代表例の10種と知力帯は変えていない。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
  - "2026-12-02、ISS-000426の修正として（オーナーのUser commentによる）、魅了中の行動、命令、再セーブを、それぞれ探せる箇条書きの項目に分けた。知力区分と頻度、代表例は変えていない。条件・対象・程度・数値は変えていない。Content MDとVFMも同じ文にそろえた。"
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

## [互換] <span class="spell-name">チャーム・パーソン</span>

| 項目 | 内容 |
| --- | --- |
| クラス・レベル | マジック・ユーザー1レベル |
| 射程 | 120'（36.6m） |
| 持続時間 | 再セーブに成功するまで |
| 効果範囲 | 人間または人型の生物1体 |
| セーブ | <span class="saving-throw">【呪文】</span>セーブ |

<span class="spell-name">チャーム・パーソン</span>は、人間や人型の生物1体を術者の味方にする呪文である。

この呪文は、術者から120フィート（36.6m）以内にいる人間か人型の生物1体にかけられる。アンデッドとオーガより大きい生物は対象外となる。

選ばれた生物は<span class="saving-throw">【呪文】</span>セーブを行う。成功すれば魅了されない。

セーブに失敗した対象は魅了され、次のように扱う。

- **魅了中の行動**：対象は術者を親しい味方とみなす。術者を脅かすと対象が考えるものからは、何からでも術者を守ろうとする。
- **命令**：対象は、理解できる言語で伝えられた術者の命令に、たいてい従う。ただし、アラインメントや習性に反する命令には逆らうことがあり、自害を求める命令は拒む。
- **再セーブ**：対象は知力に応じて<span class="saving-throw">【呪文】</span>セーブを繰り返し、成功すれば魅了が解ける。頻度は、知力13〜18なら毎日、9〜12なら週に1回、3〜8なら月に1回である。人型の生物の代表例であるオーガ、コボルド、ゴブリン、スプライト、ノーム、ノール、バグベア、ピクシー、ホブゴブリン、リザード・マンは、知力9〜12として扱う。

<span class="spell-name">ディスペル・マジック</span>でも魅了を解除できる。

## [RoT] 代表例にない人型の生物

代表例にない人型の生物で知力値が設定されていないもの（たとえば知力値のないオークやトログロダイト）も、知力9〜12として扱い、週に1回再セーブを行う。
