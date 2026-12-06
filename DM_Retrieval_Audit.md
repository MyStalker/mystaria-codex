# DM Retrieval Audit — December 6, 2026

**Purpose:** documentation audit supporting [DM_Quickstart_Index.md](DM_Quickstart_Index.md). No gameplay values are invented, selected or rebalanced here. Inspection baseline: `dcac6ec813648b3a939ab0ad8e52ef5058566898` on `main`.

## Discovery findings and corrections

- Shared subject files are in the repository root; concise teaching pages are in `public/players/`. Searching only a campaign directory cannot discover them reliably. Both Mystaria portal READMEs now identify the same exact root index path.
- `campaigns/slate_dm/` contains only [README.md](campaigns/slate_dm/README.md) at the inspected baseline. Its chronicle, protocol and character/quest/encounter locations were aspirations, not existing retrievable records; they are now explicitly marked planned.
- Veridian's [README](campaigns/veridian/README.md) already marks its record links as planned. Those records remain uncreated. Do not import another campaign's records to fill either workspace.
- [AGENTS.md](AGENTS.md) formerly required loading the master index and changelog first and applying a wound-era Impact threshold to encounter preparation. It now routes through the quickstart and preserves the preparation safeguard using current HP/d20 outcomes.
- The root [README](README.md) described per-commit build-hook publication. The existing [.github/workflows/publish-living-codex.yml](.github/workflows/publish-living-codex.yml) is informational, and AGENTS already specifies the shared release queue. Only the stale description was corrected; no workflow, gateway, auth or inference configuration changed.

## Large and mixed sources

Sizes below are baseline UTF-8 file sizes, rounded to KiB. They are retrieval warnings, not authority rankings.

| Source | Size | Retrieval hazard and action |
|---|---:|---|
| [Master index](00_Mystaria_Canon_Index.md) | 722.9 KiB | Accumulated dated summaries, competing “LATEST” entries and a stale “Fast mechanics” table. Use as a secondary directory; the table now has an explicit warning. |
| [Changelog](10_Canon_Changelog.md) | 1052.4 KiB | Approval/status ledger rather than a ready-to-play rulebook. Retrieve the relevant decision and later corrections. |
| [Combat](22_Combat_Endurance_and_Shimmer_Guard.md) | 508.6 KiB | Current HP/d20 sections coexist with “not yet operative” labels, experimental fixtures and old quadratic wound combat. Apply current-system boundary and latest specific corrections. |
| [Equipment and Economy](09_Equipment_and_Economy.md) | 624.1 KiB | Current corrections, incomplete conversions and several obsolete pricing eras. Check the exact profile and current Gem catalogue separately. |
| [Magical Media](35_Magical_Media_and_Contests.md) | 240.8 KiB | Status, medium and channel rules coexist with old Power/ratio formulas and conversion gaps. Retrieve an effect's latest approved HP rule; never adopt the entire manuscript as one current ruleset. |
| [Public disciplines](public/players/disciplines.md) | 65.9 KiB | Longer than most teaching guides. Retrieve the named Craft, not the whole directory. |

New opening notices on the master index, World, Combat, Magical Media and Sorcery establish the retrieval boundary without deleting historical content. They do not perform a wholesale manuscript migration or select unapproved research numbers.

## Current introductions versus specifications

[The public player directory](public/players/README.md) correctly identifies its pages as derived teaching explanations. The focused character, training, combat, health, conditions, equipment, enchantments and magic pages are useful starting points. Owning approved subject references still control exact mechanics.

Raw GitHub pages include `{{table:...}}` directives (for example health, enchantments, disciplines and Sorcery), whose rows are expanded by the website. Reading the raw page is not evidence that the missing table has been retrieved. Links such as `/learn/health/` and `/reference/sorcery/` are website routes, not repository paths. The directory now explains both limitations; the quickstart supplies verified repository paths.

## Unresolved source gaps and contradictions

1. **Mundane skills:** No consolidated current catalogue was found with the complete governing-attribute mapping, rank costs, free Skill Boost bookkeeping and cap interaction. The older November 22 Combat proficiency experiment has different pricing/caps and is not a reliable substitute for newer approved skills work. Locate and record the current approved specification in a separately scoped maintenance pass; meanwhile identify the gap.
2. **Training and item conversion:** Current teaching guidance itself leaves final training menus, HP-per-rank schedules, Strength-to-Poise conversion and some equipment/Quality ladders unsettled. Do not adopt a Combat Lab candidate, assume a missing QI profile is zero, or combine old and new eligibility systems.
3. **Magic:** [Sorcery](03_Sorcery.md) opens with a squared-attribute/squared-implement Power formula; it is now explicitly marked pre-d20 history. Magical Media also retains older spell formulas and historical status contests. A complete current additive spell conversion cannot be inferred from these passages. [The magic teaching page](public/players/magic.md) retains governing-attribute/Craft-exception channel guidance and unresolved Mastery details; newer approved channel or martial-magic decisions need their verified owning specification before numerical use. This navigation pass does not create one.
4. **Outdated summaries:** World's “Current mechanical overrides” and the master “Fast mechanics” table include SPD-era arrays and zero-natural-MP Drakyn wording, despite newer November 26 racial/compensation sections and current player guidance. Both summaries now warn against current-sheet use. Compatible world lore and other approved detail are preserved.
5. **Historical artifacts:** Older “operative wound engine” wording, old saves, campaign dialogue, research reports and draft catalogues remain for provenance. Their existence does not make pre-d20 mechanics available as normal-play fallbacks. No saved sheet or actual played event was migrated or retconned.
6. **Duplicate navigation:** The repository contains both `17_Imperial_Sports_and_Great_Coil_Circuit.md` and a ` (1).md` copy. Existing navigation uses the unnumbered original. No merge/deletion or authority claim about differences was made.

Successful source retrieval verifies repository access only. It does not prove a separate user's connector permissions, local gateway tools or production website publication. The portal discovery test should retrieve the root index, a player explanation and its owning current rule section, reporting exact paths and any genuine unresolved detail.
