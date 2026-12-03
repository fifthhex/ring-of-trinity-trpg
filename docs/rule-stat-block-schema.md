# Rule Stat Blockのデータ構造仕様（rsb-0.4・正式版）— Ring of Trinity RPG

- 状態: **rsb-0.4のオーナー承認の報告あり／決定記録の実在はNOT VERIFIED**。本書の記述だけを承認の独立した証拠としない。
  - rsb-0.2の根拠として挙げられた `docs/decisions/2026-10-28-rule-stat-block-schema-final.md` は未配置との報告がある。
  - rsb-0.3の根拠として挙げられた `docs/decisions/2026-10-28-pass0-stage-b-final-design.md` は未配置との報告がある。
  - rsb-0.4の根拠として挙げられた `docs/decisions/2026-10-28-rule-stat-block-value-references.md` は未配置との報告がある。
  - B4-03の根拠として挙げられた `docs/decisions/2026-10-28-pass0-stage-b4-final-architecture.md` は未配置との報告がある。
- 検証環境（**現行リポジトリでは未配置との報告／実行結果NOT VERIFIED**）:
  - JSON Schema予定パス: `schemas/rule-stat-block.schema.json`（draft 2020-12）
  - 外部仕様登録簿予定パス: `schemas/rsb-spec-registry.json`
  - 検証器予定パス: `scripts/validate_rsb.mjs`（設計時の依存関係: `yaml` 2.9.1、Ajv 8.20.0）
  - テスト予定パス: `scripts/tests/test_validate_rsb.mjs`
- 以下の検証条件は**仕様上の要件**であり、現在のファイル群で実行・合格したことを意味しない。
- 以前の版と研究段階の候補はPass 0の作業履歴に属する。現在の `docs/` に存在することは確認していない。本書がrsb-0.4の仕様書である。

**本書が規定する対象は、データの形式と検証の規則である。承認の証拠確認は別途必要である。** 個々の規則の内容・数値・採用値・互換分類を承認しない。それらは、Rule Stat Blockの審査で、規則ごとに承認する。

## 1. 責任範囲と意味の正本（S-05）

以下の独立YAML方式と、§16の一般ルールContent MD方式を区別する。独立YAML版RSBとその生成・検証環境は本書に仕様があるが、現行リポジトリで実装済みとは扱わない。一般ルールの出版入力と表示用RSBの関係は§16.5に従う。

### 1.1 置き場所

| 置き場所 | 持つもの | 持たないもの |
|---|---|---|
| YAML（`content/data/rules/<category>/<slug>.yaml`、共通基礎は `content/data/rules/general/game-basics.yaml`（対応するYAMLが必要な場合）） | 機械的仕様の正本。値、ダイス、判定方式、条件・手順・効果・例外の構造、DMの判断条件、規則間の依存、分類、承認状態、言語ごとの短い文言 | 長い説明、例、GM向けの助言 |
| Markdown（日本語: `content/ja/rules/<category>/<slug>.md`、英語: 将来の対応パスは未確定） | 言語別の清書本文、GM指針、Rule Stat Blockの挿入指示、値の参照 | 機械的仕様の定義。YAMLにない値 |
| 表示用Rule Stat Block | ビルド時にYAMLから生成する | 保存しない。第二の正本にしない |
| 組版用マニフェスト | 章、順序、表示条件、ラッパー、紙面の参照節（RF） | 機械的な依存関係 |

### 1.2 意味の優先順位

1. **言語に依存しない構造化データ**（YAMLの値・ダイス・判定方式・要素の構造）。構造化できる機械的仕様の正本である。
2. **YAML内の日本語の文言**（`i18n.ja`）。構造化できない意味（`meaning_basis: TEXT`）について、現段階の基準とする。
   - ただし、既存のApproved仕様より優先しない。
3. **言語別のMarkdown**。清書本文、説明、GM指針を担う。機械的仕様を独立して変えない。

- 英語版は、将来の制作時に、同じ要素IDと同じ機械的仕様に対応させる。
- 日本語と英語で意味が異なる場合は、差分を検出して報告する。値の参照の食い違いは、検証器が検出する（V16）。文言の意味の比較は、人が行う。
- 自動翻訳や自動修正によって、機械的仕様を変えてはならない。
- **将来の言語間の優先順位は、本書では固定しない**（AGENTS.md §6）。上の2は、現段階の作業上の基準であり、日本語版を将来の翻訳に対して優先させる決定ではない。

### 1.3 YAMLと清書本文が矛盾した場合

