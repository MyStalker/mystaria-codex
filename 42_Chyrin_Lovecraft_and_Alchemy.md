# Chyrin Lovecraft and Alchemy
December 1, 2026. Author-approved framework and working numerical candidates. The latest explicit author corrections control. This is the new Chyrin potion discipline formerly called Wetcraft in the Chyrin discussion; do not globally rename the separate established Nymbrin Wetcraft/transmutation tradition. Chyrin species details beyond the decisions recorded here require their own reconciliation.

## Approved core: Toxicity
Track active Toxicity (each ongoing potion effect has its own contribution) and residual Toxicity (instant effects). Effective Toxicity T=max(0, active+residual−Afterglow). Use ordinary effective status HP H (current ordinary HP, Hero floor 25% maximum ordinary HP unless explicitly revised). Toxicity is a named exception to the normal three-round buildup and no-spontaneous-escalation rules: it persists and dynamically reevaluates severity as HP changes. Below H: tolerated. At H: Toxicity I; newly gained Toxicity causes immediate ordinary HP damage at 50% coefficient. At 2H: Toxicity II retains I and deals max(0,T−2H) ordinary HP damage at end of each turn. Toxicity damage bypasses Shimmer Guard. Potions still work at any severity; no additional Pressure Points, no forced rejection cap. Full-dose vs excess-only triggering, resolution order, rounding, exact knockout interaction, and whether Afterglow suppresses immediate damage as well as threshold calculation remain to formalize (prototype used full triggering dose and post-restoration HP). No artificial hard cap.
Instant effects leave residue cleared only by qualifying rest/sleep, not ordinary Cleanse. Ordinary ongoing effects last while their active contribution persists, expire by sleep, and their active Toxicity ends with them. Special Mutagen recipes may persist through sleep. Cleansing active Toxicity can dispel its associated effects; newest-first Purgation, oldest-first Bloodwash. Purgation and Bloodwash and other Toxicity-removing potions generate zero Toxicity; cleansing active effects removes both benefit and associated cost. Ordinary instant residual Toxicity still requires qualifying rest/sleep; no new removal permission. Partial-removal granularity remains open. Ordinary magical healing baseline residual Toxicity is half actual HP restored; crafted healing potion Toxicity is half its unmodified base healing, not its balance/fermentation-modified healing. Poor and perfect products of the same base recipe/Quality generate the same Toxicity, except for the specifically approved Fusion surcharge; balance and aging never increase Toxicity. Overhealing handling for crafted potions remains open; full-dose charge was suggested. Symbiosis may improve healing efficiency. Existing mana potion base restoration 5/10/20/40/80 MP remains; Mana Toxicity is four times unmodified base MP restoration (approved December 1). This supersedes old wound-based Toxicity thresholds and +20 percentage-point wound healing schedule for HP-era ordinary healing; legacy special scar treatment conversion remains open. Draw/drink action costs remain one each.

## Approved Lovefeeding and Afterglow
Lovefeeding is learned through Lovecraft by any eligible race, while Chyrin require love to survive. Feeding may be performed offensively on a grappled opponent with an additional Technique check; willing allies may be donors. Lovefeeding drains the donor's actual available mana without HP damage or forced incapacitation; this supersedes the former ten-minute donor incapacitation and 1 HP outcome. Full drain of a legitimate donor is the author-directed model. Afterglow scales with actual mana taken, with a full same-level ordinary donor intended to provide about one recipient-reference HP of extra Toxicity capacity and an especially mana-rich donor about two. Grant 5 Afterglow per actual MP drained. All eligible threat categories yield their full actual available mana, including Horde and Minion; prior threat multipliers superseded. Lovefeeding is limited to once per target; reset interval or scope not specified, do not invent one. No automatic new grapple or action waiver; exact check/action details open. Each Afterglow point offsets one Toxicity. Afterglow lasts ten minutes; new application replaces old, never stacks (even if smaller). No ramping accumulation across fights. Chyrin may expel love as honey before expiration; consumed honey provides nourishment only, not Afterglow. Direct kiss can transfer actual Afterglow without duplication, original expiry retained; transferred status also obeys replacement. Exact splitting, costs and once-per-target reset interval/scope open. Warlock Mana Harvest skill of the same name is a separate referent.

