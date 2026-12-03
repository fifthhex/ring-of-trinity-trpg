# 決定記録：CBTカテゴリの採用方針と承認済みRoT仕様

## 基本情報

| 項目 | 内容 |
| --- | --- |
| プロジェクト | Ring of Trinity RPG |
| 記録日 | 2026-11-06 |
| 決定者 | プロジェクトオーナー |
| 対象 | `content/ja/rules/cbt/`のRL-CBT-001〜030（30件） |
| 決定種別 | 既存の仕様をリポジトリ内に記録するもの（新規の仕様変更ではない） |
| 承認の根拠 | 2026-10-30の作業指示（各原稿のフロントマターによる）、および本記録の作成を求めるオーナーの指示（2026-11-06） |

## 決定内容

### 1. 採用方針

CBTの30件は、承認済みRoT仕様を優先し、個別の変更指定がない箇所ではB/Xの機械的仕様を既定値として採用する。この方針は、後に`docs/decisions/2026-11-01-bx-default-mechanics.md`として全カテゴリに記録されたものと同じである。

### 2. 承認済みRoT仕様

| 仕様 | 内容 | 適用する原稿 | 個別の決定記録 |
| --- | --- | --- | --- |
| 上昇型ACと命中判定 | `AC = 19 - D`、Expert X26由来のB、`T = min(20, max(2, AC - B))`、`d20 + M >= T`、自然1は失敗・自然20は命中（武器条件は維持）、AC10〜22に限定 | RL-CBT-012、013、014、015 | `docs/decisions/2026-11-06-ascending-ac.md` |
| 反応判定の範囲調整 | `R = min(12, max(2, 2d6 + 魅力修正))` | RL-CBT-009 | `docs/decisions/2026-11-06-reaction-roll.md` |
| 聖水のダメージ | 有効なアンデッドへの命中時に1d8、次のラウンドに追加1d8（2ラウンドで合計2d8）。2回目に命中判定は不要 | RL-CBT-022、025 | `docs/decisions/2026-11-08-cbt-rot-approval-evidence.md` |
| スリングの射程 | 5〜40フィート、41〜80フィート、81〜161フィート | RL-CBT-013 | `docs/decisions/2026-11-08-cbt-rot-approval-evidence.md` |
| PCのセービング・スロー | 正式仕様v0.1bを採用し、一般モンスターへの換算を創作しない | RL-CBT-027 | `docs/decisions/2026-10-25-saving-throw-source-baseline.md`ほか |
| 重い両手武器の同時処理（2026-11-08追記） | 同じラウンドに複数の重い両手武器で攻撃する場合は、陣営を問わず、ラウンドの最後に同時に処理する | RL-CBT-018 | `docs/decisions/2026-11-08-two-handed-weapons.md` |

上記のほかは、B/Xの機械的仕様を既定値として採用している。

### 3. 選択ルール

次の4件は選択ルールとして扱う。

- RL-CBT-007：個別イニシアチヴ
- RL-CBT-016：通常武器で傷つかない相手への攻撃
- RL-CBT-018：武器別ダメージ
- RL-CBT-028：モラール判定（`docs/decisions/2026-11-06-morale-check.md`）

## 記録の位置づけ

本記録は、各原稿のフロントマター（`adoption_basis`、`adopted_rot_specifications`、`optional_rule`）とRule Stat Blockの`[RoT]`の区分を、決定記録として記したものである。数値・手順は変更しない。機械的仕様の正本は、引き続き各原稿のRule Stat Blockである。

2026-10-30の作業指示の本文は、リポジトリにない。同日の内容は各原稿のフロントマターの記載によるものであり、指示の本文との照合はしていない。

（2026-11-08追記）指示の本文は、その後セッション記録で確認した。`docs/decisions/2026-11-08-cbt-rot-approval-evidence.md`を参照する。

## 関連資料

- `content/ja/rules/cbt/rl-cbt-001.md`〜`rl-cbt-030.md`
- `docs/decisions/2026-11-01-bx-default-mechanics.md`
- `docs/decisions/2026-11-06-ascending-ac.md`、`docs/decisions/2026-11-06-reaction-roll.md`、`docs/decisions/2026-11-06-morale-check.md`
- `docs/bx-index/source-differences.csv`（SD-06：スリングの射程）