1. YAMLを確認し、承認済みの仕様に従って直す。多くの場合はMarkdownを直すが、YAMLが誤っている場合はYAMLを直す。
2. YAMLの内容が未承認（`approval.content` がAPPROVEDでない）の場合、YAMLの値を理由に、既存のApproved仕様や承認済みの本文を変えてはならない。
3. 承認済みの外部仕様（例：セービング・スロー v0.1b）とYAMLが矛盾した場合は、外部仕様が優先する。YAMLはその値を複製せず、参照する。

## 2. ファイルの形式と構造

### 2.1 YAML

データファイルは、通常のYAML 1.2の構文で書く。JSONの構文に限定しない。マッピング、シーケンス、フロー形式、コメント、文字列、数値、真偽値、null、複数行の文字列（`|`・`>`）、日本語・英語のUnicode文字列を使える。

検証器の読み込みの設定と制限（Y1）：

| 項目 | 扱い |
|---|---|
| 版とスキーマ | YAML 1.2、coreスキーマ（`yes`・`no`・`on`・`off` は文字列になる） |
| 重複キー | ERROR |
| 構文の誤り | ERROR |
| アンカー・エイリアス | 使わない（ERROR）。無制限の展開を防ぐため |
| マージキー（`<<`） | 無効。`<<` は通常のキーとして扱う（マージには別名が必要なので、上の制限でも使えない） |
| 明示的なタグ | coreスキーマのタグ（`!!str`・`!!int`・`!!float`・`!!bool`・`!!null`・`!!map`・`!!seq`）だけ。その他のタグ（`!custom`、`!!binary`、`!!timestamp` など）はERROR |
| 文書の数 | 1ファイルに1文書 |
| 変換後の値の型 | 文字列・有限の数値・真偽値・null・配列・通常のオブジェクトだけ |

処理の順序：

1. 読む
2. 構文と型を検証する（Y1）
3. 重複キーなどを検出する（Y1）
4. JavaScriptのデータに変換する
5. AjvでJSON Schemaを検証する（SCHEMA）
6. RoT独自の検証をする（V1〜V20、M1〜M6）
7. 結果を報告する

Y1がERRORの場合、それ以降の検証はNOT_VERIFIEDとする。

### 2.2 構造

1ファイルは1単位（`MU-`）に対応する。

```yaml
schema_version: "rsb-0.4"
unit_id: MU-<区分>-nn
markdown: {ja: <path>, en: <path|null>}
rules: [<rule>, ...]        # 機械的規則だけ。マニフェストの順序に従う（V18）
i18n:
  ja: {<text_id>: <string>, ...}
  en: {<text_id>: <string>, ...}   # 英語版の制作まで空でよい（B4-08）
```

## 3. 識別子

| 識別子 | 形式 | 一意の範囲 |
|---|---|---|
| 規則 | `RL-<区分>-nnn` | 全体 |
| 単位 | `MU-<区分>-nn` | 全体 |
| 値のkey | `[a-z][a-z0-9_]*` | 規則の中の、名前空間ごと。採用値（`adopted_values`、名前空間 `v`）と原典値（`source_values`、名前空間 `src`）は別の名前空間で、同じkeyを持ってよい（§5） |
| 要素 | `<種類>.<名前>`。種類は `cond`・`step`・`eff`・`exc`・`dm`・`tbl` | 規則の中（すべての種類を通して） |
| 文言のID（`text_id`） | `<規則ID>/<要素ID>`、`<規則ID>/name`、`<規則ID>/note.<名前>` | 全体 |
| 外部仕様 | `spec:<名前>`。`schemas/rsb-spec-registry.json` に登録されたものだけ | 全体 |

- `conditions` の要素は `cond.`、`procedure` は `step.`、`effects` は `eff.`、`exceptions` は `exc.`、`dm_determined` は `dm.`、`tables` は `tbl.` で始める。
- 区分 `XXX` は、架空の例・テストの専用である。本番の検証（`--mode production`）では拒否する（V1）。
- 機械的仕様が一致するかは、識別子と構造化された値で判定する。文言どうしを比べて判定しない。

## 4. 規則（rule）

### 4.1 必須フィールド

| フィールド | 内容 | 条件 |
|---|---|---|
| `rule_id` | `RL-<区分>-nnn` | マニフェストに存在し、この単位に属すること。`RF-` は不可 |
| `name_id` | `<rule_id>/name` | 規則名の文言ID |
| `release` | `v2`・`v3` | マニフェストと一致 |
| `optional` | bool | マニフェストの選択ルールの区分と一致 |
| `classification` | §6 | 2つの軸と、分類の承認状態 |
| `source_refs` | `[{ref: "BX:B26", note_id?}]` | `compat_purpose=BX_COMPAT` なら1件以上 |
| `approval` | §7 | 配置と内容の承認を独立して持つ |

### 4.2 任意フィールド

