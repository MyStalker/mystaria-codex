# Orbcraft playable component reference

Generated from `rules/orbcraft/catalog.json`. Existing approved working statistics are retained; numerical completion is **provisional**, authorized November 29. `—` means inapplicable, never an undefined playable value. Vehicle/structure/dermal special calculations are in the construction reference.

## Skills

| Skill | Ranks | SP/rank | Prerequisites | Unlock |
|---|---:|---:|---|---|
| Fabrication | 5 | 5 | {} | Manufacture matching-quality components, operate Fabricators, and integrate 1/2/4/8/16 functional gadgets. Purchased higher-quality parts may be mounted without manufacturing them. |
| Fieldcraft | 5 | 5 | {} | Unlock fieldcraft technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power. |
| Computation | 5 | 5 | {} | Unlock computation technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power. |
| Transmission | 5 | 5 | {} | Unlock transmission technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power. |
| Energetics | 5 | 5 | {} | Unlock energetics technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power. |
| Cybernetics | 5 | 5 | {} | Unlock cybernetics technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power. |
| Kinetic Engineering | 1 | 5 | {"fieldcraft": 1} | Tractors, Repulsors and full recoil compensation. |
| Hardlight Engineering | 1 | 5 | {"fieldcraft": 2} | Kinetic barriers and sustained equipment; no detached projectiles. |
| Magne-Field Research | 1 | 5 | {"fieldcraft": 5} | Metal-connected fabrication, Freefield and Magnetization. |
| Prismind Interface | 1 | 5 | {"computation": 3} | Host one singular living Prismind, imprint and cage it. |
| Prismind Fusion | 1 | 5 | {"computation": 4} | Eligible living fusion and template education; does not copy minds. |
| Anima Research | 1 | 5 | {"computation": 5, "prismind-interface": 1} | Rediscovered classified Animind technology and Anima Projectors; requires Prismind Interface. |
| Countersensor Engineering | 1 | 5 | {"transmission": 2} | Modality-specific concealment, Counterwave and acoustic surveying. |
| Colored Engineering | 1 | 5 | {"energetics": 2} | Matched-affinity cores, filters and specialized colored hardware. |
| Ordnance Engineering | 1 | 5 | {"energetics": 2} | Purpose-built grenades, launchers, special ammunition and rupture emitters. |
| Wirecraft | 1 | 5 | {"energetics": 1} | Conductive wiring, mana networking, charged terrain and biological patch repair. |
| Advanced Surgery | 1 | 5 | {"cybernetics": 3} | Auxiliary hearts, pain editors and full neural reconstruction. |
| Aesthetic Engineering | 1 | 1 | {"fabrication": 1} | Optional 1 SP unlock; aesthetic scope follows Fabrication. Rank 1 surface changes, rank 2 articulated prosthetic appearance, rank 3 lifelike full-body reconstruction; ranks 4–5 finer detail. No functional racial abilities or Hex from mana-free aesthetics. |

## Component profiles

### Load-bearing Structure

Separate load-bearing chassis. Boughsteel size Weight .1/1/4/16/64 and capacity 1/4/16/64/256, times Quality. Frame supplies HP independently.

Category: structure; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 1 | 0.5 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 3 | 1.0 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 10 | 4.0 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 30 | 12.0 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 90 | 36.0 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 135.0 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Repair Kit

Five tracked charges of real prepared spare parts, sized and tiered for the target. Each repair consumes one charge; kits may be manufactured from actual scrap stock.

Category: resource; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | 5 | — | — | 10 | 10 | 0.5 | 1 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | 5 | — | — | 30 | 30 | 1.5 | 2 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | 5 | — | — | 500 | 500 | 5.0 | 8 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | 5 | — | — | 4000 | 4000 | 15.0 | 24 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | 5 | — | — | 12500 | 12500 | 45.0 | 72 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | 5 | — | — | 25000 | 25000 | 67.5 | 144 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### HP-providing Frame

Vehicle Boughsteel HP; size factors .05, 1/6, .5, 1, 4. Standard/Reinforced/Fortress HP ×1/1.5/2.5 and Weight ×1/2/4.

Category: frame; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 150 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 0.5 | 2 |
| 2 | 0.75 | 200 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 1.5 | 4 |
| 3 | 1.0 | 255 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 5.0 | 16 |
| 4 | 1.25 | 315 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 15.0 | 48 |
| 5 | 1.5 | 370 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 45.0 | 144 |
| 6 | 1.5 | 425 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 67.5 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Codex

Shared multicolor capacity. Reservoir ×2/.5/.75, Pulse ×.75/3/.75, Rapid-cycle ×.75/1/3 capacity/discharge/recharge. Single-color core +50% capacity only.

Category: supply; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.8, "Springsteel": 0.2}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | 7.5 | 3 | 3.75 | 20 | 20 | 0.5 | 2 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | 11.25 | 4.5 | 5.625 | 60 | 60 | 1.5 | 4 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | 15 | 6 | 7.5 | 1000 | 1000 | 5.0 | 16 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | 18.75 | 7.5 | 9.375 | 8000 | 8000 | 15.0 | 48 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | 22.5 | 9 | 11.25 | 25000 | 25000 | 45.0 | 144 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | 26.25 | 10.5 | 13.125 | 50000 | 50000 | 67.5 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Capacitor

