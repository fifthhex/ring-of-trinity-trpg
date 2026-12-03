# 決定記録：Manuscript MDの正式生成方式

| 項目 | 内容 |
|---|---|
| 決定日 | 2026-11-14 |
| 状態 | Approved（本書に明記した範囲） |
| 対象 | Manuscript MDの正式生成方式 |
| 採用 | 案B：Node.js解析＋AI本文統合＋Node.js検証 |
| 本文統合 | 既承認の方式C |
| スキーマ | `ms-0.5`を維持 |
| 根拠 | 本セッションのオーナー実行指示「Manuscript MD正式生成処理の実装」第0・3節 |

Node.jsが構造解析・機械的照合・採番・ファイル管理を担当し、AIエージェントがContent MDとRSBを意味的に統合する。AI工程を文字列置換・見出し推測だけで代替しない。AI実行環境は明示して分離し、未承認の外部サービスを導入しない。

機械検証、生成者の自己確認、独立意味監査、出版承認を分離する。この決定は、個別原稿へのGenerated PASS、独立監査PASS、出版承認の一括付与ではない。既存の`ms-0.5`、MD-ARCH-001、M05-D01〜D07、編集・監査・出版承認の規則を変更しない。

根拠となる対象版限定の試験結果は、CBT-012のRSB11項目の独立比較PASS、DMG-011のRSB7項目PASS・38表保持・意味配置36 PASS／2 REVIEW_REQUIRED、CLS-001のRSB8項目PASS・1表保持／意味配置PASS。後2件の監査観点集計は163 PASS、0 FAIL、8 REVIEW_REQUIREDであり、全Content MDへの一般的な品質保証ではない。

既存の試験原稿を正式原稿として流用しない。実運用原稿への正式MS-ID発行は、実装後の別工程で行う。本決定はGit index変更・commit・push・出版実行の許可ではない。

関連：[Manuscript MD仕様](../specifications/manuscript-md-schema.md)、[2026-11-13の実装方針](2026-11-13-manuscript-ms05-implementation-policy.md)。
