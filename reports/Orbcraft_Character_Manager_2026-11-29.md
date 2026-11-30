# Orbcraft rules and Character Manager delivery

## Connected graph UI — November 29

Revision `2026-11-29.graph.4` implements the author's graph reference: Frame/body anchor, colored function/supply/waste/plating nodes, connected paths, whole-Gadget slots, missing-part suggestions, actual operational warnings, stat bars and six large vector silhouettes. These are exact interface pictograms embedded in the offline file, with no external image dependencies. All Orbcraft dropdowns are replaced with button-style native radio choices; long choice sets are searchable. Every part opens its description, configuration/materials, compatible submodules and connections. Red deletion offers Cancel, delete contents, or keep parts.

The graph is connected to actual resource accounting. Individual functions can draw dedicated or shared Codexes. Source-to-filter-to-cell links affect captured/escaped Hex; per-source Quality and real free cell capacity govern capture, with no duplication through parallel filters. Multiple direct functions retain independent action selection and one shared turn; additional functions promote the existing housing to an Assembly. Whole Gadgets retain identity and private resource links on insertion. Direct Hardlight projector sets activate/upkeep independently through real fuel. Old graph-free saves retain inferred equivalent links until edited, and viewing a graph remains nonmutating.

Approved special Frame/Structure materials are visible as buttons. Actual selected material is consumed when manufacturing. Skyvein's previously open uplift is completed with explicitly provisional reference physical mass x1 / nourished net gravitational Weight x-0.5, retaining approved HP/load multipliers, physical inertia and real propulsion requirements. No material rarity Gem surcharge or unapproved living-Serpent-Steel forging is added. These numerical assumptions are printed in the construction reference and material details.

The graph adds 27 checks covering multiple Codexes/cells/filters and actual capture, dedicated action payments, multi-function assemblies, empty/discharge/color/load failures and their fixes, special materials, manufacture, deletion, nested identities, graph-template remapping, malformed links, direct projector upkeep, node colors, inapplicable-stat hiding, dropdown-free menus and all silhouettes. The full suite has **221 distinct checks** (238 executions including the repeated UI checks), including the actual downloaded-HTML startup checks for all fourteen saved examples. Fourteen native engineering receipts are refreshed separately. Actual browser visual preview remains unavailable: the Codex preview request failed; only automated UI/HTML execution and graph-model checks are claimed. No live service or production deployment is changed.

## Saved-profile startup correction — November 29

Revision `2026-11-29.crafting.3` corrects the reported `Cannot access 'orbButton' before initialization` error. The builder had appended extension `let`/`const` initializers after `await boot()`. Reopening a saved profile with Orbcraft equipment renders immediately during store loading and reached the uninitialized helper. Function declarations were available, but helper constants were still in their temporal dead zone. The earlier fresh-only startup check did not exercise this saved-equipment route.

The builder now initializes all extension state, helpers and listeners before the unchanged boot call. No cache reset, save replacement or new migration is used. The new startup suite evaluates the exact script extracted from the delivered HTML, without replacing its boot call or using the manual UI test initializer. It runs the actual BrowserCache with an in-memory IndexedDB service. Before the fix it reproduced the exact reported startup error for all fourteen saved Orbcraft examples; after the fix, fresh startup and all fourteen saved-profile startups pass. These checks verify preservation of identity, progression, purchases, inventory, resources, wallet and Orbcraft data. The full suite now passes **194 distinct checks** (211 executions including the repeated 17 UI checks).

## Crafting usability correction — November 29

The revised UI (`2026-11-29.crafting.2`) addresses the author's direct usability review. Crafts & upgrades now renders spell-Craft channel/mastery values only for the spell Crafts that provide them; Orbcraft has its own hardware explanation and unlock controls. **Crafting** is a dedicated grey/disabled sidebar entry until unlocked by its explicit button or by learning Orbcraft's entry Fabrication I skill at the existing cost. The unlock button itself charges no SP.

Examples now open read-only inspection menus, never switch profiles, and expose every nested assembly, gadget, component, submodule, mode, recipe, requirement and actual resource state. The active document and device profile selection remain unchanged. A saved-character shortcut helps recover the original profile after the earlier version's example switching.

Build inspectors now expose **Add submodules** and **Construction modes** directly. Compatible modules identify the actual target and default to matching Quality; supporting-source upgrades bind to one specific Codex/Cell/Orb and maintain that association through template copies. Separate Codexes can receive separate stabilizing chambers. Chamber, storage and computer-core bonuses use the real component statistics; removed or destroyed upgrades stop supplying those bonuses. Screw/Wire capacity displays and operating limits use the same expanded capacity.

Vehicle profiles expose Racer/Hauler/Endurance on the combined build and configure its propulsion. Frame Standard/Reinforced/Fortress remains distinct. Every configurable part offers named tradeoffs and a live numerical preview before saving. Reconfiguration neither repairs existing damage nor refills supplies; reducing storage cannot silently discard actual mana. Physical reconstruction modes are setup choices outside combat.