Stores actual transferred mana for one minute from initial charging. Whole capacity may discharge in one activation. No amplification or generated mana.

Category: supply; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.8, "Springsteel": 0.2}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0 | — | —/—/— | — | 7.5 | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.0 | — | —/—/— | — | 11.25 | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0 | — | —/—/— | — | 15 | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.0 | — | —/—/— | — | 18.75 | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0 | — | —/—/— | — | 22.5 | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.0 | — | —/—/— | — | 26.25 | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Centaur Leywell adapter

Imported Centaur technology; Orbcraft mounts an existing reservoir. Adapter uses Codex-equivalent provisional ratings. Manufacturing the Leywell requires Anvilcant, never granted by this tree.

Category: supply; construct: {"energetics": 2}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.9, "Boughsteel": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 25 | 0 | — | —/—/— | — | 7.5 | 3 | 3.75 | 20 | 20 | 2 | 2 |
| 2 | 3.0 | 37 | 0.0 | — | —/—/— | — | 11.25 | 4.5 | 5.625 | 60 | 60 | 6 | 4 |
| 3 | 4 | 50 | 0 | — | —/—/— | — | 15 | 6 | 7.5 | 1000 | 1000 | 20 | 16 |
| 4 | 5.0 | 62 | 0.0 | — | —/—/— | — | 18.75 | 7.5 | 9.375 | 8000 | 8000 | 60 | 48 |
| 5 | 6 | 75 | 0 | — | —/—/— | — | 22.5 | 9 | 11.25 | 25000 | 25000 | 180 | 144 |
| 6 | 6 | 87 | 0.0 | — | —/—/— | — | 26.25 | 10.5 | 13.125 | 50000 | 50000 | 270.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hex-Cell

Capacity is twice equivalent standard Codex MP. One particle per actual operating MP; empty-cell refueling creates no fictitious waste.

Category: waste; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.4, "Nullporcelain": 0.6}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | 15 | — | — | 10 | 10 | 0.5 | 1 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | 22.5 | — | — | 30 | 30 | 1.5 | 2 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | 30 | — | — | 500 | 500 | 5.0 | 8 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | 37.5 | — | — | 4000 | 4000 | 15.0 | 24 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | 45 | — | — | 12500 | 12500 | 45.0 | 72 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | 52.5 | — | — | 25000 | 25000 | 67.5 | 144 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hex Filter

Capture max(0,1−(highest connected source Quality−filter Quality)/3), capped at 1. Excess over Cell capacity escapes.

Category: waste; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Nullporcelain": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Orb

Processing is Quality; Bandwidth 1/1/2/4/8/16/32. Consciousness and Intellect are separate. Passive storage needs no tracked memory units.

Category: controller; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Springsteel": 0.5}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | 1 | — | — | 20 | 20 | 0.25 | 2 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | 2 | — | — | 60 | 60 | 0.75 | 4 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | 4 | — | — | 1000 | 1000 | 2.5 | 16 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | 8 | — | — | 8000 | 8000 | 7.5 | 48 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | 16 | — | — | 25000 | 25000 | 22.5 | 144 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | 32 | — | — | 50000 | 50000 | 33.75 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Manual Controls

Direct operation using the living operator’s actions.

Category: controller; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.1 | 25 | 0 | — | —/—/— | — | — | — | — | 2.5 | 2.5 | 0.1 | 0.25 |
| 2 | 0.15 | 37 | 0.0 | — | —/—/— | — | — | — | — | 7.5 | 7.5 | 0.3 | 0.5 |
| 3 | 0.2 | 50 | 0 | — | —/—/— | — | — | — | — | 125.0 | 125.0 | 1.0 | 2.0 |
| 4 | 0.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 1000.0 | 1000.0 | 3.0 | 6.0 |
| 5 | 0.3 | 75 | 0 | — | —/—/— | — | — | — | — | 3125.0 | 3125.0 | 9.0 | 18.0 |
| 6 | 0.3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 13.5 | 36.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Mechanical / Sensor Trigger

One preset sensed condition activates a supported prepared utility function, using normal owner action limits. No Fabricator automation.

Category: controller; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.1 | 25 | 0 | — | —/—/— | — | — | — | — | 2.5 | 2.5 | 0.1 | 0.25 |
| 2 | 0.15 | 37 | 0.0 | — | —/—/— | — | — | — | — | 7.5 | 7.5 | 0.3 | 0.5 |
| 3 | 0.2 | 50 | 0 | — | —/—/— | — | — | — | — | 125.0 | 125.0 | 1.0 | 2.0 |
| 4 | 0.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 1000.0 | 1000.0 | 3.0 | 6.0 |
| 5 | 0.3 | 75 | 0 | — | —/—/— | — | — | — | — | 3125.0 | 3125.0 | 9.0 | 18.0 |
| 6 | 0.3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 13.5 | 36.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Assisted Controls

