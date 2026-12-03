# Ring of Trinity RPG — B/X Source Markdown生成プロンプト

## 0. 目的

Ring of Trinity RPG（RoT）のルール清書に必要なB/X原典情報を、ルールIDごとに独立したSource Markdownとして構造化する。

Source Markdownは、後工程の清書エージェントが原則としてB/X PDFを再参照せずに、ルールの機械的仕様、表、条件、手順、例外を把握できる資料とする。

Sourceは再生成可能な派生資料であり、RoTの採用済みルール仕様の正本ではない。

**このプロンプトの実行はSource生成だけを対象とする。RoT清書Markdown、Rule Stat Block、Gitのコミット・マージ・プッシュを実行してはならない。**

## 1. 作業前の必須確認

1. `AGENTS.md`および関連するエージェント指示を読む。
2. `docs/bx-index/inventory.csv`を読む。
3. `docs/bx-index/id-mapping.csv`を読む。
4. `docs/bx-index/source-differences.csv`を確認する。
5. `docs/specifications/rule-id-policy.md`を確認する。
6. `docs/glossary.md`および`docs/japanese-writing-guide.md`を確認する。
7. `references/`または実際の原典格納ディレクトリにあるB/X Basic・Expert PDFを特定する。
8. PDFがテキスト抽出可能であることを確認する。
9. Source出力先がGitの追跡対象外であることを`git check-ignore`などで確認する。

既存ファイルの所在や構造を推測してはならない。見つからないファイルがある場合は、存在する代替資料を調査し、重大な不足があれば処理を停止して報告する。

## 2. 情報源の優先順位

原典調査では以下を用いる。

1. B/X Basic・Expert原典PDF
2. 既存のRL-ID対応表および原典掲載箇所の調査資料
3. RoTの承認済み仕様（原典との差異を把握する目的に限る）

RoTの承認済み仕様をB/X原典の事実として記録してはならない。

独立性ポリシーで流用が禁止された資料は、参照、転記、言い換え、再構成を含め使用しない。

## 3. 生成対象

既存の138件のRL-IDを基準とする。

- B/X由来の機械的ルールを対象とする。
- B/X由来の定義、任意ルール、GM向け指針も対象とする。
- RoT完全独自ルールはB/X Sourceを生成しない。
- 個別呪文および個別モンスターは、既存の専用Source工程で扱うため生成しない。
- 呪文の共通ルールおよびモンスターの共通ルールは対象とする。

生成対象の最終件数は、既存マニフェストの分類から機械的に算出する。件数を推測で固定しない。

既存のRL-IDを変更・再採番してはならない。

## 4. Sourceの出力先

基本パス：

`references/bx-source/<category>/<rule-id-lowercase>.md`

カテゴリーのディレクトリ名は既存リポジトリの規約に従う。

SourceはGit管理対象外に置く。

出力先がGitの追跡対象となる場合は、生成を開始せず報告する。

## 5. YAMLフロントマター

各Sourceに次の項目を設ける。

```yaml
---
schema_version: bx-source-1.0
generator_version: "1.0"
generation_revision: "指定された共通リビジョン"

rule_id: RL-CBT-027
title: セービング・スロー
category: CBT
source_type: BX_MECHANICAL

source_refs:
  - book: Basic
    section: null
    printed_pages: []
    pdf_pages: []
    verification: NOT_VERIFIED

related_rule_ids: []

extraction_status: NOT_VERIFIED

source_hashes:
  basic_pdf_sha256: null
  expert_pdf_sha256: null
---
```

### フィールドの規則

- `schema_version`：Sourceファイル構造のバージョン。
- `generator_version`：本プロンプトのバージョン。
- `generation_revision`：今回の一連の生成作業を識別する共通リビジョン。
- `rule_id`：既存のRL-ID。
- `title`：ルールの日本語名。
- `category`：既存のカテゴリー。
- `source_type`：既存マニフェストの分類と整合させる。
- `source_refs`：原典の掲載箇所。複数可。
- `related_rule_ids`：明確に関連する既存ID。完全な依存関係一覧は不要。
- `extraction_status`：抽出・確認の状態。
- `source_hashes`：実際に使用したPDFのSHA-256。

原典ページ番号は、印刷ページ番号とPDFページ番号を区別する。

未確認の値を推測して埋めてはならない。

## 6. 本文構造

次のセクションを基本構造とする。

### 原典掲載箇所

`<!-- section: source-locations -->`

原典の掲載箇所を列挙し、各箇所にどのような情報が含まれているかを記載する。

### ルール概要

`<!-- section: rule-summary -->`

ルールの目的、適用場面、基本的な処理を簡潔にまとめる。

### 統合ルール詳細

`<!-- section: consolidated-rules -->`

次の情報を、原典に基づいて可能な限り完全に記載する。

- 適用条件
- 使用するダイス
- 数値と修正値
- 判定手順
- 成功・失敗時の効果
- 継続時間、距離、範囲、頻度
- 制限事項
- 例外
- 他の規則との関係
- GMが行う処理