- `source_values`、`adopted_values`（§5）
- `resolution`（§4.3）
- `conditions`、`procedure`（順序は `order`）、`effects`、`exceptions`（`applies_to` で対象の要素を指す）
- `dm_determined`（§4.5）
- `tables`、`depends_on`（§8）
- `source_difference_refs`（`SD-xx`）、`open_issues`
- `pending`：未記入の項目の明示（rsb-0.3）。値は `content`（規則の内容）と `dm_determined`（DMの判断条件）。§7.2の段階の規則に従う。

### 4.3 判定方式（`resolution`）

`method` は `D20_AT_OR_ABOVE`、`D20_AT_OR_BELOW`、`DX_IN_6`、`TABLE_ROLL`、`PERCENTILE`、`FIXED`、`DM_ADJUDICATED`、`EXTERNAL_SPEC` のいずれか。

- `dice`、`target`、`modifiers`、`natural` は、**採用値**のkeyで指定する（§5.1）。数値を直接書かない。
- `table` は同じ規則の `tbl.` を指す。
- `EXTERNAL_SPEC` は、登録済みの `spec_ref` を必ず持つ。外部仕様の値を複製しない。

### 4.4 条件・手順・効果・例外の要素

```yaml
- id: step.example
  kind: STATE | ACTION | TIMING | ROLL | APPLY_VALUE | REFERENCE_RULE | NARRATIVE
  params: {<名前>: <値のkey | 要素ID | 規則ID | 列挙値>}
  order: <1以上の整数>        # procedureで使う
  applies_to: <要素ID>        # exceptionsで使う
  text_id: RL-XXX-000/step.example
  meaning_basis: STRUCTURED | TEXT
```

- `APPLY_VALUE` は `params.value` に採用値のkeyを、`REFERENCE_RULE` は `params.rule` にマニフェストの規則IDを持つ。
- `meaning_basis: TEXT` の意味は、§1.2の順位に従う。

### 4.5 DMの判断条件（`dm_determined`）

```yaml
- id: dm.example
  governs: <要素ID | 採用値のkey>
  quantified: false
  origin: BX | ROT
  text_id: RL-XXX-000/dm.example
```

- マニフェストの `procedural_dm_conditions` がある規則は、段階に応じて扱う（V11、§7.2）。
- 原典のGM向けの助言・例示は、ここに入れない。Markdownの「GM指針〔原典の助言〕」に置く。

## 5. 値と値の参照

### 5.1 原典値と採用値（名前空間）

```yaml
source_values:      # B/Xの原典値（名前空間 src）
  - {key: <key>, value: <数値|文字列|範囲>, unit: <単位|null>, source_ref: "BX:X25", note_id: <text_id|null>}
adopted_values:     # RoTの採用値（名前空間 v）
  - {key: <key>, value: <値|null>, from_source_value: <原典値のkey|null>,
     status: UNDECIDED | PROPOSED | APPROVED, decision_ref: <決定記録|null>, source_difference_ref: <SD-xx|null>}
```

- 採用値（`v`）と原典値（`src`）は、別の名前空間である。同じkeyを持ってよく、それぞれ別の値を指す。各名前空間の中では、keyは一意である（V6）。
- 各値は、所属する規則ID・名前空間・keyの組で識別される。
- 規則の**構造化された機械的な参照**（`resolution`、`params.value`、`dm.governs`）は、すべて**採用値**を指す。原典値では満たせない（V6）。
- `from_source_value` は、同じ規則の原典値を指す。
- **名前空間の間で、自動の代替（フォールバック）をしない。** 採用値がないときに原典値を使わず、原典値がないときに採用値を使わない。
- 原典値を、承認なしにRoTの採用値として扱わない。採用値の承認は値ごとに管理し、規則の内容の承認とは独立している。
- `status: APPROVED` の採用値は、実在する決定記録を `decision_ref` に持つ（V7）。

### 5.2 値の参照記法（4形式）

文言（`i18n`）とMarkdownで値を参照する正式な記法は、次の4形式だけである。

| 記法 | 意味 |
|---|---|
| `{v:key}` | 現在の規則の、RoTの採用値 |
| `{src:key}` | 現在の規則の、B/Xの原典値 |
| `{v:RL-CBT-027.target}` | 指定した規則の、RoTの採用値 |
| `{src:RL-CBT-027.target}` | 指定した規則の、B/Xの原典値 |

- `RL-CBT-027` と `target` は例である。規則IDは正式マニフェストに存在しなければならない。keyは §3 の形式に従う。
- 名前空間は `v` と `src` だけである。その他（`{x:…}`、`{val:…}` など）はERRORとする。
- 形式に合わないもの（`{v:Key}`、`{v:}`、`{v:RL-CBT-027}`、`{v:rl-cbt-027.target}`、旧記法 `{{rsb:…}}`、閉じていない括弧など）はERRORとする。

