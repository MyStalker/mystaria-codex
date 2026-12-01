# Mystaria Character Manager — Orbcraft expansion

Revision `2026-11-29.graph.4` adds the connected construction chart. Select a construction in **Crafting > Build & equip**. The Frame/body anchors the chart; function modules are red, Codexes blue, Hex handling purple, plating white, and support types have their own accents. The large background symbol can be changed with **Appearance** (gun, sword, glove, suit, mecha or industrial mecha).

Click any part for its explanation, construction/material choices, compatible submodules and connections. All Orbcraft choice menus use button-style choices, with search for long lists, rather than dropdowns. **Add component** installs directly into the selected construction. Adding another primary function promotes a single-function housing to an assembly while retaining its identity; slot counts, physical support and real action/resource limits still apply. **Slot existing gadget / part** mounts the original complete item with its condition and reserves.

The connection editor links Codexes to individual functions and **Codex > Hex Filter > Hex-Cell** waste paths. Sources, filters and cells can be shared or dedicated. Capture uses the actual paid source Quality and available connected cell space; extra paths never duplicate particles. Legacy constructions retain inferred equivalent connections until explicitly edited. Graph views do not mutate old saves.

Warnings explain missing suggested hardware, missing required parts, overload, incompatible mana, empty stores and insufficient discharge. Clicking a warning opens the responsible part, refilling, connections or component selection. Bars show actual available machine ratings and hide inapplicable ones. Examples include this graph in read-only inspection.

**Delete construction** is a red button with an in-app Cancel/Delete choice. It can remove the complete record and contents or remove only the housing while keeping parts. It refunds no Gems or resources. Frame/Structure material choices include Boughsteel, Springsteel, Adamantite, Reprise Bronze and Skyvein. Skyvein's exact uplift completion is explicitly provisional; gravity and physical inertia remain separate.

Open `dist/Mystaria-Character-Manager-Orbcraft.html` in a current browser. It is self-contained and works offline; no server or installation is required. Existing Warlock/Jester profiles, JSON backups, progression, inventory, Spell Workshop, portraits and shared-storage code remain in the original application.

Choose **Unlock Orbcraft** to activate the grey **Crafting** sidebar tab. Learning Fabrication I from **Edit Mode > Crafts & upgrades** also unlocks it, at the existing 5 SP cost. The unlock button itself makes no purchase. Create a Gadget, acquire a primary and its supporting parts, and inspect its live construction checks. Create an Assembly to mount existing Gadgets and extra Codexes. Select each Gadget to assign dedicated/shared sources.

Each build has a **What this gadget/assembly can do** explanation and prominent **Add submodules** and **Construction modes** buttons. Submodules list their compatible targets, effects and tradeoffs; acquisition defaults to the target Quality. Structures, Frames, Codexes and mechanical parts expose their actual modes and a live numerical preview. Vehicle profiles include **Racer**, **Hauler** and **Endurance**, configuring propulsion while keeping Frame durability a separate choice. Installed component rows also link directly to construction mode settings.

**Example inspection** opens fourteen read-only example menus. Drill into assemblies, gadgets and every part for its explanation, statistics, configuration, recipe, prerequisites and current resource state. Opening or closing an example never switches or saves the active character. **Your saved characters** restores access to original profiles after the previous version's example switching. **Saved designs** remains the separate explicit acquisition flow for your own templates. Export a character backup before experimenting with an existing campaign record.

The approved rules remain in `40_Kobold_Technology_and_Orbcraft.md`. Newly completed numerical calibration is visibly provisional in the shared catalogue and `43_Orbcraft_Construction_and_Play_PROVISIONAL.md`. The builder makes usable calculations without claiming final combat balance.

## Source layout

- `baseline.html`: unchanged prior functional Jestercraft sheet, with its original embedded starter profiles and empty connection credentials.
- `build.py`: guarded extension of that sheet, embedding the shared catalogue and examples.
- `src/orbcraft.js`: component identity, mounting, stats, actions, independent resources, repair, living minds and engineering export.
- `src/orbcraft-ui.js`, `src/orbcraft.css`: integrated workshop interface using the original character store, modals, save/backup and transaction path.
- `src/orbcraft-workshop.js`: Crafting access, read-only example inspector, compatible submodule selection, construction profiles, live mode previews and plain-language summaries.
- `examples/characters.json`: deterministic example profiles at levels 1/25/50/75/100.
- `examples/engineering-inputs.json`, `engineering-receipts.json`: actual existing-engine feasibility/resource evaluations, not win-rate simulations.
- `tests/`: extension tests plus the preserved pre-existing regression programs.

## Rebuild and verify

From repository root:

```powershell
python rules/orbcraft/build_catalog.py
python tools/character-manager/build.py
node tools/character-manager/tests/examples.cjs
python tools/character-manager/build.py
node tools/character-manager/tests/export_engineering.cjs
node tools/character-manager/tests/run.cjs
python tools/character-manager/tests/verify_engineering.py PATH_TO_MYSTARIA_COMBAT_LAB
```

The second build embeds the just-validated deterministic examples. Tests run locally and never restart Combat Lab, write to its live queue, touch experiment databases, change launcher settings or raise resource limits. Native receipt verification uses the unchanged `engineering-1` evaluator from `MyStalker/mystaria-combat-lab` at commit `943641e37d539c4fb39a88615289af37c6c65e51`.

`baseline.html` is the prior application, not a second maintained rules engine. The extension calls existing advancement, equipment, mana, action and persistence functions. New component numbers live in one compiled catalogue. New save data is isolated under `orbcraft`; old receipts and independent Craft data are retained.

Browser-driven visual verification was blocked by the preview environment's local-network/file navigation policy. Automated UI execution/render checks and startup checks pass; visual layout and real browser download interactions still need a human pass.

The Crafting UI revision `2026-11-29.crafting.2` fixes the Crafts & upgrades Channel Limit crash. Tests now exercise every Edit Mode subsection and main tab for all examples and preserved starter profiles, plus the real unlock, acquisition and construction-mode submit handlers. Example inspection is checked against the entire active document and device profile-selection state.

Revision `2026-11-29.crafting.3` fixes reopening a saved Orbcraft profile. All extension helper constants and state initialize before `boot()` loads and renders the device save. `tests/startup-profiles.cjs` evaluates the exact script extracted from the downloadable HTML with its actual `boot()` and `BrowserCache`, supplying only in-memory browser services. It checks fresh startup and reopening all fourteen saved Orbcraft examples, with identity, purchases, equipment, resources, wallet and Orbcraft state preserved. No storage reset is part of this fix. The full suite passes 194 distinct checks (211 executions including the repeated UI checks).