## Toxicity calibration (AUTHOR APPROVED working ladder, December 1)
| Category | QI | QII | QIII | QIV | QV |
|---|---:|---:|---:|---:|---:|
| Light |40|60|80|100|120|
| Standard |80|120|160|200|240|
| Heavy |120|180|240|300|360|
| Extreme |160|240|320|400|480|

Healing retains half its unmodified base HP restoration: 10/25/50/75/100. Purgation and Bloodwash zero. Food half equivalent potion. Fusion adds 10% of base per fused extract. Ordinary adventurers should tolerate a handful of level-appropriate potions, Lovecrafters substantially more after feeding; benchmark not a hard capacity cap. Afterglow 5 per actual MP drained, ordinary full same-level donor intended to grant roughly one recipient reference HP of headroom and unusually mana-rich donor roughly twice that. No new HP formula. Expiry sequencing, immediate damage interactions and health-training sensitivity require testing.

Family Toxicity assignments and special Mana, Painkiller and Disguise values are now author-approved; see the recipe table below. Effect strengths remain unchanged; no simulation.

## Approved discipline architecture
Four SP trees: Biochemistry (bodily potions), Exochemistry (bombs, thrown/environmental potions), Toxochemistry (offensive poisons), each ranks I–V unlock corresponding product Quality and increasingly exotic recipe access. Delivery ranks I Gastronomy, II Aerosol, III Encapsulation, IV Symbiosis, V Mutagen. Existing ordinary universal rank gates and costs are not altered; exact Lovecraft SP/mastery thresholds unresolved. Do not add a paid Refinement or Brewing tree. Refinements other than Fermentation unlock automatically as overall alchemy mastery increases. Fermentation is a baseline brewing mechanic available from the start, subject to an appropriate cask.
Gastronomy cooks managmins into dishes, works with almost any effect including healing and Phoenix, one active meal bonus at a time, may stack with potion bonus, must be eaten within one hour of preparation, eating takes ten minutes, one-hour cooldown. Ordinary Toxicity still applies unless specified. Aerosol trades per-target potency for area coverage. Encapsulation includes rockets, mines, syringes and other mechanical delivery, conditional activation candidate; use actual delivery hardware/action rules. Symbiosis delivers compatible effects gradually (e.g. Healing/Mana), improved Toxicity efficiency; no separate Regeneration/Clarity potion. Mutagen enables persistent potions surviving sleep, not most instant effects. Exact delivery coefficients and compatibility open.