### 5.3 参照の解決

| 場所 | 短縮形（`{v:key}`・`{src:key}`） | 規則IDで修飾した形 |
|---|---|---|
| YAMLの文言 | `text_id` が属する規則（`<規則ID>/…` の規則）。他の規則の同名keyと衝突しない | 同じ単位（同じYAMLファイル）の規則だけ |
| Markdown | 単位のYAMLの規則のうち、その名前空間にそのkeyを持つ規則が**1つだけ**の場合に限り、その規則に解決する。0件・2件以上はERRORとし、任意の規則を選ばない | その単位の規則だけ |

- 指定した規則に、その名前空間のkeyがなければERRORとする。異なる規則の同名keyで代替しない。
- **単位をまたぐ参照**（別の単位に属する規則の値の参照）は、現在の仕様では定義していない。検証器はERRORとする。必要になった場合は、正式マニフェストの依存関係（`depends_on`、関係ID）との整合のさせ方を決めてから追加する。
- 日本語と英語で、同じ `text_id` の値の参照の集合が異なる場合はERRORとする（V16）。比較の前に、短縮形を、その文言の規則IDで修飾した形にそろえる。

### 5.4 参照と承認状態

- 値を参照できることと、その値が承認されていることは別である。
- Draftでは、未承認の採用値を参照してよい。値は未承認のまま保持され、検証器は承認状態を変えない。
- Approvedの規則の文言が `{v:…}` で参照する採用値は、APPROVEDでなければならない（V15）。規則のすべての採用値もAPPROVEDである（V19）。
- Approvedの規則の文言が `{src:…}` で参照する原典値は、その値の `source_ref` が、値の属する規則の `source_refs` に含まれていなければならない（V15）。
- `{src:…}` は原典値の参照であり、原典値をRoTの採用値として承認するものではない。採用値が未承認なら、`{src:…}` だけを参照していても、Approvedの規則としてはERRORになる（V19）。
- JSON Schemaは、文言を文字列として扱うだけである。記法の構文と、参照先の解決は、検証器だけが確認する（V15、V16、M4）。

## 6. 分類（`classification`）

分類の体系は `docs/compatibility-markers.md` に従う。

```yaml
classification:
  compat_purpose: BX_COMPAT | ROT_ORIGINAL
  implementation_basis: BX_PROCEDURE | ROT_STRUCTURE | ROT_DESIGN | null
  note_id: <text_id|null>
  status: PROPOSED | APPROVED
  evidence: <決定記録|null>
```

- `status: APPROVED` にできるのは、マニフェストの分類がAPPROVEDで、実在する決定記録がある場合だけである（V8）。

## 7. 承認状態と検証の段階

### 7.1 承認状態（`approval`）

```yaml
approval:
  placement: {status: APPROVED | PROPOSED | DEFERRED, evidence: <決定記録|null>}
  content:   {status: SKELETON | DRAFT | PROPOSED | APPROVED, evidence: <決定記録|null>}
```

次の5つは独立している。一方がAPPROVEDでも、他方を自動でAPPROVEDにしない。

| 承認 | 置き場所 |
|---|---|
| 正本の配置 | `approval.placement`（マニフェストの `approval_placement` と一致させる。V2） |
| 規則の内容 | `approval.content`（APPROVEDは、マニフェストの `approval_content` がAPPROVEDで、実在する決定記録がある場合だけ。V8） |
| 個々の採用値 | `adopted_values[].status` |
| 互換分類 | `classification.status` |
| ファイル生成の実行 | データの中には持たない。決定記録で個別に承認する |

### 7.2 検証の段階（rsb-0.3）

規則ごとに、`approval.content.status` で段階が決まる。

| `approval.content.status` | 段階 |
|---|---|
| `SKELETON` | Skeleton |
| `DRAFT`・`PROPOSED` | Draft |
| `APPROVED` | Approved |

検証器に `--stage skeleton|draft|approved` を指定すると、どの規則もその段階でなければERRORとする（V19）。