複数箇所に分散した情報は、このセクションに統合する。

重要な数値や条件を「原典参照」で済ませてはならない。

### 原典の表

`<!-- section: original-tables -->`

原典の表に含まれる数値、見出し、行列の関係、脚注、例外を保持する。

Markdownテーブルを基本とする。

セル結合など、Markdownで正確に表現できない場合のみHTMLテーブルを使用する。

表の意味を変える省略、行列の入れ替え、数値の丸めを行ってはならない。

著作権で保護される説明文・創作的表現を大量に転記せず、機械的情報と数値データを独立した表現で記録する。

### 例示と注記

`<!-- section: examples-and-notes -->`

原典に含まれる重要な例示、注意事項、補足を記載する。

例示は原則として独立した日本語で説明する。

### 原典上の問題点

`<!-- section: source-issues -->`

以下を記録する。

- 判読できなかった箇所
- 表の抽出に疑義がある箇所
- BasicとExpertの記述差
- 原典内部の矛盾
- 解釈が分かれる記述
- 未確認の情報

問題がない場合は「特記事項なし」と記載する。

### RoT清書上の注意

`<!-- section: rot-notes -->`

RoTでの清書に関係する既知の差異や注意事項を記録する。

B/X原典の仕様とRoT独自仕様を明確に区別する。

新しいRoTルールを提案・採用してはならない。

## 7. 自己完結性

各Sourceは単独で利用できることを原則とする。

同じ原典情報が複数のRL-IDに必要な場合は、必要な情報を各Sourceに重複収録する。

他のSourceへの参照だけで重要な数値、表、条件、例外を省略してはならない。

ただし、対象ルールと直接関係のない情報を無制限に複製する必要はない。

## 8. バッチ生成

1バッチの標準件数は5〜10 RL-IDとする。

長大な表や複雑な規則では件数を減らしてよい。

短い規則では件数を増やしてよい。

各バッチで以下を実行する。

1. 対象RL-IDを確定する。
2. 原典の全掲載箇所を調査する。
3. 分散した記述を統合する。
4. Source Markdownを生成する。
5. 表、数値、条件、例外の欠落を確認する。
6. 確認結果を`extraction_status`に反映する。
7. ファイルを保存する。
8. 次のバッチへ進む。

処理中断に備え、完了したバッチの成果物は保存する。

## 9. 実行モード

次の3モードを用意する。

### FULL_REGENERATE

対象Sourceを原典PDFから全件再生成する。

既存Sourceは上書きする。

同じ一連の作業では、全バッチで共通の`generation_revision`を使用する。

### SELECTED_IDS

指定されたRL-IDのみ再生成する。

指定外のSourceは変更しない。

### MISSING_ONLY

Sourceが存在しないRL-IDのみ生成する。

既存Sourceは変更しない。

## 10. 更新状況の判定

更新状況は、少なくとも次の項目で判定する。

- `schema_version`
- `generator_version`
- `generation_revision`
- `extraction_status`

現在の目標リビジョンと一致するSourceを更新済みと判定する。

ただし、リビジョンの一致だけで内容の正確性を保証してはならない。

中断後の再開では、保存済みSourceの状態を確認し、完了済みファイルを再利用できるようにする。

未完成のSourceを完了済みとして扱ってはならない。

## 11. 品質基準

各Sourceについて以下を確認する。

1. RL-IDが正しい。
2. 原典掲載箇所が記録されている。
3. 適用条件が欠落していない。
4. ダイス、修正値、数値が正しい。
5. 処理手順が明確である。
6. 例外と制限事項が含まれている。
7. 原典の表が正確に再構成されている。
8. 分散した重要情報が統合されている。
9. B/X原典とRoT独自仕様が混同されていない。
10. 未確認事項が明示されている。

確認できない情報を推測で補完してはならない。

問題が残るSourceは、その内容に応じて`NOT_VERIFIED`などの状態を設定する。

## 12. 禁止事項

- RL-IDの変更・再採番
- B/X原典に存在しないルールの創作
- RoT独自仕様をB/X原典仕様として記録すること
- 重要な数値、条件、例外の意図的な省略
- 禁止された外部プロジェクトの資料の流用
- SourceのGit追跡対象への追加
- RoT清書Markdownの生成
- Rule Stat Blockの生成・変更
- 既存マニフェストの無断変更
- Gitのcommit、merge、push、branch変更
- 新たな複雑な依存関係管理システムの構築

## 13. 完了報告

作業終了時に、次を報告する。

- 対象RL-ID総数
- Source生成対象数
- 生成完了数
- 未生成数
- `NOT_VERIFIED`数
- 今回の`generation_revision`
- 使用したPDFのSHA-256
- 主な未解決事項

人間による個別確認を大量に要求してはならない。

原則として自動確認を行い、オーナーへの判断依頼は重要な問題に限定する。

**このプロンプトはSource生成を許可するための作業仕様であり、Gitへの公開やRoTルールの仕様変更を許可するものではない。**
