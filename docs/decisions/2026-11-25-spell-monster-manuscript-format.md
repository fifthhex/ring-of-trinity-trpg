# 決定記録：個別呪文・個別モンスターのManuscript MDの形式

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-25 |
| 決定者 | プロジェクトオーナー |
| 対象 | `manuscripts/ja/spell/`と`manuscripts/ja/monster/`の原稿のFrontmatterと本文構造（`docs/specifications/manuscript-md-schema.md`のIMP-08） |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-25、Claude Codeとの会話）。呪文はクラウドキルとブレスの試作に対して「確認した。問題ない」。モンスターはマストドンとバットの試作に対して、セーブの基準・象牙の価値・GM裁定の指針を指す書き方・`ms_unresolved`の4点を承認。仕様の古い記述を直すことについて「修正してください」 |

## 決定内容

### 共通のFrontmatter

`ms-0.5`の項目から、`primary_rule`と`included_rules`を除いたものを使う。

- `id`：`ms-spell-<slug>`または`ms-monster-<slug>`（[2026-11-18の決定](2026-11-18-spell-monster-file-layout.md)）
- `type`：`spell`または`monster`
- `source_content`：出典Content MDのパスだけ
- `origin`：`derived`
- `ms_unresolved`：Content MDの`unresolved_issues`をすべて写す
- `notes`：除いた参照、言い換えの判断、Content MDの`editorial_decisions`と`terminology_notes`、生成の記録、独立監査が未実施であることを記す
- `editorial`：`reference_review`、`rsb_review`、`publication_review`を置く

### 呪文の本文

1. `<!-- ms-part: rules -->`
2. `## [互換] <span class="spell-name">呪文名</span>`の下に、クラス・レベル、射程、持続時間、効果範囲、セーブの表と、基本ルールの文を置く。クレリック版とマジック・ユーザー版は、クラスごとの列を持つ1つの表にまとめる。ただし、両クラスで効果が完全に同じ（クラス・レベル以外の値がすべて同じ）呪文は、二重に書くと冗長なため、クラスごとの列に分けず、クラス・レベルの行に両クラスを並べた1列の表とする（2026-11-26のオーナー決定。ISS-000291、000297、000306、000309をRejectedとした判断）。
3. Content MDのRSBで`[RoT]`の事項は、別の`## [RoT] ...`の節に置く。`[互換]`と`[RoT]`の両方にある条件は、`[RoT]`の節でだけ説明する。表の値が`[RoT]`にしかない場合は、表の欄を「[RoT]の節で定める」とする。
4. RoT独自の呪文は、見出しを`## [RoT]`とする。

### モンスターの本文

1. `<!-- ms-part: rules -->`
2. `## [互換] モンスター名`の下に、HD、移動、攻撃、ダメージ、出現数、モラール、財宝タイプ、アラインメント、経験点の表（種類が複数なら種類ごとの列）と、基本ルールの文を置く。`[互換]`の大きさも同じ表に入れる。
3. `## [RoT] AC・セーブ・大きさ`の表に、上昇型AC、セーブの基準、5分類のセーブ修正値、`[RoT]`の大きさを置く。セーブの基準は、Content MDの「セーブ（B/Xの指定）」の行で、修正値と照合するために残す。
4. Content MDの`[RoT]`の規則の節、`## [RoT] 兆候`を置く。
5. Content MDにGM裁定の指針がある場合は、`<!-- ms-part: gm-guidance -->`の後に`## GM裁定の指針`を置く。
6. RSBの`[互換]`特殊能力の表は、同じ内容が基本ルールの文にあるため置かない。

### 表の「下記参照」と、原稿の中を指す書き方

- 表の欄の「下記参照」は、同じ項目の本文にある内容で書き直す（例：「象牙（牙1本200〜800gp）」）。
- 自分の項目のGM裁定の指針を指すときは、「この項目のGM裁定の指針で扱う」と書く。

## 承認の範囲

- この決定は原稿の形式だけを定める。ゲームの規則、数値、用語の承認を含まない。
- 変換の手順は`prompts/content-to-manuscript-spell-monster.md`、監査での扱いは`prompts/manuscript-independent-audit.md`の§10による。

## 反映したもの

- `docs/specifications/manuscript-md-schema.md`の§4とIMP-08
- `prompts/content-to-manuscript-spell-monster.md`の§0と§6