| 段階 | 検証する内容 | 段階に固有の規則 |
|---|---|---|
| **Skeleton**（空ファイル生成の直後） | 正式な単位ID・規則ID、正本単位との対応、必須フィールド、収録区分、参照先の形式、記入予定の項目、未承認の状態の維持 | `pending` に `content` を含む（V19）。マニフェストにDMの判断条件がある規則は、`dm_determined` を記入するか、`pending` に `dm_determined` を含む（V11）。採用値をAPPROVEDにしない（V19）。内容がすでにあればWARNING |
| **Draft**（内容を記入した状態） | Skeletonの検証に加え、値の定義、値の参照の解決、要素ID、DMの判断条件、原典値と採用値の区別、外部仕様への依存、内容の構造の整合 | DMの判断条件がある規則は `dm_determined` が1件以上必要（`pending` にあってもERROR。V11）。`pending` に残る項目、未記入の採用値、空の文言はWARNING（未完成として報告） |
| **Approved**（正式に採用された規則） | Draftの検証に加え、決定記録との対応、採用値の承認、内容の承認、個々の互換分類の承認、必須の出典、未解決事項の扱い | `pending` が空。配置・分類・すべての採用値・採用値の表がAPPROVEDで、決定記録が実在する。`open_issues` が空。空の文言はERROR（V19、V5、V8）。原典との意味の一致は自動で証明できないため、常にNOT_VERIFIED（V20） |

- 存在しないID、誤った配置、無断の承認、無効な構造は、どの段階でもERRORとする。
- Skeletonの例外を、Draft・Approvedに持ち込まない。
- Skeletonには、値も値の参照もなくてよい。Skeletonに値の参照を書く場合も、§5.3の解決の規則は同じである（参照先がなければERROR）。
- DMの判断条件を持つ規則（現在13規則）は、正式マニフェストの `procedural_dm_conditions` から取得する。検証器に規則IDを書かない。
- 構造の検証のPASSを、原典との意味の一致の承認と混同しない。

## 8. 機械的な依存（`depends_on`）

```yaml
depends_on:
  - {target: <RL-ID | spec:<名前>>, kind: REQUIRED | INFORMATIONAL | FUTURE_EXPANSION | ALTERNATIVE, link_id: <LK-ID|null>}
```

- 参照先は、マニフェストにある `RL-` と、登録済みの `spec:` だけである。`RF-`・`MU-` は不可（V9）。
- 登録簿の `spec:` は、登録されたパスのファイルが実在すること（V9、V14）。
- v2の規則から、v3・Deferredの規則へのREQUIREDは禁止する（V10）。
- 登録簿への追加は、承認済みの仕様に限る。設計上の登録予定：`spec:saving-throws-v0.1b`（登録簿が未配置のため登録状態はNOT VERIFIED）（`docs/saving-throws/README.md`、OFFICIAL / LOCKED）。

## 9. Markdownとの接続（S-01）

### 9.1 Rule Stat Blockの挿入指示

```markdown
<!-- rsb: MU-XXX-00 -->
```

- `MU-XXX-00` は例示である。実際には、そのMarkdownファイルの単位IDを書く。
- 挿入指示は、Markdown単位とYAMLの対応を示す。値の参照（`{v:key}`）とは別のものである。
- 規則（検証M2・M3）：
  - 1行に単独で、上の形のとおりに書く。コードブロックの中は対象外とする。
  - 1ファイルに1つだけ。
  - YAMLを持つ単位には必ず置く。YAMLを持たない単位（GM指針だけの単位など）には置かない。
  - 指す単位IDは、マニフェストに存在し、そのファイル自身の単位であること。
- 生成の順序：その単位のRule Stat Blockを、単位マニフェストの `final_rule_ids` の順序（機械的規則だけ）で生成する。YAMLの `rules` も同じ順序にする（V18）。
- 挿入位置や対象が曖昧な場合は、推測せず、ERRORとする。

### 9.2 前処理

- 前処理は、挿入指示の行だけを、生成した表示用Rule Stat Blockに置き換える。挿入指示の外にある組版用のラッパーや属性の記法を変えない。
- 値の参照は、§5.3の範囲で解決して表示する。
- 前処理は未実装である。ラッパーを壊さないことの確認は、後続の工程で行う（NOT_VERIFIEDとして繰り越し）。

### 9.3 Markdownの検証（M1〜M6）

| # | 条件 | 判定 |
|---|---|---|
| M1 | ファイルのパスがマニフェストにある。front matterの `unit_id`・`data_path`・`rule_ids` がマニフェストと一致 | ERROR |
| M2 | 挿入指示の書式 | ERROR |
| M3 | 挿入指示の対象・数・有無 | ERROR |
| M4 | 値の参照の書式と解決（§5.2・§5.3。曖昧な短縮形、存在しない規則ID・key、単位をまたぐ参照、名前空間の間の代替はERROR）。YAMLが与えられていない場合はNOT_VERIFIED | ERROR／NOT_VERIFIED |
| M5 | YAMLを持つ単位で、対応するYAMLが検証に与えられていない | NOT_VERIFIED |
| M6 | 本文にダイスの表記がある（GM指針の引用の可能性があるため、確定しない） | WARNING |

## 10. 文言中の数字（V4、S-02）

旧V4の「文言に数字を一切書いてはならない」は廃止した。