Halve Integration mana multiplier; double applicable output penalty. No hardware output increase.

Category: controller; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.1 | 25 | 0 | — | —/—/— | — | — | — | — | 2.5 | 2.5 | 0.1 | 0.25 |
| 2 | 0.15 | 37 | 0.0 | — | —/—/— | — | — | — | — | 7.5 | 7.5 | 0.3 | 0.5 |
| 3 | 0.2 | 50 | 0 | — | —/—/— | — | — | — | — | 125.0 | 125.0 | 1.0 | 2.0 |
| 4 | 0.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 1000.0 | 1000.0 | 3.0 | 6.0 |
| 5 | 0.3 | 75 | 0 | — | —/—/— | — | — | — | — | 3125.0 | 3125.0 | 9.0 | 18.0 |
| 6 | 0.3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 13.5 | 36.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Biocoded Security

Authorized operator IDs required to operate; one action to reauthorize by current authorized operator.

Category: controller; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.1 | 25 | 0 | — | —/—/— | — | — | — | — | 2.5 | 2.5 | 0.1 | 0.25 |
| 2 | 0.15 | 37 | 0.0 | — | —/—/— | — | — | — | — | 7.5 | 7.5 | 0.3 | 0.5 |
| 3 | 0.2 | 50 | 0 | — | —/—/— | — | — | — | — | 125.0 | 125.0 | 1.0 | 2.0 |
| 4 | 0.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 1000.0 | 1000.0 | 3.0 | 6.0 |
| 5 | 0.3 | 75 | 0 | — | —/—/— | — | — | — | — | 3125.0 | 3125.0 | 9.0 | 18.0 |
| 6 | 0.3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 13.5 | 36.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Cipherlight Transceiver

Local integrated control 30/45/60/80/100 ft by I–V; longer control needs an actual directional Line of Light. Communication 1 MP/30 minutes.

Category: controller; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 100 | —/—/— | — | 1 | — | — | 10 | 10 | 0.25 | 1 |
| 2 | 0.375 | 37 | 0.0 | 300 | —/—/— | — | 2 | — | — | 30 | 30 | 0.75 | 2 |
| 3 | 0.5 | 50 | 0 | 1000 | —/—/— | — | 4 | — | — | 500 | 500 | 2.5 | 8 |
| 4 | 0.625 | 62 | 0.0 | 3000 | —/—/— | — | 8 | — | — | 4000 | 4000 | 7.5 | 24 |
| 5 | 0.75 | 75 | 0 | 10000 | —/—/— | — | 16 | — | — | 12500 | 12500 | 22.5 | 72 |
| 6 | 0.75 | 87 | 0.0 | 30000 | —/—/— | — | 32 | — | — | 25000 | 25000 | 33.75 | 144 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Magic Mirror

Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.

Category: sensor; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 60 | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | 120 | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | 240 | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | 480 | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | 960 | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | 1920 | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Acoustic Sensor

Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.

Category: sensor; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 60 | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | 120 | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | 240 | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | 480 | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | 960 | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | 1920 | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Mana Sensor

Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.

Category: sensor; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 10 | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | 20 | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | 40 | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | 80 | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | 160 | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | 320 | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Physical Sensor

Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.

Category: sensor; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 0 | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | 0 | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | 0 | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | 0 | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | 0 | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | 0 | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Speaker

Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.

Category: sensor; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 60 | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | 120 | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | 240 | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | 480 | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | 960 | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | 1920 | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Omniwrench

10 ft. INT replaces STR for manipulation. Light-weapon damage; half Repulsor throw distance. Field Strip: exhaust actual exposed equipment; one-hand disassembly/reassembly 1 action, two-hand 2. Open a vehicle frame first; resulting weak spot half AR, closed from outside in 1 action.

Category: fabricator; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 10 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 10 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 10 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 10 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 10 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 10 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hardlight Screws

10 ft/Quality, finite occupied screws. Additional screws increase effect by +25% each, maximum 4 per attack provisionally. Rapid-fire distributes one attack; restraints and physical repair occupy stock. Recover eligible screws in 2 actions within 3× attack range.

Category: fabricator; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 10 | 50/50/50 | 2 | 8 | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 20 | 100/100/100 | 4 | 12 | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 30 | 150/150/150 | 6 | 16 | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 40 | 200/200/200 | 8 | 20 | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 50 | 250/250/250 | 10 | 24 | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 60 | 292/292/292 | 12 | 28 | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Arcane Welder

10 ft; distributes heat through material. Thermal attacks use Fire Resistance. Welding buildup at 1× makes equipment Junk for Accuracy/Evasion, 2× removes one item. Burning only with a red projector.

Category: fabricator; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 10 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 10 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 10 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 10 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 10 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 10 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Fluxglue

100 ft, adhesive HP = Defensive Power. Magnitude surcharge two ranks higher; ranks 4/5 unavailable. Active adhesive grapples contacting creatures; hardens after 1 minute, binding persists but safe to traverse.

Category: fabricator; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 100 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 100 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 100 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 100 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 100 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 100 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Wirecraft Emitter

