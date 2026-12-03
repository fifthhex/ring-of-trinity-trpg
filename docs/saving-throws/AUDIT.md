# Save v0.1b — Numerical audit and known deviations

> The 2026-11-20 [saving throw decision](../decisions/2026-11-20-saving-throw-roll-resolution.md) supersedes the historical natural-1 rule recorded below. The generated baseline values and their probabilities are unchanged.

## Audit scope

- B/X original class and demihuman save targets transcribed in the two `*_descending.csv` / `*_reference.csv` source tables.
- Four human classes: 4 x 14 x 5 = **280 / 280 matching** category cells.
- Elf Fighter/Magic-User: 10 x 5 = **41 / 50 matching**.
- Dwarf Fighter: 12 x 5 = **51 / 60 matching**.
- Halfling Fighter: 8 x 5 = **37 / 40 matching**.
- Total: **409 / 430 = 95.116279...%**.
- At the original maximum level of all seven comparable builds: **35 / 35 matching**.
- These are comparisons of base target numbers and therefore of unmodified d20 success probabilities, **not** claims that every level matches.
- All 12 RoT builds, each from level 1 to its race's maximum level (134 level-build rows), x 5 categories = **670 generated final save bonuses**. Until 2026-11-16 the generated table ran to level 20 for every build (1,200 values); the rows above each race's maximum level were removed under `docs/decisions/2026-11-16-race-max-level.md` without changing any remaining value.
- Minimum RoT descending-equivalent target is **2**, so natural-1 automatic failure does not change any of these baseline success probabilities.

## Known, intentional deviations from original B/X

- Elf Fighter/Magic-User: **Spells Lv1–3**, **Paralysis/Petrification Lv4–5**, **Spells Lv6**, **Paralysis/Petrification Lv7–9** = 9 category cells.
- Dwarf Fighter: **Dragon Breath Lv1–9** = 9 category cells.
- Halfling Fighter: **Dragon Breath Lv1–3** = 3 category cells.

These are consequences of fixed level-1 racial bonuses and B/X class-derived progression. **Do not automatically fix these 21 deviations**; they are accepted by v0.1b. A new owner-approved specification would be required to change them.

## Example audit — Human Fighter Lv14

- Original B/X descending: `4,6,5,5,8`.
- RoT ascending DC15: `+11,+9,+10,+10,+7`.
- Both success percentages: `85,75,80,80,65`.

## Example audit — Elf Fighter/Magic-User Lv10

- Fighter Lv10 descending: `6,8,8,7,10`.
- Magic-User Lv10 descending: `11,11,14,12,12`.
- Choose lower target in each category: `6,8,8,7,10`.
- Subtract Elf racial bonus `0,0,0,0,2`: `6,8,8,7,8`.
- Convert at DC15: `+9,+7,+7,+8,+7`.
- Matches original B/X Elf Lv10 in all five categories.

## Source verification (2026-10-25)

The source tables were checked against the original B/X rulebooks in `references/bx/bx.pdf` (133 pages; Basic and Expert rulebooks in one file). Values were read from rendered page images; text extraction was used only to locate the pages. PDF page numbers below count the first page of the file as page 1.

Note (2026-11-07): The source PDF was later replaced by two separate files, `references/bx/D&D_Basic_Set_Rulebook.pdf` and `references/bx/D&D_Expert_Set_Rulebook.pdf`. The verification above records what was checked on 2026-10-25 and has not been repeated against the new files; the PDF page numbers in the table below refer to the former single file.

| Rulebook | Printed page | PDF page | Table |
|---|---|---|---|
| Basic Rulebook | B26 | 27 | SAVING THROWS (one row per class, no level bands) |
| Expert Rulebook | X24 | 90 | SAVING THROWS: Clerical, Dwarf/Halfling, Elf, Fighter, Magic-User, Thief |

Expert X24 is the numeric baseline for v0.1b (see `docs/decisions/2026-10-25-saving-throw-source-baseline.md`). Columns were matched by category meaning, not by position, because the original column order (Death Ray or Poison, Magic Wands, Paralysis or Turn to Stone, Dragon Breath, Rods, Staves, or Spells) differs from the RoT order.

| Source CSV | Cells compared with X24 | Match | Mismatch | Unverified |
|---|---:|---:|---:|---:|
| `class_bx_descending.csv` (four human classes, Lv1-14) | 280 | 280 | 0 | 0 |
| `bx_demihuman_reference.csv` (Elf 1-10, Dwarf 1-12, Halfling 1-8) | 150 | 150 | 0 | 0 |
| Total | 430 | 430 | 0 | 0 |

The original human bands that extend past level 14 (Fighter 13-15, Cleric 13-16, Magic-User 11-15, Thief 13-16) are stopped at level 14 in `class_bx_descending.csv`. This is a deliberate limit to the RoT comparison range, not a complete transcription of those bands.

## Difference between Basic B26 and Expert X24

For Cleric, Elf, Fighter, Magic-User and Thief, the Basic B26 row equals the first Expert X24 level band. For Dwarves and Halflings it differs from X24 levels 1-3:

| Category | Basic B26 | Expert X24 (Lv1-3) | Change in X24 target |
|---|---:|---:|---:|
| Death Ray or Poison | 10 | 8 | -2 |
| Magic Wands | 11 | 9 | -2 |
| Paralysis or Turn to Stone | 12 | 10 | -2 |
| Dragon Breath | 13 | 13 | 0 |
| Rods, Staves, or Spells | 14 | 12 | -2 |

The largest difference between the two source tables is 2 points. Under the B/X rule on page B26 (roll 1d20; equal to or greater than the target succeeds), a target 2 points lower raises the chance of success by 10 percentage points. This compares the two source tables only; it is not the overall difference between RoT and Basic B26.

This is a difference between the original sources. It is not a transcription error in the RoT source CSVs, which follow X24. B26 is not treated as a misprint.

## Conversion and progression checks (2026-10-25)

Recomputed independently from the X24 values:

- DC15 conversion (`ascending = 15 - descending`): PASS, 1,200 / 1,200 generated values match.
- Human class progression by level band: PASS.
- Racial bonuses derived at each race's original maximum level, fixed from level 1, applied once, no growth past the cap: PASS.
- Elf Fighter/Magic-User uses the better (lower) target of Fighter and Magic-User per category, with the Elf bonus applied once: PASS.
- Natural-1 automatic failure: PASS. The minimum target is 2, so it does not change any baseline success probability. No natural-20 rule is applied.

## Comparison with B/X (2026-10-25)

`bx_comparison_audit.csv` (430 rows) matches an independent recomputation in every row and column.

| Comparison | Match | Design differences |
|---|---:|---:|
| Four human classes | 280 / 280 | 0 |
| Elf Fighter/Magic-User | 41 / 50 | 9 |
| Dwarf Fighter | 51 / 60 | 9 |
| Halfling Fighter | 37 / 40 | 3 |
| Total | 409 / 430 | 21 |

The 21 differences are those listed under "Known, intentional deviations" above. They follow from the official v0.1b progression and fixed racial bonuses, and are not transcription or calculation errors.

## Audit limitations

- The printing of the source PDF has not been identified.
- Only the B26 and X24 saving throw tables were checked; other passages of the original books were not checked exhaustively.
- The production history and provenance of the data files were not audited.
- Game-balance suitability was not evaluated.
- Do not substitute material from sources excluded by AGENTS.md.