- ゲーム上の効果・条件・判定・数量・距離・時間・確率などを規定する数値は、YAMLの値として管理し、`{v:key}` で参照する。
- 機械的意味を持たない数字は許容する。例：表示上の序数、章番号、単なる説明の番号、ゲーム上の効果を定義しない例示。

| 判定 | 条件 | 検証器の実装 |
|---|---|---|
| ERROR | 機械的意味を持つ数値が、文言に直接書かれていることを確定できる | ダイスの表記（`1d6`、`d20`、`d%` など）。要素の文言（`cond.`・`step.`・`eff.`・`exc.`・`dm.`・`tbl.`）にある、数字と機械的な単位（フィート、ラウンド、ターン、％、ポイント、レベル、回など）の組 |
| WARNING | 数字はあるが、機械的意味の有無を判定できない | その他の算用数字。規則名・注記（`name`・`note.`）にある数字と単位の組。漢数字と機械的な単位の組 |
| NOT_VERIFIED | 検証の対象を解析できず、検証が成立しない | ファイルが読めない（Y1がERROR）。文言が文字列でない |
| PASS | 違反がなく、必要な検証が成立した | 上のいずれにも当たらない |

- 数字を含む文言を検出できたことと、その数字の意味を確定できたことを混同しない。WARNINGは、機械的数値でないことの確認ではない。人が確認する。
- 判定の前に、全角の数字を半角に正規化し、正しい `{v:key}` を取り除く。

## 11. 検証条件の一覧

| # | 条件 | 実装 |
|---|---|---|
| Y1 | YAML 1.2として安全に読める（§2.1） | `yaml`＋検証器 |
| SCHEMA | `schemas/rule-stat-block.schema.json` に適合する | Ajv |
| V1 | `unit_id` と `rule_id` がマニフェストにあり、規則がその単位に属する。本番では区分 `XXX` を拒否する | 検証器 |
| V2 | `release`・`optional`・`approval.placement.status` がマニフェストと一致 | 検証器 |
| V3 | 要素IDは規則の中で一意で、種類の接頭辞がリストと一致する。`text_id` は `<rule_id>/<要素ID>` の形で、全体で一意。`name_id`・注記IDの形 | Ajv（形式）＋検証器 |
| V4 | 文言中の数字（§10） | 検証器 |
| V5 | すべての `text_id` が `i18n.ja` にある。`i18n.en` のキーは `ja` の部分集合。使われていない文言はWARNING。空の文言はDraftでWARNING、ApprovedでERROR | 検証器 |
| V6 | 各名前空間でkeyが重複しない。`resolution`・`params.value`・`dm.governs` は採用値を指す（原典値に代替しない）。`applies_to`・`from_source_value`・`params.rule`・`table` の参照先が存在する | 検証器 |
| V7 | APPROVEDの採用値は、実在する決定記録を持つ | Ajv（必須）＋検証器（実在） |
| V8 | 内容・分類のAPPROVEDは、マニフェストの承認と、実在する決定記録を伴う。配置の根拠が指定された場合は実在する | 検証器 |
| V9 | `depends_on` の参照先は、マニフェストの `RL-` か、登録済みで実在する `spec:`。`RF-`・`MU-` は不可 | Ajv（形式）＋検証器 |
| V10 | v2の規則から、v3・DeferredへのREQUIREDがない | 検証器 |
| V11 | マニフェストにDMの判断条件がある規則：Skeletonでは記入するか `pending` に明示、Draft・Approvedでは `dm_determined` が1件以上。マニフェストにない規則の `pending: dm_determined` はERROR | 検証器 |
| V12 | `rules` に入るのは、マニフェストの機械的規則（`rule-stat-block`）だけ。GM指針・参照行は不可 | 検証器 |
| V13 | `BX_COMPAT` なら `source_refs` が1件以上 | 検証器 |
| V14 | `EXTERNAL_SPEC` は登録済みの `spec_ref` を持つ。採用値を併せ持つ場合は、外部仕様の値を複製していないかを人が確認する（WARNING） | Ajv＋検証器 |
| V15 | 文言の値の参照の書式・解決・承認状態（§5.2〜§5.4） | 検証器 |
| V16 | 日本語と英語で、同じ `text_id` の値の参照の集合が一致する（短縮形と修飾形は同じ参照として比べる） | 検証器 |
| V17 | YAMLの `markdown.ja`・`markdown.en` と、YAMLファイルのパスが、マニフェストと一致 | 検証器 |
| V18 | `rules` の並びが、マニフェストの単位の規則の順序と一致 | 検証器 |
| V19 | 段階の規則（§7.2）と、`--stage` の指定との一致 | 検証器 |
| V20 | Approvedの規則の、原典・決定記録との意味の一致（自動では証明できないため、常にNOT_VERIFIED） | 検証器（報告のみ） |
| M1〜M6 | Markdownの検証（§9.3） | 検証器 |