All 136 component definitions have plain-language purpose text. Complete builds summarize installed functions, actual preview output/fuel, movement, machine attributes, protection, separate mana sources, cybernetic/sensor/control contributions and present limitations. Original technical rules and detailed statistical receipts remain available for inspection.

The revision adds 23 targeted checks, including all main tabs and all five Edit Mode subsections across every example and preserved starter profile, real unlock/skill/acquisition/configuration transactions, read-only example navigation, active profile selection, live preview input, Racer statistics, targeted modules and failure atomicity. The final full suite has **179 distinct checks** (196 executions including the repeated 17 UI checks), plus the fourteen refreshed native engineering receipts. Browser-driven visual testing remains blocked as described below; no visual pass is claimed. The updated files remain on the existing unmerged review PR.

The November 29 brief is implemented as a playable provisional expansion of the existing offline Character Manager. The complete numerical catalogue is available now: 136 component definitions, 18 skills, Quality I-VI rows, size scaling, construction recipes, prices, time, operating profiles and resource rules. New calibration is explicitly provisional. It is not described as a previously approved balance result.

## Source and precedence audit

Compared the latest explicit author decisions in the implementation brief with the canonical index, changelog, Orbcraft owner, equipment/economy, Sorcery, races, combat/Shimmer and Gem-price references at Codex commit `453e52e483f7e78bd6be5047a0c4d5f7ac573899`. Preserved detailed historical passages under an explicit supersession notice instead of silently deleting valid older material. The public discipline lesson teaches approved architecture and repair/dermal/mind principles; the full newly selected numerical calibration stays in clearly provisional references.

| Issue | Applied current rule |
|---|---|
| Inconsistent historical branch groupings | Five roots: Fieldcraft, Computation, Transmission, Energetics, Cybernetics; shared Fabrication |
| Fabrication rank mistaken for extra Power | Rank qualifies operation/manufacture and Mount allowance; actual INT, implement hardware and paid investment determine output |
| Fabricator distinctions | Six separate modes, one primary per Gadget, compatible submodules and living active operation |
| Missing repair costs | Real five-charge kits; relative proficiency; 25/50/75% maximum-HP sacrifice; workshop restoration at twenty times ordinary time |
| Heavy dermal treated as quarter plating | Heavy supplies full primary armor; Light supplies additive quarter armor; independent ER; softening retains ER and chronic physiology |
| Prismind and ordinary software conflated | Singular living identity, recorded original imprint, limited education/fusion, no mind copied by host construction/templates |
| Intellect IV/V treated as combat INT | 100/200 equivalence is noncombat; conventional attributes and learned skills remain separate |
| Barrier conflated with projected shield | Barrier uses BR, upkeep and per-crossing-attack MP, with no shield-HP pool; Hardlight shield has its own finite renewable pool |
| Nested Gadgets evade allowance | Persistent component/Gadget/Assembly identity, one parent, cycle checks and recursively counted functional Mounts |
| Multiple Codexes treated as one fictional source | Independent capacities, colors, current contents, throughput, configuration, damage and dedicated/shared assignment |
| Machine receives creator attributes/extra reserve | Hardware STR/DEX and loads; operator Integration; one linked Hero reserve, preserved as a fraction on transfer |

## Usable files

- `tools/character-manager/dist/Mystaria-Character-Manager-Orbcraft.html`: open locally in a current browser; one self-contained offline file.
- `rules/orbcraft/catalog.json`: shared machine-readable definitions, compiled by `build_catalog.py` and embedded by the manager builder.
- `42_Orbcraft_Playable_Catalogue_PROVISIONAL.md`: all printed skill and component rows.
- `43_Orbcraft_Construction_and_Play_PROVISIONAL.md`: complete construction, control, action, weapon, field, repair, cybernetic and living-mind reference.
- `tools/character-manager/src/`: engine extension, integrated workshop UI and styles.
- `tools/character-manager/examples/`: fourteen full characters, budget/construction validation, native engineering inputs and receipts.

The workshop uses the existing character store and transaction path. Old Warlock/Jester pages, purchases, progression, mana, inventory, portraits, backups and configured shared persistence remain available. Orbcraft saves add isolated versioned data under `orbcraft`; legacy characters acquire no new equipment or duplicated income merely by loading.

Create a Gadget, acquire its primary and supporting parts, then mount it into an Assembly if wanted. Existing parts can be unmounted and transferred with their identity, damage and resources intact. Construction warnings identify actual missing hardware or overloaded capacities. Source selection supports dedicated or shared Codexes, capacitors and compatible external supplies. Direct personal feed uses real body mana, racial restrictions and the shared Channel Limit. Templates request owned/shop/manufactured acquisition; purchases debit Gems and manufacture spends prepared materials. All copies start empty, inactive and without copied living minds. Conventional weapon bodies have a separate explicit acquisition choice and are weighed once.

