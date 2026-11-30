# Mystaria Character Manager — Orbcraft expansion

Open `dist/Mystaria-Character-Manager-Orbcraft.html` in a current browser. It is self-contained and works offline; no server or installation is required. Existing Warlock/Jester profiles, JSON backups, progression, inventory, Spell Workshop, portraits and shared-storage code remain in the original application.

Choose **Orbcraft Workshop** in the sidebar. **New Kobold draft** creates a separate character. Buy skills, create a Gadget, acquire a primary and its supporting parts, and inspect its live construction checks. Create an Assembly to mount existing Gadgets and extra Codexes. Select each Gadget to assign dedicated/shared sources. **Templates** includes fourteen validated examples; examples record existing equipment and are not free equipment grants to another character. Export a character backup before experimenting with an existing campaign record.

The approved rules remain in `40_Kobold_Technology_and_Orbcraft.md`. Newly completed numerical calibration is visibly provisional in the shared catalogue and `43_Orbcraft_Construction_and_Play_PROVISIONAL.md`. The builder makes usable calculations without claiming final combat balance.

## Source layout

- `baseline.html`: unchanged prior functional Jestercraft sheet, with its original embedded starter profiles and empty connection credentials.
- `build.py`: guarded extension of that sheet, embedding the shared catalogue and examples.
- `src/orbcraft.js`: component identity, mounting, stats, actions, independent resources, repair, living minds and engineering export.
- `src/orbcraft-ui.js`, `src/orbcraft.css`: integrated workshop interface using the original character store, modals, save/backup and transaction path.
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