- 検証器の結果は、対象ファイル、検証条件のID、判定（PASS・WARNING・NOT_VERIFIED・ERROR）、根拠を含む。
- 終了コード：ERRORがあれば1、ERRORがなくNOT_VERIFIEDがあれば2、それ以外は0。

## 12. 検証の実行

以下は検証環境を配置した後の実行例であり、現時点で実行可能であることを保証しない。

```sh
npm ci --ignore-scripts          # 依存関係の導入（package-lock.jsonに固定した版）
npm run validate:rsb -- --stage skeleton --data <yaml> --md <markdown>
npm run test:rsb                 # 架空のサンプルによるテスト
```

- 旧検証器はPass 0の正式マニフェストを前提としていた。現在の索引は `docs/bx-index/inventory.csv` と `docs/bx-index/id-mapping.csv` である。旧検証器がこの形式を直接受け付けるかは未確認であり、コマンドの実行可能性は `NOT_VERIFIED` とする。
- テスト用の架空のマニフェスト、登録簿、決定記録、Skeleton・Draft・Approvedのサンプルの予定場所は `scripts/tests/fixtures/rsb/`。現行リポジトリでの存在はNOT VERIFIED。

## 13. GM関連の情報の置き場所

| 情報 | 置き場所 |
|---|---|
| 原典にあるGM向けの助言・例示 | Markdownの「GM指針〔原典の助言〕」 |
| 原典にある任意規則（選択ルール） | YAML（`optional: true`）と、選択ルールの独立単位 |
| RoT独自のGM裁定 | Markdownの「GM裁定の指針」（承認済みのものに `[RoT]` を付ける。未承認の案はProposedとして区別する） |
| 手順の成立に必要なGMの判断条件 | YAMLの `dm_determined` |

## 14. 変更の履歴

### rsb-0.3 → rsb-0.4（2026-10-28、値の参照の4形式）

| 項目 | rsb-0.3 | rsb-0.4 |
|---|---|---|
| `schema_version` | `rsb-0.3` | `rsb-0.4` |
| 値の参照記法 | `{v:key}` だけ（採用値） | `{v:key}`、`{src:key}`、`{v:RL-….key}`、`{src:RL-….key}` |
| 原典値の参照 | できなかった | `{src:…}` で明示的に参照する |
| 複数規則の単位のMarkdown | 同名keyは参照できなかった（ERROR） | 規則IDで修飾して一意に参照する。短縮形は一意な場合だけ |
| 単位をまたぐ参照 | 記法なし | 未定義としてERROR（§5.3） |
| Approvedでの原典値の参照 | — | 原典値の `source_ref` が `source_refs` にあること |
| JSON Schema | — | 構造は変えず、`schema_version` の定数と説明だけを変えた |


### rsb-0.2 → rsb-0.3（2026-10-28、Stage Bの最終設計）

| 項目 | rsb-0.2 | rsb-0.3 |
|---|---|---|
| YAMLの構文 | JSON互換のYAMLだけを検証できた | 通常のYAML 1.2（coreスキーマ）。アンカー・エイリアスと、coreスキーマ以外のタグは不可（Y1） |
| `schema_version` | `rsb-0.2` | `rsb-0.3` |
| 未記入の明示 | なし | `pending`（`content`、`dm_determined`） |
| 検証の段階 | なし | Skeleton・Draft・Approved（V19、V20） |
| DMの判断条件（V11） | 段階に関係なく必須。骨組みではV6と衝突した | Skeletonでは `pending` で明示すればよい。Draft・Approvedでは必須 |
| `{v:key}` の解決 | 原典値と採用値の両方。同名keyはNOT_VERIFIED | 採用値だけ。同名keyは採用値に解決。原典値への代替はERROR |
| 構造化された参照 | 原典値か採用値 | 採用値だけ |
| Markdownの曖昧な参照 | NOT_VERIFIED | ERROR |
| 検証条件 | V1〜V18、M1〜M6 | Y1、V1〜V20、M1〜M6 |

### rsb-0.2の正式化（S-01〜S-05）

研究段階の候補・第2版からの詳細な変更履歴は旧作業資料に属する。現行の `docs/` に存在することは未確認。

## 15. 未決定の事項

- 単位をまたぐ値の参照と、正式マニフェストの依存関係との整合のさせ方（§5.3）
- 前処理ツールの実装と、ラッパーを壊さないことの確認
- 上昇型AC（CAN-018）とモンスターのセーヴ（CAN-017）の表し方
- 表示用Rule Stat Blockの書式（日本語・英語）

## 16. 一般ルールContent MD方式の適用範囲