30 ft deployment, finite physical wire. Transfers mana, siphons on a failed magic defense, energizes terrain; compatible screw tethers. Biological repairs sacrifice maximum HP; ordinary healing restores that loss, workshops do not.

Category: fabricator; construct: {"fabrication": 1, "wirecraft": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 30 | 50/50/50 | 2 | 30 | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 30 | 100/100/100 | 4 | 45 | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 30 | 150/150/150 | 6 | 60 | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 30 | 200/200/200 | 8 | 75 | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 30 | 250/250/250 | 10 | 90 | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 30 | 292/292/292 | 12 | 105 | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Magne-Field Emitter

Q5. 10 ft through continuous connected metal, metal has stone reshaping resistance. Temporary articulated constructs/armor/ER/Hex/environment protection end with sustain, area or connection.

Category: fabricator; construct: {"fabrication": 1, "magne-field": 1}, matching Fabrication and INT; operate: {"fabrication": "quality"}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/False. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 2.25 | 75 | 3 | 10 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 10 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Offensive Amplifier

Selected Power ×1.5; active MP ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Defensive Amplifier

Selected Power ×1.5; active MP ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Utility Amplifier

Selected Power ×1.5; active MP ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Efficiency Regulator

Actual MP ×.75; all output Power ×.9.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### High-output Regulator

All Power ×1.5; MP ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Focus Lens

+2 Accuracy; maximum range ×.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Extended Field Lens

Range ×2; all Power ×.75.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Magnitude Lens

+1 rated Magnitude to ordinary cap 5; MP area remains payable.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Field Strip Calibrator

+2 Field Strip Accuracy, all Power ×.75.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hydraulic Jaws

Sunder/breach Piercing AP = floor(.5 Offensive Power).

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Transparency Inspection Lens

1 action, .5 MP, inspect material within tool range without disassembly; no wall sight beyond affected object.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Screw Capacity Rack

Screw/Wire capacity ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Screw Power Driver

All Power ×1.5; MP ×1.5.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Screw Efficiency Recycler

Actual MP ×.75; all output Power ×.9.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Tether Spools

Each occupied screw anchors up to 10 ft of actual wire, charged through Wirecraft.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Freefield Projector

Magne-Field range 30 ft without continuous metal; sustain still required.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Magnetization Projector

1 action, utility MP plus area two ranks higher, max Magnitude 3. Affected matter is magnetically responsive for one minute.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Red Mana Projector

Requires red mana; Welder applies .5 Offensive Power Burning on landed attack.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Laser Emitter

Conventional-equivalent inherent budget. Energy damage, full within half ordinary range, quarter to ordinary maximum; melee exempt. Sunder half fixed Piercing AP. No STR/DEX damage added to ranged output.

Category: weapon; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.25 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.375 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.5 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.625 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.75 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.875 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Plasma Emitter

Conventional-equivalent inherent output, energy damage, doubled applicable ER; landed contact additionally removes 10% current ordinary maximum HP, subject to lawful hit and contact.

Category: weapon; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.25 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.375 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.5 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.625 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.75 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.875 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Sonic Projector

Physical damage plus .5 hardware Power Sonic buildup; Resonator no damage and 1.5 Power buildup. Acoustic medium required. 0.5× scramble, 1× two PP, 2× Stun/Deafened.

Category: weapon; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.25 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.375 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.5 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.625 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.75 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.875 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Vibrodrive

First landed contact attunes; later attacks against same target double fixed AP, never stacking. Local controller remembers one target; Orb permits Quality cap 1/1/1/2/3/4/5.

Category: weapon; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter, acoustic-sensor. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.25 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.375 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.5 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.625 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.75 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.875 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Repulsor

Instant kinetic pulse; span half Tractor, launch 40/80/160/240/320/400/480 ft. Full compensation doubles MP and needs actual terrain anchoring. Collisions double ordinary raw collision only.

Category: weapon; construct: {"fieldcraft": 1, "kinetic-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 1 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.5 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 2 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2.5 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 3 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3.5 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Tractor Beam

Rated Magnitude by size and Quality; one-minute activation. Opposed maneuver to grapple or pin, no extra hit roll. Mechanical recoil STR or full compensation.

Category: field; construct: {"fieldcraft": 1, "kinetic-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 2 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 3.0 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 4 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 5.0 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 6 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 7.0 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Kinetic Barrier

Canonical Kinetic/Energy BR field, never shield HP. One action activates with first upkeep; pay same listed cost each active turn and eligible crossing attack. No grapple or movement prevention. Collimator makes a fixed one-way permeable wall.

Category: field; construct: {"fieldcraft": 1, "hardlight-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.75 | 30 | —/50/— | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 1.25 | 30 | —/80/— | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 1.75 | 30 | —/120/— | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 2 | 30 | —/160/— | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 2.5 | 30 | —/200/— | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 3 | 30 | —/240/— | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hardlight Projector

Weapon Projector: one supported conventional melee weapon or shield at a time. Separate armor/shield projectors use separate Mounts. One assembly action activates/reconfigures the set. Fixed per-round upkeep, no detached projectiles.

Category: field; construct: {"fieldcraft": 1, "hardlight-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.083333 | 5 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.125 | 5 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.166667 | 5 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.208333 | 5 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.25 | 5 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.291667 | 5 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Rupture Emitter

Hardware Power only. Intensity investment 2/4/8/20 MP gives ×1/1.5/2/3, plus legal area. Does not also stack native Overcharge.

Category: weapon; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.5 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.75 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 1.0 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 1.25 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 1.5 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 1.75 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Disruptor

Breach eligible barrier for 1.5 Power, no spillover. Interference lasts one round on integrity contest. No physical/enchantment/Shimmer suppression.

Category: weapon; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.5 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.75 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 1.0 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 1.25 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 1.5 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 1.75 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Cipherlight Neural Modulator

Fear or Anger fixed at manufacture; pure 1.5 Power buildup, no damage/Sleep/Charm. Actual Line of Light and security apply; universal 1×/2× status thresholds provisionally reconciled.

Category: weapon; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter, transceiver, orb. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.5 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.75 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 1.0 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 1.25 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 1.5 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 1.75 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Imperial Field Modulator

Permanent Matter Core; no ordinary ammo tracker. Light/Medium/Heavy inherent arrays apply once, then configuration. No conventional body damage added. Burst 3× MP/+2 hit; automatic 5× MP/+25% intrinsic or distributed Sweep.

Category: weapon; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.25 | 60 | 50/50/50 | 2 | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.375 | 90 | 100/100/100 | 4 | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.5 | 120 | 150/150/150 | 6 | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.625 | 150 | 200/200/200 | 8 | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.75 | 180 | 250/250/250 | 10 | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.875 | 210 | 292/292/292 | 12 | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hardlight Armor Projector

Separate functional projector and Mount. Fixed upkeep = matched standard Codex capacity / 90, multiplied by Light .75 / Medium 1 / Heavy 1.5. Armor uses stronger applicable conventional-equivalent AR, never stacks full primary armor. Shield maximum HP Light/Medium H_generalist/6, Heavy H_generalist/3; renew once per own turn while fueled, never on mid-turn reshaping.

Category: field; construct: {"fieldcraft": 1, "hardlight-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.083333 | 5 | —/—/— | — | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.125 | 5 | —/—/— | — | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.166667 | 5 | —/—/— | — | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.208333 | 5 | —/—/— | — | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.25 | 5 | —/—/— | — | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.291667 | 5 | —/—/— | — | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hardlight Shield Projector

Separate functional projector and Mount. Fixed upkeep = matched standard Codex capacity / 90, multiplied by Light .75 / Medium 1 / Heavy 1.5. Armor uses stronger applicable conventional-equivalent AR, never stacks full primary armor. Shield maximum HP Light/Medium H_generalist/6, Heavy H_generalist/3; renew once per own turn while fueled, never on mid-turn reshaping.

Category: field; construct: {"fieldcraft": 1, "hardlight-engineering": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0.083333 | 5 | —/—/— | — | — | — | — | 20 | 20 | 0.75 | 2 |
| 2 | 1.125 | 37 | 0.125 | 5 | —/—/— | — | — | — | — | 60 | 60 | 2.25 | 4 |
| 3 | 1.5 | 50 | 0.166667 | 5 | —/—/— | — | — | — | — | 1000 | 1000 | 7.5 | 16 |
| 4 | 1.875 | 62 | 0.208333 | 5 | —/—/— | — | — | — | — | 8000 | 8000 | 22.5 | 48 |
| 5 | 2.25 | 75 | 0.25 | 5 | —/—/— | — | — | — | — | 25000 | 25000 | 67.5 | 144 |
| 6 | 2.25 | 87 | 0.291667 | 5 | —/—/— | — | — | — | — | 50000 | 50000 | 101.25 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Dual-Field Emitter

Barrier-only matched second Emitter. Both Kinetic and Energy modes simultaneously; double upkeep and each eligible crossing-attack cost. No extra functional Mount.

Category: submodule; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0 | — | —/—/— | — | — | — | — | 10 | 10 | 0.75 | 1 |
| 2 | 1.125 | 37 | 0.0 | — | —/—/— | — | — | — | — | 30 | 30 | 2.25 | 2 |
| 3 | 1.5 | 50 | 0 | — | —/—/— | — | — | — | — | 500 | 500 | 7.5 | 8 |
| 4 | 1.875 | 62 | 0.0 | — | —/—/— | — | — | — | — | 4000 | 4000 | 22.5 | 24 |
| 5 | 2.25 | 75 | 0 | — | —/—/— | — | — | — | — | 12500 | 12500 | 67.5 | 72 |
| 6 | 2.25 | 87 | 0.0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 101.25 | 144 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Auxiliary Grenade Launcher

One action to fire one actually loaded grenade, one action to reload each slot. Launcher changes delivery only; payload has its own Accuracy, damage and area. Auxiliary consumes one functional Mount.

Category: launcher; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1.5 | 25 | 0 | 60 | —/—/— | — | 1 | — | — | 20 | 20 | 1.5 | 2 |
| 2 | 2.25 | 37 | 0.0 | 60 | —/—/— | — | 1 | — | — | 60 | 60 | 4.5 | 4 |
| 3 | 3.0 | 50 | 0 | 60 | —/—/— | — | 1 | — | — | 1000 | 1000 | 15.0 | 16 |
| 4 | 3.75 | 62 | 0.0 | 60 | —/—/— | — | 1 | — | — | 8000 | 8000 | 45.0 | 48 |
| 5 | 4.5 | 75 | 0 | 60 | —/—/— | — | 1 | — | — | 25000 | 25000 | 135.0 | 144 |
| 6 | 4.5 | 87 | 0.0 | 60 | —/—/— | — | 1 | — | — | 50000 | 50000 | 202.5 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Dedicated Grenade Launcher

One action to fire one actually loaded grenade, one action to reload each slot. Launcher changes delivery only; payload has its own Accuracy, damage and area. Auxiliary consumes one functional Mount.

Category: launcher; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 4 | 25 | 0 | 120 | —/—/— | — | 1 | — | — | 20 | 20 | 4 | 2 |
| 2 | 6.0 | 37 | 0.0 | 120 | —/—/— | — | 1 | — | — | 60 | 60 | 12 | 4 |
| 3 | 8 | 50 | 0 | 120 | —/—/— | — | 1 | — | — | 1000 | 1000 | 40 | 16 |
| 4 | 10.0 | 62 | 0.0 | 120 | —/—/— | — | 1 | — | — | 8000 | 8000 | 120 | 48 |
| 5 | 12 | 75 | 0 | 120 | —/—/— | — | 1 | — | — | 25000 | 25000 | 360 | 144 |
| 6 | 12 | 87 | 0.0 | 120 | —/—/— | — | 1 | — | — | 50000 | 50000 | 540.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Repeating Grenade Launcher

One action to fire one actually loaded grenade, one action to reload each slot. Launcher changes delivery only; payload has its own Accuracy, damage and area. Auxiliary consumes one functional Mount.

Category: launcher; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 7 | 25 | 0 | 90 | —/—/— | — | 4 | — | — | 20 | 20 | 7 | 2 |
| 2 | 10.5 | 37 | 0.0 | 90 | —/—/— | — | 4 | — | — | 60 | 60 | 21 | 4 |
| 3 | 14 | 50 | 0 | 90 | —/—/— | — | 4 | — | — | 1000 | 1000 | 70 | 16 |
| 4 | 17.5 | 62 | 0.0 | 90 | —/—/— | — | 4 | — | — | 8000 | 8000 | 210 | 48 |
| 5 | 21 | 75 | 0 | 90 | —/—/— | — | 4 | — | — | 25000 | 25000 | 630 | 144 |
| 6 | 21 | 87 | 0.0 | 90 | —/—/— | — | 4 | — | — | 50000 | 50000 | 945.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Amplifier

+50% hardware output, active MP and applicable Strain.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Economizer

−25% MP, −10% hardware output.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Collimator

+50% range; not stacked with the same collimated profile.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Stabilizer

−25% generated mechanical Strain.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Field Shaper

Choose supported beam/cone/radial pattern before action, no extra action; no target-selectivity.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Full Recoil Control Emitter

One matched extra emitter, no extra Mount. Double field MP, remove recoil STR only with actual supporting terrain.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.75 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.75 | 0.5 |
| 2 | 1.125 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 2.25 | 1.0 |
| 3 | 1.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 7.5 | 4.0 |
| 4 | 1.875 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 22.5 | 12.0 |
| 5 | 2.25 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 67.5 | 36.0 |
| 6 | 2.25 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 101.25 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Stabilizing Chamber

+2 Stability per Codex, +25% Codex Weight, −10% Discharge.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hex Expansion Chamber

+50% Cell capacity; excludes Compression.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hex Compression Chamber

+100% Cell capacity, +50% Cell Weight; excludes Expansion.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Quick Cell

Remove and install Cell in one action instead of two.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Containment Seal

Leakage half-life 60 days instead of 30.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Exhaust Vent

Set exposure location to actual vent destination; no elimination of Hex.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Purge Valve

1 action releases selected stored Hex at actual location.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Transfer Pump

1 action transfers up to Quality×5 Hex to connected compatible Cell with free capacity.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Weaponized Cell

Host attack may deliver up to min(5×Quality,5×paid MP) stored Hex; 1 MP per five Hex, one packet/target/turn.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Flux Cell

5 MP (one each color) +10 Hex + actual water/carbon carrier makes one Flux unit; no additional conversion Hex.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Emergency Containment

Temporarily doubles Cell capacity for five turns after normal capacity is crossed, once per serviced cell; removal never resets timer.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Parallel Core

Orb Bandwidth ×2, Orb Weight ×2; independent combat computation +50% MP.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Orb Accelerator

Effective Processing +1 (cap 6), computation MP ×1.5.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Memory Bank

Stores ordinary archives and templates; no duplicate living minds.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Logic Core

Select one actual domain; matching computation MP ×.75, no generic weapon Accuracy.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Isolation Core

Restricted network exchange; cannot block 30-ft infiltration without real insulation.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Cipherlock

+2 defending hacking check, Orb Bandwidth ×.75.

Category: submodule; construct: {"computation": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Holographic Projector

1 MP/minute, nonphysical imagery bounded by field and Orb Processing.

Category: submodule; construct: {"energetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Counterwave

1 MP/minute, acoustic Stealth +2×Quality and canonical noise-class cancellation; needs sensor and Sonic Projector.

Category: submodule; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Signal Filter

Choose friend/foe exclusions for Neural signals, not universal optical or physical area selectivity.

Category: submodule; construct: {"transmission": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Actuator

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: actuator; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Articulation

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: articulation; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Rotary Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Articulated Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Aquatic Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Rotor Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Thrust Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Arcane Field Propulsion

Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.

Category: propulsion; construct: {"fieldcraft": 1}, matching Fabrication and INT; operate: {}. Needs: control, supply, hex-cell, hex-filter. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 3 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 3 | 3 |
| 2 | 4.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 9 | 6 |
| 3 | 6 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 30 | 24 |
| 4 | 7.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 90 | 72 |
| 5 | 9 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 270 | 216 |
| 6 | 9 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 405.0 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Boughsteel Light Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Boughsteel Medium Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Boughsteel Heavy Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Adamantite Light Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Adamantite": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Adamantite Medium Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Adamantite": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Adamantite Heavy Plating

Independent passive AR with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Adamantite": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Nullporcelain Light Plating

Independent passive ER with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Nullporcelain": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Nullporcelain Medium Plating

Independent passive ER with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Nullporcelain": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Nullporcelain Heavy Plating

Independent passive ER with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.

Category: plating; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Nullporcelain": 1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 25 | 0 | — | —/—/— | — | — | — | — | 20 | 20 | 1 | 2 |
| 2 | 1.5 | 37 | 0.0 | — | —/—/— | — | — | — | — | 60 | 60 | 3 | 4 |
| 3 | 2 | 50 | 0 | — | —/—/— | — | — | — | — | 1000 | 1000 | 10 | 16 |
| 4 | 2.5 | 62 | 0.0 | — | —/—/— | — | — | — | — | 8000 | 8000 | 30 | 48 |
| 5 | 3 | 75 | 0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 90 | 144 |
| 6 | 3 | 87 | 0.0 | — | —/—/— | — | — | — | — | 50000 | 50000 | 135.0 | 288 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Wired Reflexes

Mixed-ladder passive DEX +3/6/10/14/18/22 and Initiative +Quality. QIII perception acceleration 1 MP/round; no extra actions.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Reinforced Skeleton

Passive STR and extra Weight qualification each equal Mixed bonus; incompatible with lightweight skeleton.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Lightweight Skeleton

Passive DEX and extra Handling qualification each equal Mixed bonus; incompatible with reinforced skeleton.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Cerebral Coprocessor

Passive INT; 1 action, 1 MP direct-interface hacking at 10/30/100/300/1000/3000 ft. Does not create a Prismind.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Synthetic Musculature

Passive STR; active 1 MP/round, +50% own passive STR bonus for lifting/damage, −2 Accuracy; no initiative or extra action.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Auxiliary Heart

Passive END. Once per serviced encounter, revive incapacitated living wearer after max(1,6−Quality) rounds to 5%×Quality max HP, prone. Dead creatures ineligible.

Category: cybernetic; construct: {"cybernetics": 1, "advanced-surgery": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Pain Editor

Limited extra reserve min(25% ordinary HP,25×Quality), extends existing Hero reserve; no mortal Shimmer Break. Refills after rest/medical service, not mode toggles.

Category: cybernetic; construct: {"cybernetics": 1, "advanced-surgery": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Medical Autoinjector

Capacity Quality real potions; one action to load each. A programmed medical trigger administers one as the wearer’s prepared action; normal potion effects/Toxicity.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Restorative Replacement Limb

Restores one ordinary limb. Interface incurs Hex, no free enhanced attribute or racial function.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Restorative Replacement Organ

Restores one ordinary organ. Interface incurs Hex even without numerical enhancement.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Sensory Augment

Hosts one actual sensor, no automatic universal perception; one interface Hex source.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Light Dermal Armor

Additive 25% equivalent machine plating AR/Weight, stacks with one primary armor; no Fragile.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Heavy Dermal Armor

Uses full primary machine plating and optional independent ER. Never Fragile, enchantable. Highest primary AR wins; all burdens remain. Deflecting bonus only when this is chosen active primary.

Category: cybernetic; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.5 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.5 | 3 |
| 2 | 0.75 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 1.5 | 6 |
| 3 | 1.0 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 5.0 | 24 |
| 4 | 1.25 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 15.0 | 72 |
| 5 | 1.5 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 45.0 | 216 |
| 6 | 1.5 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 67.5 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Armor Softening

One action toggles. Soft state retains 25% dermal assembly Weight; suppresses its physical AR and conditional Deflecting. ER, compatible enchantments and Hex stay active.

Category: submodule; construct: {"cybernetics": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 5.0 | 5.0 | 0.25 | 0.5 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 15.0 | 15.0 | 0.75 | 1.0 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 250.0 | 250.0 | 2.5 | 4.0 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 2000.0 | 2000.0 | 7.5 | 12.0 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 6250.0 | 6250.0 | 22.5 | 36.0 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 12500.0 | 12500.0 | 33.75 | 72.0 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Deflecting Plating

+Quality Agility only when associated primary armor is selected active. Equal primary AR permits choosing it.

Category: submodule; construct: {"fabrication": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 10 | 10 | 0.25 | 1 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.75 | 2 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 500 | 500 | 2.5 | 8 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 4000 | 4000 | 7.5 | 24 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 12500 | 12500 | 22.5 | 72 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 25000 | 25000 | 33.75 | 144 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Prismind Host Interface

One singular living mind with Cognum and Spiritum. Intellect 1 insect, 2 animal, 3 person, 4=100 and 5=200 noncombat INT. Only original template supports direct skill scanning.

Category: controller; construct: {"computation": 3, "prismind-interface": 1}, matching Fabrication and INT; operate: {}. Needs: orb. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.5, "Springsteel": 0.25, "Glassweave": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: False.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | — | —/—/— | — | — | — | — | 30 | 30 | 0.25 | 3 |
| 2 | 0.375 | 37 | 0.0 | — | —/—/— | — | — | — | — | 90 | 90 | 0.75 | 6 |
| 3 | 0.5 | 50 | 0 | — | —/—/— | — | — | — | — | 1500 | 1500 | 2.5 | 24 |
| 4 | 0.625 | 62 | 0.0 | — | —/—/— | — | — | — | — | 12000 | 12000 | 7.5 | 72 |
| 5 | 0.75 | 75 | 0 | — | —/—/— | — | — | — | — | 37500 | 37500 | 22.5 | 216 |
| 6 | 0.75 | 87 | 0.0 | — | —/—/— | — | — | — | — | 75000 | 75000 | 33.75 | 432 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Anima Projector

Ordinary magical implement in hosting Orb. Animind requires learned magic, own conventional attributes and external mana, cannot cantrip, pays ×4 automation MP. Singular living entity may leave its cage and use compatible Coilnet.

Category: implement; construct: {"computation": 5, "anima-research": 1}, matching Fabrication and INT; operate: {}. Needs: orb, prismind-host, supply. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Boughsteel": 0.4, "Springsteel": 0.25, "Glassweave": 0.25, "Focusing Gemstone": 0.1}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 2.25 | 75 | 0 | — | 250/250/250 | 10 | — | — | — | 62500 | 62500 | 67.5 | 360 |
| 6 | 2.25 | 87 | 0.0 | — | 292/292/292 | 12 | — | — | — | 125000 | 125000 | 101.25 | 720 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Inferno Grenade

Self-contained single-use red payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Smoke Grenade

Self-contained single-use red payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Thunder Grenade

Self-contained single-use red payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Frostburst Grenade

Self-contained single-use blue payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Veil Grenade

Self-contained single-use blue payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Counterwave Grenade

Self-contained single-use blue payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Lifeburst Grenade

Self-contained single-use green payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Entanglement Grenade

Self-contained single-use green payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Stonewall Grenade

Self-contained single-use green payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Containment Grenade

Self-contained single-use white payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Flash Grenade

Self-contained single-use white payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Beacon Grenade

Self-contained single-use white payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Ruin Grenade

Self-contained single-use black payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Darkness Grenade

Self-contained single-use black payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.

### Hex Grenade

Self-contained single-use black payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.

Category: grenade; construct: {"energetics": 1, "ordnance": 1}, matching Fabrication and INT; operate: {}. Needs: none. Manual/remote/autonomous: True/True/True. Materials (prepared stock proportions): {"Glassweave": 0.5, "Nullporcelain": 0.25, "Boughsteel": 0.25}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: True.

| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0.25 | 25 | 0 | 30 | 50/50/50 | 2 | 1 | — | — | 40 | 40 | 0.25 | 4 |
| 2 | 0.375 | 37 | 0 | 30 | 100/100/100 | 4 | 1 | — | — | 120 | 120 | 0.75 | 8 |
| 3 | 0.5 | 50 | 0 | 30 | 150/150/150 | 6 | 1 | — | — | 2000 | 2000 | 2.5 | 32 |
| 4 | 0.625 | 62 | 0 | 30 | 200/200/200 | 8 | 1 | — | — | 16000 | 16000 | 7.5 | 96 |
| 5 | 0.75 | 75 | 0 | 30 | 250/250/250 | 10 | 1 | — | — | 50000 | 50000 | 22.5 | 288 |
| 6 | 0.75 | 87 | 0 | 30 | 292/292/292 | 12 | 1 | — | — | 100000 | 100000 | 33.75 | 576 |

Provisional completion fields: weight outside handheld, HP, recipes, prices, time, unprinted calibration.
