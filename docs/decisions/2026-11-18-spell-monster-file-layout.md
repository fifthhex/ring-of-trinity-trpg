# 決定記録：個別呪文・個別モンスターの配置とファイル名

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 決定日 | 2026-11-18 |
| 決定者 | プロジェクトオーナー |
| 対象 | 個別呪文・個別モンスターのSource MD・Content MD・Manuscript MDの配置、ファイル名、識別子 |
| 決定状態 | オーナー承認済み |
| 承認の根拠 | オーナーによる明示的な指示（2026-11-18。配置とファイル名の提案に対する回答、Manuscriptのファイル名の指定、「モンスターも同じでよい」、作業開始の「OK続けて」）。同日、逆呪文を別ファイルにすること、および「通常呪文」の呼び方をオーナーが指示し、決定内容4を改めた |

## 決定内容

1. **配置：** 呪文とモンスターは、カテゴリやレベルでフォルダを細かく分けない。

   | 段階 | 個別呪文 | 個別モンスター |
   | --- | --- | --- |
   | Source MD | `references/bx-source-spell/<slug>.md` | `references/bx-source-monster/<slug>.md` |
   | Content MD | `content/ja/spell/<slug>.md` | `content/ja/monster/<slug>.md` |
   | Manuscript MD | `manuscripts/ja/spell/ms-spell-<slug>.md` | `manuscripts/ja/monster/ms-monster-<slug>.md` |

2. **slug：** B/Xの英語名を小文字にし、英数字以外をハイフンに置き換える。フィートを表す`'`は削除する。連続するハイフンは1つにまとめ、先頭と末尾のハイフンは除く。
   - 例：Cure Light Wounds → `cure-light-wounds`、Silence 15' Radius → `silence-15-radius`
3. **識別子：** 拡張子を除いたファイル名を識別子とする。Content MDでは`rule_id`（RL-ID）の代わりにこれを使う。Manuscript MDでは`ms-spell-<slug>`・`ms-monster-<slug>`を原稿IDとし、`MS-SPL-`・`MS-MON-`＋6桁の予約と、その連番採番（M05-D01）は使わない。
4. **呪文の単位：**
   - 逆呪文は、通常呪文（反転していない呪文）とは別のファイルにする。ファイル名は、逆呪文のB/Xの英語名から作ったslugとする（例：`darkness.md`）。名前が思い出せない逆呪文も、その名前から直接探せるようにするためである。
   - 逆呪文のファイルにも、射程・持続時間などのデータをすべて記す。B/Xの「特記がなければ通常呪文と同じ」に頼らない。
   - 通常呪文と逆呪文の本文には、互いの関係を1文で記す（例：「この呪文の逆呪文はダークネスである。」「この呪文はライトの逆呪文である。」）。呪文名は`docs/japanese-writing-guide.md`第8.1節の呪文名タグで示し、括弧は付けない。
   - B/X原典は逆呪文を通常呪文の項目の中に記すため、Source MDは分けない。逆呪文のContent MDは、通常呪文のSource MDを参照する。
   - 反転していない呪文は「通常呪文」と呼ぶ。
   - クレリックとマジック・ユーザーの両方に同じ名前の呪文がある場合は、1ファイルにまとめる。クラスによって値が違う場合は、ファイルの中で分けて記す。
5. **Source MDの抽出方法：** ファイル名が上記の形式であれば、抽出方法は作業者に任せる。

## 適用範囲と制限

- 本決定は配置・ファイル名・識別子と呪文の単位を定める。個別呪文のContent MDの形式は、同日のオーナー承認により`content-md-schema.md`第3.1節で定めた。個別モンスターのContent MDの形式は、2026-11-19のオーナー承認により同第3.2節で定めた。個別呪文・個別モンスターのManuscript MDのFrontmatter・本文の構造は未決定である。
- 一般ルール（RL-ID、`MS-RUL-`＋6桁）の配置と採番は変更しない。
- B/X Source MDは`references/`の下に置き、従来どおり非公開とする。
- ゲームの機械的仕様、呪文名・モンスター名の日本語表記を承認するものではない。

## 仕様への反映

- `docs/specifications/manuscript-md-schema.md`：§4・§5・§6・§26.1のIMP-08
- `docs/specifications/rule-id-policy.md`：§7
- `docs/specifications/content-md-schema.md`：§1、§3、§3.1（個別呪文の形式）

`scripts/manuscript/identity.mjs`は`MS-(RUL|SPL|MON)-`＋6桁を前提とする。個別呪文・個別モンスターのManuscript MDを作る前に、本決定に合わせる必要がある。