### 16.1 承認された制作方式

オーナーの明示承認により、CBT30件で採用したMarkdown内RSB方式を、今後の一般ルール全カテゴリへ適用する。

この範囲の構造と制作規則は、`docs/specifications/content-md-schema.md`に従う。機械的仕様の正本は、Content MD内のRSBと、その関連参照表・手順である。

本節はrsb-0.4を全面廃止しない。ただし、上記の一般ルールContent MDには、第1節等にある独立YAMLを正本とする前提を適用しない。独立YAML、MU単位、RSB挿入指示、値参照、V系・M系検証への適合を、この方式の生成開始条件として要求しない。

同じ規則について、独立YAMLとMarkdown内RSBを無指定のまま二重の正本にしない。変換・併用を行う場合は、適用範囲と正本を別途確定する。

### 16.2 メタデータと区分

全ルール共通の必須キーは、`rule_id`、`title`、`category`、`output_language`、`optional_rule`の5個とする。

B/X由来ルールでは、`source_md`、`source_language`、`bx_pages`、`adoption_basis`を追加必須とする。未解決事項がある場合は`unresolved_issues`へ記録する。RoT完全独自ルールに、存在しないB/X Sourceを要求しない。

フロントマターは、既存の検証環境で正しく解析でき、重複キーがなく、Content MD構造仕様の型に一致することを確認する。これは、独立YAML用の本仕様全体への適合を意味しない。

表示にはCBTの`[互換]`と`[RoT]`を継承し、個別の承認済み分類を優先する。2軸分類との関係はContent MD構造仕様に記載する。既存CBTのラベルを無断で変更せず、実装方式だけから表示ラベルや互換性の目的を自動決定しない。

用語データは`docs/glossary.csv`を正本、`docs/glossary.md`を生成された閲覧用とする。正式承認は関連決定記録の対象・範囲で確認し、掲載や作業状態だけから推定しない。

既存CBT30件は、スキーマ統一だけを目的として変更しない。

### 16.3 未解決事項とGM裁定

確定部分だけで独立した正確なルールが成立する場合、その部分を生成してよい。主要な機械的仕様が不足して成立しない場合は保留する。

未承認の仕様やGM裁定を推測で補完しない。生成されたことを、残る未解決事項の解決・承認とみなさない。

GM裁定の指針の節は、指針の正式承認と当該Content MDへの掲載対象・範囲を確認でき、節の名称で任意であることを示し、原典由来のGM判断手順と区別できる場合だけ設ける。

既存CBT30件にも、条件を満たし個別に承認されたGM裁定の指針を追加できる。この仕様整備だけを理由には追加しない。

### 16.4 公開境界と資料アクセス

Content MDはフロントマターを含めてGitHub公開対象とする。

B/X Source MDとB/X Basic・Expert原典PDFは恒久的に非公開とし、GitHub・出版物への掲載や第三者への再配布を行わない。

オーナーが許可したAI制作環境では、これらの非公開資料を制作・生成・照合・独立監査に必要な範囲で入力・参照できる。

AI制作利用の許可条件、継続承認、識別情報・秘密情報の保護、未信頼資料の扱いについては、`AGENTS.md`および`docs/specifications/content-md-schema.md`第11章に従う。

AI制作利用の許可は、個別ルールの機械的仕様、新しいGM裁定、ファイル変更、Git操作、公開実行の承認を意味しない。

本節は、独立YAML方式のrsb-0.4を全面廃止するものではなく、一般ルールContent MDに適用する正本と制作方式を明確化するものである。

### 16.5 Manuscript MDと出版表示

出版用本文の入力はManuscript MDとし、Content MD＋RSB → Manuscript MD → VFM → PDFの順で受け渡す。構造と照合は[Manuscript MD構造仕様](specifications/manuscript-md-schema.md)（`ms-0.5`）に従う。

一般ルールではContent MD内RSBとその関連参照表・手順、および適用される承認済みRoT仕様が機械的仕様の正本である。Manuscript MDへ取り込んだ表・数値は保存される派生物であり、第二の正本ではない。Frontmatterのファイル単位の出典情報からContent MD・RSBを直接読み、原稿側の数値・式・表・条件を照合する。原稿管理台帳や常設JSONセル写像を前提としない。監査内部で出典ハッシュを使う場合も、その一致と原稿実値の一致を別々に確認する。

制作・監査用RSB全体を紙面へ掲載せず、必要なルール情報と表をManuscript MDへ取り込む。§1.1の「表示用RSBはビルド時生成・保存しない」は独立YAML方式の表示用生成物の定義であり、一般ルールのManuscript MDへ取り込む派生表を保存しないという意味ではない。独立YAML版やその生成器の存在を本工程の前提にしない。
