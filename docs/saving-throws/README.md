# Ring of Trinity RPG — Saving Throws v0.1b (正式仕様)

**Status: OFFICIAL / LOCKED BASELINE**\
**Scope:** Save v0.1b only. All previous save specifications through v0.7 are superseded and must not be used.

## 1. Rule specification

- Five categories, **in this fixed order**: Death/Poison; Paralysis/Petrification; Dragon Breath; Wands; Spells.
- A saving throw succeeds if **d20 + final ascending save bonus >= DC 15**.
- All d20 results, including 1 and 20, use the same DC 15 comparison. See the [2026-11-20 decision](../decisions/2026-11-20-saving-throw-roll-resolution.md).
- **Class bonuses** are derived from the original B/X four human class descending saving throw tables: `class_ascending = 15 - class_descending`.
- **Racial bonuses** are fixed from character level 1, applied **once**, and never increase by level.
- Single class: `base_ascending(category,L) = class_ascending(category,min(L,racial_save_cap)) + racial_bonus(category)`.
- Multi Class: `base_ascending(category,L) = max(class_ascending_1(category,min(L,cap)), class_ascending_2(category,min(L,cap))) + racial_bonus(category)`. Apply the max separately for each category.
- Racial saving-throw progression caps: Human **14**, Elf **10**, Dwarf **12**, Halfling **8**. Each cap equals the race's maximum character level in RoT (owner decision of 2026-11-16, `docs/decisions/2026-11-16-race-max-level.md`), so no character level lies above the cap.
- The universal DC is 15. **Do not introduce default DC20 or DC30 tiers** or restore mixed DC13/DC15.
- B/X target equivalence: `rot_descending_equivalent = 15 - base_ascending`.
- The original B/X descending table is the audit baseline, **not** a player-facing mechanic.
- No additional ability-score, proficiency, magic item, condition, or special-rule modifiers are included in the generated tables. If added elsewhere, they must be audited separately.

The generated `ascending_*` columns contain the class-and-race base bonuses. For an actual roll, the separately approved Wisdom adjustment is added only for the saves specified in [RL-CHR-003](../../content/ja/rules/chr/rl-chr-003.md), using the procedure in [RL-CBT-027](../../content/ja/rules/cbt/rl-cbt-027.md). The [2026-11-09 decision](../decisions/2026-11-09-batch8-approved-rules.md) records its limited scope. This adjustment is not included in the CSV values or their success probabilities.

## 2. Fixed racial bonuses

| Race | Death/Poison | Paralysis/Petrification | Dragon Breath | Wands | Spells |
|---|---:|---:|---:|---:|---:|
| Human | 0 | 0 | 0 | 0 | 0 |
| Elf | 0 | 0 | 0 | 0 | +2 |
| Dwarf | +4 | +4 | +4 | +4 | +4 |
| Halfling | +4 | +4 | +3 | +4 | +4 |

Bonuses were derived by matching each B/X demihuman race as class at its original maximum level: Elf 10 using the better of Fighter and Magic-User; Dwarf 12 using Fighter; Halfling 8 using Fighter. Human racial bonus remains zero as a normalization choice; **do not add a Human bonus without a new explicit design decision**.

## 3. File roles

| File | Purpose | Treatment |
|---|---|---|
| `class_bx_descending.csv` | Source-transcribed B/X human class targets | Audit source, immutable absent original-source correction |
| `bx_demihuman_reference.csv` | Source-transcribed B/X demihuman targets | Audit source, immutable absent original-source correction |
| `racial_bonus.csv` | Approved fixed racial bonuses and caps | Normative |
| `builds.csv` | 12 approved race/class combinations | Normative |
| `rot_save_all_12_builds.csv` | Full 134-row final results, each build from level 1 to its race's maximum level; descending equivalents, ascending bonuses and probability | Normative generated output |
| `bx_comparison_audit.csv` | All 430 original-B/X comparable category cells | Regression baseline |
| `validate.py` | Standalone independent consistency/regression test | Run on every relevant change |
| `build.py` | Regeneration script for **generated** tables | Use only when normative inputs are intentionally changed |
| `AUDIT.md` | Expected differences, interpretation and constraints | Review guidance |

All CSV files use UTF-8, headers, and one category per column in the fixed category order.

## 4. How to validate

From this directory:

```sh
python validate.py
```

Expected output begins with `PASS:`. Any `FAIL` means the rules data or audit baseline must be reviewed **before** publication. Never change source tables, formulas or fixed bonuses merely to make the test pass. Verify the original B/X source and obtain an explicit project decision if a change is needed.

To regenerate the two derived CSV files after an approved specification change:

```sh
python build.py
python validate.py
```

Do **not** regenerate during routine review merely to conceal drift.

## 5. Independence and provenance

The B/X data in this package are independently transcribed numeric targets from the original B/X saving throw tables. This package does **not** embed a scan of the original B/X page.

**Numeric source baseline:** the saving throw tables on Expert Rulebook page **X24** are the reference baseline for v0.1b (owner decision of 2026-10-25). The single-row chart on Basic Rulebook page B26 differs from X24 for Dwarves and Halflings at levels 1-3; this is recorded as a difference between the original sources, not as an error in either. See `AUDIT.md`.

**Source check (2026-10-25):** `class_bx_descending.csv` and `bx_demihuman_reference.csv` were compared cell by cell against Expert X24, read from the rendered pages of the original PDF:

- Four human classes, levels 1-14: 280 / 280 cells match.
- Elf (1-10), Dwarf (1-12), Halfling (1-8): 150 / 150 cells match.
- Total: 430 / 430 cells match; 0 mismatches; 0 cells unverified within these 430.

This result covers Expert X24 only. It does not mean that every statement in the original books, including Basic B26, agrees with these files.

**Level range:** the original human class bands extend beyond level 14 (Fighter 13-15, Cleric 13-16, Magic-User 11-15, Thief 13-16). `class_bx_descending.csv` deliberately stops each band at level 14, the RoT comparison range for humans. These rows are therefore limited to the audit range and are not a complete transcription of the original bands.

Details, evidence and remaining limitations are in `AUDIT.md` and `docs/decisions/2026-10-25-saving-throw-source-baseline.md`. Numerical and internal audits remain distinct from game-balance review.

## 6. Self-improvement-loop rules

1. Treat v0.1b as the only official save specification; reject reintroduction of older DC13/15 or v0.7 numbers.
2. Compare rule prose and all character/class tables against `rot_save_all_12_builds.csv`.
3. Compare B/X claims against `bx_comparison_audit.csv`, not an assumption of 100% agreement at every demihuman level.
4. Preserve the **21 known differences** and all **35 matching category cells at racial maximum levels**.
5. Check category ordering, caps, once-only racial bonus, per-category multi class maximum, and the DC 15 boundary for rolls of 1 and 20.
6. Never silently rebalance or add level-dependent racial modifiers.
7. If prose introduces additional bonuses, distinguish base ST from situational final ST and request review.
8. Fail the check on any unexplained mismatch. Do not auto-correct authoritative input without approval.