Action previews identify actual damage/status, Accuracy, reach, fuel, actions and errors. Confirmed use spends actual resources even on a miss. Shared action/offensive limits, throughput, finite screws/wire/ammunition, capacitor expiry, Hex capture/escape, projection upkeep and repair charges are tracked. Barrier interception and Hardlight shield damage have separate controls. Cybernetics include anatomy checks, powered upkeep, Auxiliary Heart recovery, shared Pain Editor reserve, loaded medical doses and chronic interface Hex. Existing potion effects and ordinary target-side status/damage adjudication use their normal game rules.

## Provisional numerical choices

The detailed values and formulas are already printed in the two provisional references and shared catalogue. None require a later balancing pass to supply missing numbers.

| Area | Selected working calibration |
|---|---|
| Progression | Five ranks per root and Fabrication, 5 SP/rank; research unlocks 5 SP; optional Aesthetic Engineering 1 SP |
| Fabricator output | INT marginal magical contribution plus hardware implement 10/20/35/50/65/80; paid 1/2/4/8/12/20 MP investment ladder; submodules explicitly trade output, efficiency, accuracy, range or stock |
| Manufacturing | Explicit prepared-material proportions, Quality/size stock and time; Craft INT 10/25/50/75/100; VI requires matching actual Anvilcant V collaboration, never divine shop stock |
| Appraisal | Separate Gem and Silver reference appraisals, without asserting an exchange rate or manufacturing divine Gems |
| Missing ordinary component ratings | Finite provisional Weight, HP, ranges, Accuracy, operating MP and scaling; null only for inapplicable statistics |
| Ordinary implant physiology | 1% natural maximum-HP displacement per system; chronic bodily Hex equal to Quality, natural END processing only |
| Heavy dermal burden | Ordinary worn-armor Weight by tier/class; independent ER has additional .75x reference Weight; Light retains quarter plating |
| Consumables | Repair Kit five charges; finite screws and physical wire; grenade payload rows and areas; destructive recycling yields half prepared-material stock, qualified Nymbrin full stock |
| Precision | Fractional MP/Weight to 1e-6, final printed integers floored once; lost maximum HP and escaping whole Hex use stated upward rounding |

## Validation evidence

On the delivered build, the local suite passed **156 distinct automated checks** (173 executions because the portrait suite deliberately imports and reruns 17 UI checks). It covers the new catalogue, sources, graphs, nested limits, all six Fabricators, repair, mind singularity, cybernetics, direct body feed, barriers/Hardlight, acquisition, startup, persistence, UI execution and the preserved Warlock/Jester regression programs. Portrait verification includes a real 350 KB PNG.

Fourteen deterministic example characters separately passed advancement budgets, construction and save/load checks: entry engineer, marksman, six-mode Fabricator, Screws/Wirecraft specialist, scavenger, cybernetic warrior, hybrid dermal wearer, Prismind engineer, Animind researcher, autonomous drone, powered armor, piloted mecha, autonomous mecha and a multiple-Gadget/multiple-Codex vehicle.

All fourteen exported inputs also passed the **real existing `engineering-1` evaluator**, from unchanged Combat Lab source at `943641e37d539c4fb39a88615289af37c6c65e51`. Assertions check feasible construction, zero resource failures, exact physical Weight and actual MP consumption. The full receipts are committed. This evaluates construction/resource feasibility; it is not a competitive combat simulation or a win-rate claim.

Rebuild and verification commands are in the manager README. The actual test environment was Windows, Node 26.13.0 and Python 3.15.2. Tests use the original engine functions and real engineering evaluator, with in-memory browser services for UI execution.

## Limits and balance review

Browser-driven visual verification could not run because this environment blocked local-network/file navigation. Automated UI render/execution and full startup checks pass; a real browser layout/download pass remains unverified. The delivered HTML can be opened directly by the user.

Target-side tactical geometry, legal material access, environmental paths, surgical access, actual living contributors, hit rolls and potion Toxicity remain tabletop facts. The tool checks supplied conditions and exposes printed rules rather than inventing a target or declaring an automatic hit. Recorded already-owned stock/mana/equipment is explicitly an inventory entry, not a free generation action.

Priority playtest comparisons are Fabricator INT/implement scaling against ordinary Sorcery, high-tier combined submodule throughput, Heavy dermal burden/ER, autonomous mecha operating costs, cybernetic physiology and provisional recipes/appraisals. These have complete usable values; further playtesting may justify changing calibration. No unsupported claim of final parity is made.

This is a major code change, so repository instructions require a review branch/PR. The change remains **unmerged** until authorized. No live Combat Lab runtime, queue, experiment database, launcher, website publishing workflow or release limit was changed or deployed.