## Ingredient extracts and catalogue (AUTHOR APPROVED)
All potions use prepared extracts. Extraction removes almost all nutritional value; raw groceries are not interchangeable with prepared potion portions, even when measured in the same managmin units. Brewing activates the managmins into pure mana of the same kind as soul-stored casting mana, arranged in the potion's spell pattern. A Warlock can extract the active magic from a potion, leaving inert vegetable juice. Cooking instead preserves managmins; digestion activates the food's magic in its prepared spell pattern. Raw nutritional managmins are not already active casting mana. Exact usable MP yield, extraction method, conversion losses and energy accounting remain unresolved; do not equate one managmin to one personal MP or create a new Warlock skill. Small prepared quantities of Emberbeans can be ingredients; intended Quality I ingredient, exact extract vector, portion and recovery unresolved. Do not require an invented second kind of mana.
[43_Lovecraft_Ingredients.csv](43_Lovecraft_Ingredients.csv) contains 206 uniquely named Mystaria ingredients adapted one-to-one from the numerical [Potionomics community ingredient dataset](https://github.com/lachlansleight/potionomics-helper/blob/main/lib/potionomicsIngredients.json), source blob 6ea38d4016c311af5211ff522dbb1b04041fefe1. ID is the one-based source row. A/B/C/D/E map to red/green/white/blue/black. Total and reduced ratio derived from the five-vector. Habitat and rarity are working ecological assignments, not fixed geography, availability or harvest odds. Rarity 1 common through 4 exceptionally rare. Habitat F temperate forest, W dry badlands, M marsh/fungal wetland, P plains, O coast/ocean, S umbral steppe, V volcanic springs, H alpine crags, C mana-rich ancient forest, I polar wilderness, D geothermal oasis, X Starspawn-altered terrain, L powerful ley-line sites. Magical deposits are not automatically Vital Essence. Portion weights, preparation yields, acquisition, prices and recipe-specific special ingredients remain unresolved. Source vectors checked for five components and total consistency; 098 Sootveil Mold correctly 16/0/0/0/48. No claim of exhaustive independent game-data verification.

## Refinement Arts (AUTHOR APPROVED arithmetic and limits)
Purification: select a color and requested removal as a percentage of original total mana; cap actual target loss to available color. Remove half actual target loss as pooled collateral from remaining colors, proportionally. Insufficient remaining colors/rounding unresolved.
Concentration: once per ingredient lineage, reduce one highest color by 25%, increase all other existing colors by 50%; require net usable mana increase, no new colors, +1 hour. Actual source of added usable mana (feedstock or latent mana) unresolved; no free energy or infinite chain. Ties unresolved.
Dilution: reduce all colors proportionally, no duplication of doses or free splitting.
Subtraction: consume donor ingredient; subtract each corresponding color from recipient, floor at zero; once per ingredient lineage.
Fusion: sum two vectors into one extract occupying one ingredient slot; no mana gain or capacity increase. Cannot fuse an ingredient with itself (identical ingredient identity); neither constituent may have previously fused. Each fused extract used increases final potion Toxicity by 10% of unmodified base Toxicity, additively: T=T_base*(1+0.10*f), where f counts fused extracts used in the dose. Interaction with other Delivery-specific Toxicity modifiers and rounding remains unresolved. This is an explicit exception to base Toxicity independence from brewing excellence. Track all constituent lineage for one-use limits; renaming or other processes do not reset history. Retain fractional quantities through processing to avoid rounding exploits; exact arithmetic precision/rounding unresolved.
Fermentation: baseline mechanic, not mastery gated; see below. Other Arts unlock automatically through overall mastery, no separate SP. Additional hour for other processes and lab equipment bypass remain desired direction, exact times/equipment and unlock order open.

## Cauldrons and brewing (AUTHOR APPROVED)
One standard dose per recipe; bulk production consumes proportionally more ingredients and mana. Require appropriate discipline rank, cauldron Quality, minimum total mana, sufficient balance, all essential colors present and mandatory special ingredients if any. Surplus mana is balancing headroom, not extra potency. No balance or aging tier promotion. Lower-tier cauldron capacity must be strictly below next tier minimum; no bypass via Fusion or refinement. Approved slot progression I–V: 4/6/8/10/12.
Approved minimum–maximum managmins: I 20–50; II 60–130; III 150–260; IV 290–660; V 720–975. Earlier overlapping ladder is superseded. Ordinary QV potions need not require specific rare ingredients; exotic rank V elixirs do.
Determine recipe identity by unique ideal ratios or distinguishing ingredients; the approved Biochemistry recipe catalogue below controls. Other discipline recipes remain unresolved. Do not replace approved effects.

## Balance and fermentation (AUTHOR APPROVED)
For mixture shares p_i and ideal recipe shares r_i, total variation D=0.5*sum(abs(p_i-r_i)). Exact D=0 grants +50%; 0<D<=5% +25%; 5<D<=10% no modifier; 10<D<=20% -25%; 20<D<=30% -50%; above 30% ruined/unusable. Require every essential recipe color present. Deterministic, no random star bonuses. Fermentation available from the beginning with cask Quality at least potion Quality. Bonus F=0.5*min(days,16)/16; additive with balance B, scalable effect=base*(1+B+F), perfect fully aged 2x. No repeat aging stacking or Quality promotion. Categorical effects need not scale; no bypass of hard caps/rank unlocks. Toxicity unchanged by balance/aging, except separate Fusion surcharge and existing Delivery rules.

## Gastronomy (AUTHOR APPROVED course framework)
Food uses nutritional ingredients rather than potion extracts. Cooking preserves managmins; digestion activates the prepared magical spell pattern in the consumer. Food ingredients cannot undergo potion brewing or Refinement Arts. Each course reproduces an eligible potion effect and must be close enough to its intended recipe ratio; no bonus or penalty for balance once it qualifies. Exact acceptance threshold, required quantity and kitchen capacity are unresolved. Preserve existing recipe eligibility, rank/Quality access and special ingredient restrictions; exact application to dishes remains to formalize.
A meal has one to three ordered courses. Each course gives one potion effect, at baseline 100%, 50%, 25% respectively. Dish primary affinity is its largest mana share; if tied or within one percentage point of the largest share, either eligible color can count. Affinity choice timing is open.
For meal affinity only, adjacent colors on the established cycle red–blue–green–black–white–red are complementary in either direction, and distinct nonadjacent colors antagonistic; do not import the directional industrial discharge burden rules into Gastronomy. Compare each second/third course to the first course's selected affinity. Each complementary course adds 50 percentage points to ALL course potency multipliers, each antagonistic course subtracts 25 percentage points from ALL. Let C and A count those subsequent courses: shared modifier S=0.50*C−0.25*A; course multipliers = [1,0.5,0.25]+S for served courses. Example red then blue yields 150%/100%; red then blue then green yields 125%/75%/50%. Two complementary subsequent courses yield 200%/150%/125%. Same-color interaction, negative potency and zero-effect handling, duplicate effect stacking, categorical effects/hard caps, course-specific Quality and mana quantities, and exact Toxicity per course/meal calculation details remain unresolved apart from the approved half-Toxicity rule. Food generates half the Toxicity of equivalent potions (author-approved). Exact per-course calculation order, rounding, and interactions with special Delivery modifiers remain unresolved; potency synergy is not itself a new Toxicity modifier.
Preserve one active meal. Meal effects explicitly stack with potion effects, including matching scalable bonuses, as an intentionally powerful reward for excellent preparation. Existing hard caps and categorical rules still apply; repeated identical effects within one meal or among potions remain unresolved. Preserve consumption within one hour of preparation, ten minutes eating, one-hour cooldown and ordinary Toxicity unless specified; timing granularity across multiple courses and digestion onset remain open. Quality I food should support ordinary survival; high-Quality food may suit only superhuman physiology. Nutritional targets, portion sizes, overnutrition and deficiency rates remain unresolved. Do not equate food potency with additional nutritional managmins.

## Level-scaled nutrition (AUTHOR APPROVED)
Ordinary daily dietary managmin requirements depend on creature weight and mana affinity. Multiply the normal baseline requirement by character level milestones: levels 1–10 1×; level 20 2×; level 50 5×; level 100 10×. Preserve ordinary dietary color needs, species-specific nutritional exceptions and existing agricultural working models. The multiplier applies to nutritional requirements, not potion mana thresholds, effect potency, personal MP or spell costs. Intermediate scaling proposal max(1, level/10) is not approved. Universal absolute daily managmin-per-weight coefficient has not been recovered from canon; do not invent one. Earlier affinity ideal 50% native plus 12.5% each other color and Moontouched 20% each remain working profiles, with actual tolerance/deficiency thresholds unresolved.

## Biochemistry catalogue
Author broadly accepted first numerical pass as about right factoring balance/fermentation; the following are WORKING BASELINES for calibration, not validated simulation outputs. Explicit corrections override them. All effects flat where practicable; if effect scales with user stat, matching Toxicity should scale. Ordinary QV recipes require sufficient managmins, not necessarily rare named reagents; five exotic rank V families require specific rarest ingredients in Mystaria as well. No prices approved. Biochemistry mana recipes and family Toxicity are approved below; numerical effect baselines retain their existing status.
| Rank I family | QI | QII | QIII | QIV | QV |
|---|---:|---:|---:|---:|---:|
| Healing HP |20|50|100|150|200|
| Mana MP (existing approved base)|5|10|20|40|80|
| Might STR, Finesse DEX, Wisdom INT, Fortitude END, Precision SKL, Swiftness SPD (each)|3|6|10|14|18|
| Purgation (newest active first), Antidote (poison buildup), each|20|50|100|150|200|
Attribute ladder mirrors Mixed enchantments; perfect fully aged matches Blank. No identical ordinary potion effect stacking proposed; meals exception. Attribute changes do not grant advancement points.
| Rank II family | QII | QIII | QIV | QV |
|---|---:|---:|---:|---:|
| Stoneskin AR / Spellskin MR (each)|10|20|30|40|
| Vigor maximum HP|25|50|75|100|
| Deepwell maximum MP|5|10|15|20|
| Surefoot defensive displacement/trip Technique|2|3|4|5|
| Catseye Perception|4|6|8|10|
| Catseye smoke/fog penalty reduction|2|4|6|8|
| Gills swim speed relative to land|50%|75%|100%|150%|
| Elemental Resistance one selected status buildup reduction|10%|20%|30%|40%|
| Lightstep jump distance multiplier|2|3|4|5|
| Lightstep falling damage remaining|50%|25%|0|0|
| Bloodwash (oldest active first)|50|100|150|200|
Vigor/Deepwell do not automatically refill new capacity (proposal). Catseye improves darkness vision, QIV prevents flanking, QV omnidirectional awareness (not wall vision). Gills grants fins/gills. Lightstep makes lighter, doubles jumps at II, eliminates fall damage IV, improves jumping each tier; exact intermediate values above. Surefoot is half Catseye Perception, not generic Technique.
| Rank III family | QIII | QIV | QV |
|---|---|---|---|
| Spiderwalk (includes Adhesion)|25% movement, 3 limbs|50%, 2 limbs|100%, 1 digit|
| Invisibility (candidate)|stationary|walking|unrestricted movement|
| Ghoststep (candidate)|−5 to sound-based detection|−10|silent footsteps|
| Dragonbreath fire/frost Power and matching buildup|60|100|150|
| Dragonbreath Attack bonus (candidate)|+2|+4|+6|
| Painkiller Shimmer HP|200|300|400|
Spiderwalk resists forcible dislodgement. Dragonbreath repeatable while active, no personal MP, 20-foot cone, costs ONE action AND consumes turn's offensive attack allowance; fire adds Burning, frost Freeze. Normal attack legality. Balance/fermentation increase Power and associated buildup, not proposed Attack bonus. Painkiller restores Shimmer at twice equivalent ordinary healing and negates pain; no automatic broken-Guard repair. Painkiller Toxicity is half unmodified base Shimmer restoration; invisibility combat rules remain open.
| Rank IV family | QIV candidate | QV candidate |
|---|---|---|
| Greater Regeneration|organs/lost digits|lost limbs|
| Phasing|3 rounds, wisp, move only|same, improved movement/obstacle capability candidate|
| Levitation|flight at 50% movement|100%|
| Reflection|50% chance, 100 Power limit|75% chance, 150 Power limit|
| Spell Eater|+30 MR, 25% MP spent, 30 MP cap|+40 MR, 40% MP spent, 60 MP cap|
| Amorphous Form|quarter-width opening|extremely narrow openings|
| Suspension|150 suppressed buildup|200|
Reflection fully reflects eligible spells randomly, max 75% chance, particularly high Toxicity (double ordinary comparable budget candidate); improve Power limit not chance cap. Spell Eater converts portion of **actual MP spent by hostile caster**, NOT spell Power, to drinker's MP, capped. MR remains after capacity exhausted (candidate). Suspension can suppress potion effects and linked active Toxicity, poison, fear and magical conditions; timers continue (candidate). Phasing is 3 rounds, move only as little wisp, no attacks, spells, interactions; magical vulnerability and materialization unresolved.
Rank V exotic elixirs: Phoenix (one qualifying incapacitation prevention via healing, candidate 200 HP; no resurrection), Chimera (selected biological ability, not just appearance), Elemental Incarnation (use universal elemental transformation mechanics, conversion pending), Philosopher's (instantaneous lasting affinity/color swap including existing bodily mana, no quantity increase; residual Toxicity; compatibility/racial exceptions unresolved), Fountain of Youth (returns to prime of youth; retains memories/XP/identity candidate; resumes aging). Rare ingredients mandatory, no need for numerical scaling on binary effects such as Chimera or Fountain. Perfect-only recipe requirement for binary effects suggested, not approved.
Disguise rank 0: small permanent cosmetic changes, multiple doses to transform gradually; I–II fewer doses (candidate), III single complete transformation and nonliving object shapes, IV monster forms, V action to freely change shape during ongoing effect. Q0–IV instantaneous lasting changes vs V active capability and Toxicity is working interpretation. Chyrin metamorphosis is separate natural biology, Disguise a defining racial practice; exact functional anatomy and ability transfer open, do not automatically copy stats or learned powers.
Removed Venomfang, Truesight, Elastic Form, Adhesion (merged), Regeneration, Clarity (Symbiosis), Liquid Mirror (Disguise V), Second Heart. Compression and Giant's Blood relocated to Exochemistry environmental bombs affecting creatures. Exochemistry and Toxochemistry catalogues not yet developed.

## Approved Biochemistry recipe ratios and family Toxicity (December 1, 2026)

The author approves all 51 patterns below, including the conditional Elemental Incarnation variants, five mandatory legendary reagents, and family Toxicity assignments. Ratios are relative parts in CSV order Red/Green/White/Blue/Black; each family retains its ratio at every eligible Quality. Higher Quality changes quantity, not ratio. Players choose their intended recipe; overlapping tolerances are permissible. A zero is not essential, but incidental presence contributes to total-variation deviation. Preserve the approved cauldron ladder, essential-color requirement, balance bands, fermentation, Refinement Arts and Fusion surcharge. Affinities listed are ideal-ratio Gastronomy affinities; actual dish affinity follows the approved dominant-share/tie rule and food eligibility remains subject to existing restrictions.

Toxicity codes L/S/H/E denote Light/Standard/Heavy/Extreme in the approved I–V ladder above; apply only eligible Qualities. Healing and cleansing exceptions remain unchanged. Mana Toxicity is four times unmodified base MP restored (20/40/80/160/320). Painkiller Toxicity is half unmodified base Shimmer HP restoration (100/150/200 at III–V). Disguise base Toxicity at Q0–V is 20/40/60/80/100/240. Disguise's exact active/residual classification and Q0 brewing specifications remain unresolved. No new potency, delivery or food mechanics approved.

| Rank | Family | Qualities | Red | Green | White | Blue | Black | Ideal affinity | Base Toxicity | Mandatory ingredient (CSV ID/name) | Thematic rationale |
|---:|---|---|---:|---:|---:|---:|---:|---|---|---|---|
| 0 | Disguise | 0–V | 0 | 2 | 0 | 3 | 0 | Blue | 20/40/60/80/100/240 | None | Living material and adaptive form |
| 1 | Healing | I–V | 1 | 1 | 0 | 0 | 0 | Red/Green | 10/25/50/75/100 | None | Tissue repair and restored activity |
| 1 | Mana | I–V | 0 | 1 | 1 | 0 | 0 | Green/White | 20/40/80/160/320 | None | Replenishment and stable organization |
| 1 | Might | I–V | 2 | 1 | 0 | 0 | 0 | Red | S | None | Muscular energy and tissue reinforcement |
| 1 | Finesse | I–V | 1 | 0 | 0 | 2 | 0 | Blue | S | None | Coordination and energy |
| 1 | Wisdom | I–V | 0 | 0 | 2 | 1 | 0 | White | S | None | Ordered thought and perception |
| 1 | Fortitude | I–V | 0 | 2 | 1 | 0 | 0 | Green | S | None | Bodily vitality and integrity |
| 1 | Precision | I–V | 1 | 0 | 3 | 0 | 0 | White | S | None | Accuracy and responsiveness |
| 1 | Swiftness | I–V | 3 | 0 | 0 | 1 | 0 | Red | S | None | Acceleration and adaptation |
| 1 | Purgation | I–V | 0 | 0 | 0 | 0 | 1 | Black | 0 | None | Entropy dismantles active effects |
| 1 | Antidote | I–V | 2 | 0 | 1 | 1 | 0 | Red | L | None | Metabolism, purification and adaptation |
| 2 | Stoneskin | II–V | 0 | 3 | 2 | 0 | 0 | Green | S | None | Material growth and stabilization |
| 2 | Spellskin | II–V | 0 | 0 | 3 | 1 | 0 | White | S | None | Protection and adaptation |
| 2 | Vigor | II–V | 1 | 3 | 0 | 0 | 0 | Green | S | None | Vitality and energy |
| 2 | Deepwell | II–V | 0 | 1 | 2 | 1 | 0 | White | S | None | Reservoir stability, growth and adaptation |
| 2 | Surefoot | II–V | 1 | 0 | 2 | 2 | 0 | White/Blue | L | None | Equilibrium, posture and corrective movement |
| 2 | Catseye | II–V | 3 | 4 | 3 | 0 | 0 | Green | L | None | Sensory growth, response and clarity |
| 2 | Gills | II–V | 0 | 1 | 0 | 3 | 0 | Blue | L | None | Aquatic adaptation and tissue support |
| 2 | Lightstep | II–V | 2 | 0 | 0 | 3 | 0 | Blue | L | None | Physical adaptation and movement |
| 2 | Bloodwash | II–V | 0 | 1 | 1 | 0 | 3 | Black | 0 | None | Dismantling lingering effects with bodily support |
| 2 | Elemental Resistance: Fire | II–V | 1 | 0 | 2 | 3 | 0 | Blue | S | None | Heat adaptation, protection and thermal regulation |
| 2 | Elemental Resistance: Freeze | II–V | 3 | 0 | 1 | 0 | 1 | Red | S | None | Energy replacement, structure and entropy regulation |
| 2 | Elemental Resistance: Lightning | II–V | 1 | 0 | 3 | 1 | 0 | White | S | None | Stability and energy regulation |
| 2 | Elemental Resistance: Water | II–V | 0 | 1 | 3 | 2 | 0 | White | S | None | Defensive stability against Erosion |
| 2 | Elemental Resistance: Air | II–V | 2 | 0 | 3 | 1 | 0 | White | S | None | Stability against energetic disruption |
| 2 | Elemental Resistance: Hex | II–V | 0 | 2 | 3 | 0 | 1 | White | S | None | Protection against deterioration |
| 2 | Elemental Resistance: Acid | II–V | 0 | 3 | 2 | 0 | 1 | Green | S | None | Repair, stability and neutralization |
| 3 | Spiderwalk | III–V | 1 | 2 | 0 | 4 | 0 | Blue | L | None | Adaptive anatomy, adhesive tissue and activity |
| 3 | Invisibility | III–V | 0 | 0 | 1 | 2 | 3 | Black | H | None | Light suppression, perception and coherence |
| 3 | Ghoststep | III–V | 1 | 0 | 0 | 2 | 3 | Black | L | None | Sound suppression and movement control |
| 3 | Dragonbreath: Fire | III–V | 4 | 2 | 0 | 1 | 0 | Red | H | None | Energy, sustaining tissue and specialized anatomy |
| 3 | Dragonbreath: Frost | III–V | 0 | 1 | 0 | 2 | 4 | Black | H | None | Heat removal and specialized anatomy |
| 3 | Painkiller | III–V | 0 | 2 | 4 | 0 | 1 | White | 100/150/200 (III–V) | None | Shimmer restoration, recovery and pain suppression |
| 4 | Greater Regeneration | IV–V | 1 | 5 | 2 | 1 | 0 | Green | H | None | Reconstruction, organization, shape and function |
| 4 | Phasing | IV–V | 0 | 1 | 1 | 3 | 4 | Black | H | None | Loosened material cohesion and preserved identity |
| 4 | Levitation | IV–V | 3 | 0 | 2 | 4 | 0 | Blue | H | None | Physical adaptation, movement and stability |
| 4 | Reflection | IV–V | 0 | 0 | 4 | 3 | 1 | White | E | None | Coherent defense, redirection and interference removal |
| 4 | Spell Eater | IV–V | 0 | 2 | 2 | 1 | 4 | Black | H | None | Dismantling hostile magic and recovering energy |
| 4 | Amorphous Form | IV–V | 1 | 3 | 1 | 5 | 0 | Blue | S | None | Extreme reshaping and bodily integrity |
| 4 | Suspension | IV–V | 0 | 1 | 4 | 1 | 4 | White/Black | S | None | Stasis and suppression |
| 5 | Phoenix | V | 5 | 4 | 2 | 1 | 0 | Red | E | 185 Emberwake Fungus | Reignition, repair and coherence |
| 5 | Chimera | V | 1 | 4 | 2 | 5 | 1 | Blue | H | 195 Wandering Heart Truffle | Complex biological adaptation and growth |
| 5 | Philosopher's | V | 1 | 1 | 1 | 1 | 1 | Any | E | 200 Worldroot Lacquer | Five-color equilibrium and affinity reorganization |
| 5 | Fountain of Youth | V | 1 | 5 | 3 | 2 | 2 | Green | E | 175 Deathless Marrow | Youthful biology, identity, reshaping and removal of deterioration |
| 5 | Elemental Incarnation: Fire | V | 6 | 2 | 2 | 2 | 1 | Red | E | 199 Starfall Amber | Energy-led elemental transformation |
| 5 | Elemental Incarnation: Frost | V | 1 | 2 | 2 | 3 | 6 | Black | E | 199 Starfall Amber | Heat-draining entropy and transformation |
| 5 | Elemental Incarnation: Lightning | V | 5 | 1 | 4 | 2 | 1 | Red | E | 199 Starfall Amber | Energy and ordered transformation |
| 5 | Elemental Incarnation: Water | V | 1 | 2 | 3 | 6 | 2 | Blue | E | 199 Starfall Amber | Adaptive elemental transformation |
| 5 | Elemental Incarnation: Air | V | 3 | 1 | 4 | 5 | 1 | Blue | E | 199 Starfall Amber | Adaptive movement and stability |
| 5 | Elemental Incarnation: Hex | V | 1 | 2 | 3 | 2 | 5 | Black | E | 199 Starfall Amber | Deterioration and transformation |
| 5 | Elemental Incarnation: Acid | V | 1 | 4 | 2 | 2 | 5 | Black | E | 199 Starfall Amber | Deterioration and sustaining biology |

All five exotic families require their specified Rarity 4 reagent (Elemental Incarnation uses Starfall Amber for every eligible variant). Ordinary Quality V potions do not require a named legendary ingredient. The seven Incarnation ratios are approved conditionally: universal elemental transformation rules determine actual available forms; these ratios grant no new transformations or effects. Philosopher's uses the same ratio for any destination affinity; selection method remains unresolved. Perfect-only requirements for categorical elixirs are not approved. Ingredient feasibility evidence is preliminary and not canon; no combat simulation or exhaustive high-tier proof is claimed.

## Next tasks
Develop Gastronomy recipe tolerance, meal Toxicity and nutritional targets using established agricultural profiles; settle same-color and negative potency handling, duplicate effects, categorical effects and timing. Test the approved Biochemistry ratios for regional feasibility, prices and refinement economy; develop Exochemistry and Toxochemistry. Resolve active mana extraction yield and conversion accounting. Preserve existing potion effects and approved family Toxicity values. No simulation performed.
