# Combat Lab balance pass, rounds 1–3 — December 11, 2026

**Status update, December 12, 2026:** the author adopted candidate **C8** (rounds 4–5 below) as the current working numbers. See [Combat](../../22_Combat_Endurance_and_Shimmer_Guard.md#december-12-2026--author-approved-working-balance-candidate-c8-combat-lab-rounds-15). Earlier candidates (C5, C6b) in this report are research history.

**Originally filed as a numerical proposal for author review.** This report records win-rate studies run on the installed Combat Lab (research-1 engine, worker 4.0.0) and the number changes they support. Nothing here changes operative rules until the author approves it. The one exception is the Hulking clarification in the changelog entry of the same date, which the author confirmed on December 11, 2026.

## Method

- **Builds (12):** damage, accuracy, evasion, health, armor (heavy armor), generalist, AR-specialist (80% of training in armor), Skill-50, Barbarian (END build, light armor, Hulking), Hulking-STR, Honed-Deflect (Honed weapon with medium Deflection armor) and a caster (the junk-balanced profile from job `ba931a10-36bd-49b1-882e-650a00000011`: MP 30, 2 MP per cast).
- **Levels (7):** 1, 5, 10, 25, 50, 75 and 100.
- **Score:** universal win rate, meaning each build's average against the other 11, with no mirrors. Balance is measured as the root-mean-square distance from 50% across builds at each level, leaving out the AR-specialist (see Open questions), and averaged over the seven levels.
- **Baseline ruleset:** the Nov 26 Skill-approval research ruleset (job `ba931a10…0011`). It adds the approved rebase compensation: STR contribution 10 + marginal STR at 1/1.5/2, natural HP 115 + marginal END at 4/3.5/3, and INT magical contribution 10 + marginal INT. It also adds strict Hulking (+0.7×WR, doubled STR contribution, accuracy cap 8 at L25 and 16 at L100) and the Nov 24 Deflection/Honed properties (job `fa4b18c2…0142`).
- **Annealing:** round 1 moved every number by about 25% up and down from the baseline, one at a time. The helpful moves were combined into candidate C5. Round 2 validated C5 and moved each number by about 12.5% around it. Round 3 validated two small follow-ups (C6, C6b) and repeated the 12.5% moves at the levels round 2 skipped.
- **Format:** stationary one-on-one Hero duels with fixed strategies, a 50-round limit and no movement, objectives, groups, terrain or Orbcraft equipment.

Evidence: round 1 jobs `cbf24205-070b-4666-854d-a2f57c3803fb` (baseline, 1,000 trials per pairing), `2ef53649…`, `ec19b61c…`, `b0c78ad7…`, `9d8d3135…`, `9964d634…` and `6f4806d4…` (sweeps at L5/10/25/50/75/100, 400 trials). The L1 sweep `5f069848…` failed on a queue-lock error. Round 2: `ca6f8f0a-434d-4238-993b-1defb4291c5e` (validation, 924,000 encounters), `fef37827…`, `e73f2995…` and `85f1b4f9…` (L10/25/100 sweeps, 613,800 each). Round 3: `50c9711c-8bdb-4598-8a26-163ba1f05d28` (validation, 600 trials, 831,600), `783c8888…`, `ddd1b9da…`, `7cc6dfeb…` and `98648df1…` (L1/5/50/75 sweeps). The study plans and summaries are in the Combat Lab repository under `examples/balance/` on branch `claude/project-thread-58ilxf`.

## Results

Average distance from a 50% win rate, in percentage points (lower is better):

| Rule set | L1 | L5 | L10 | L25 | L50 | L75 | L100 | Mean |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Codex as first modelled (base 10 doubled) | 15.1 | 12.3 | 12.6 | 13.3 | 10.1 | 7.9 | 9.6 | **11.56** |
| Codex with confirmed Hulking reading | 9.9 | 10.5 | 12.0 | 12.3 | 9.8 | 7.9 | 9.6 | **10.31** |
| C5 (round 2, 400 trials) | 5.6 | 5.5 | 9.9 | 7.1 | 7.3 | 8.0 | 6.2 | **7.09** |
| C5 (round 3, 600 trials) | 6.0 | 5.5 | 9.9 | 7.0 | 7.4 | 8.1 | 6.4 | **7.20** |
| C6 (round 3) | 6.0 | 5.5 | 8.5 | 7.0 | 7.4 | 8.1 | 6.4 | **6.99** |
| **C6b — proposed** (round 3) | 6.0 | 6.2 | 8.4 | 6.4 | 7.4 | 7.5 | 6.0 | **6.85** |


The current numbers, as first modelled (round 2, 400 trials per pairing), as win rates in percent:

| Build | L1 | L5 | L10 | L25 | L50 | L75 | L100 |
|---|---:|---:|---:|---:|---:|---:|---:|
| AR-specialist | 33.3 | 12.7 | 1.1 | 0.1 | 0.0 | 0.0 | 0.2 |
| accuracy | 41.3 | 43.4 | 58.7 | 61.8 | 54.2 | 62.6 | 57.0 |
| armor | 51.7 | 50.7 | 52.4 | 36.8 | 36.4 | 55.5 | 39.0 |
| barbarian | 79.2 | 62.9 | 71.2 | 67.8 | 55.2 | 52.6 | 58.4 |
| caster | 42.1 | 43.6 | 28.9 | 31.3 | 46.8 | 59.0 | 57.9 |
| damage | 42.8 | 59.0 | 43.9 | 49.5 | 47.6 | 50.8 | 58.7 |
| evasion | 39.8 | 43.5 | 50.9 | 53.6 | 55.0 | 51.0 | 42.7 |
| generalist | 41.3 | 41.2 | 44.6 | 60.2 | 57.3 | 50.6 | 60.2 |
| health | 41.3 | 46.8 | 57.9 | 47.9 | 59.8 | 47.0 | 49.7 |
| honed-deflect | 66.6 | 60.0 | 57.1 | 60.0 | 50.0 | 44.3 | 46.0 |
| hulking-str | 79.2 | 82.9 | 70.5 | 77.0 | 67.9 | 61.2 | 67.3 |
| skill-50 | 41.3 | 53.4 | 62.7 | 53.9 | 69.8 | 65.5 | 63.0 |

Proposed C6b (round 3, 600 trials per pairing):

| Build | L1 | L5 | L10 | L25 | L50 | L75 | L100 |
|---|---:|---:|---:|---:|---:|---:|---:|
| AR-specialist | 43.1 | 29.4 | 6.3 | 1.0 | 3.1 | 3.6 | 8.5 |
| accuracy | 43.4 | 45.3 | 46.1 | 54.5 | 58.5 | 55.7 | 47.1 |
| armor | 55.7 | 61.5 | 69.2 | 52.3 | 58.5 | 54.4 | 48.4 |
| barbarian | 53.0 | 57.9 | 52.0 | 57.4 | 41.9 | 46.7 | 46.4 |
| caster | 53.8 | 43.2 | 44.5 | 57.1 | 57.7 | 55.3 | 56.4 |
| damage | 43.4 | 46.6 | 49.8 | 53.7 | 48.1 | 41.4 | 55.3 |
| evasion | 43.5 | 45.1 | 46.4 | 49.4 | 54.0 | 60.4 | 60.2 |
| generalist | 52.9 | 52.7 | 51.3 | 58.0 | 59.3 | 59.4 | 61.1 |
| health | 52.9 | 57.5 | 57.2 | 46.5 | 56.8 | 53.2 | 54.8 |
| honed-deflect | 61.8 | 51.8 | 54.1 | 49.2 | 48.0 | 54.5 | 55.6 |
| hulking-str | 53.0 | 57.9 | 59.2 | 63.1 | 51.1 | 50.2 | 51.8 |
| skill-50 | 43.4 | 51.0 | 63.9 | 57.8 | 63.0 | 65.3 | 54.3 |

The round 3 sweeps show that every remaining single-number move changes the mean by under 1.5 points at one level, and most help at one level while hurting at another. The pass is close to converged for this duel format.

## Proposed numbers (C6b)

| Area | Current | Proposed | Evidence |
|---|---|---|---|
| Hulking nominal weapon contribution | +25% nominal (+0.7×WR in the tested formula) | Remove | The largest single fix. Hulking-STR won 61–83% across levels before, and Barbarian 79% at L1. |
| Hulking accuracy caps | 8 at L25, 16 at L100; intermediate caps open | 1 at L1, 2 at L10, 5 at L25, 14 at L100, linear between, rounded down | The L10 cap cut Hulking-STR from 70.5% to 63.6% (round 3). Lower caps hurt badly at L50–100, so those anchors stay high. |
| Deflection Evasion (Medium) | +2 | +1 | Honed-Deflect won 57–67% at L1–25 before. Only Medium was tested, so Light and Heavy stay open. |
| INT magical contribution bands | 1 / 1.5 / 2 per point (bands at 50 and 100) | 1.25 / 1.25 / 1.5 | The caster won 29–31% at L10–25 before. |
| Attribute Evasion | floor((DEX + END)/20) | floor((DEX + END)/16) | Helped at every round 1 level swept. |
| Armor training per rank | Lab ordinary policy: 1 AR per rank at every level | 2 / 3 / 4 / 6 / 8 / 12 at L1 / 5 / 10 / 25 / 50 / 100, linear between | The heavy-armor build was weak at L25, L50 and L100 (36–39%). This curve is the lab's existing "strong AR" variant from job `ba931a10…0011`, which canon still lists as experimental. |
| Equipment armor rating | As catalogued | ×0.875 | Round 3: helped at L25, L75 and L100, was neutral at L10 and L50, and cost 0.7 at L5. |
| Accuracy training prices | Lab ladder (2 TP for ranks 1–4, quadratic bands after) | ×1.5, rounded up | Helped at L10–25 in round 1 and keeps Accuracy closer to Agility prices. |
| HP per training rank | Lab schedule, 10 at L1 rising to 30 at L25 | ×0.85 (8.5 rising to 25.5) | Offsets the armor and Hulking cuts so HP-heavy builds don't take over. |

## Test rules standing in for missing or unresolved canon

- **Training price ladders and the HP-per-rank schedule** are unresolved (Nov 25 direction). The lab defaults above are experimental values (Upgrade 3.1), not approved purchase rules. The proposals fill gaps rather than change approved numbers.
- **Unified Accuracy and Agility (Nov 27):** the studies use the Nov 26 research ruleset, with separate accuracy and evasion training and unequal price ladders. One-weapon duels behave the same, but the Nov 27 direction to test equal Accuracy and Agility prices first has not been run yet.
- **Hulking ×1.5 Weight** is not modelled, because duels have no encumbrance.
- **Hulking intermediate caps and the Honed DEX requirement below L25** are lab interpolations. The Honed requirement uses 0 at L1, 18 at L25 and 60 at L100.
- **Caster** is a single borrowed profile, not a codex caster template.
- **Stationary duels only:** no movement, ranges, terrain, objectives, group fights, non-Hero knockout or Orbcraft equipment.

## Open questions

- **The AR-specialist** (80% of training in armor) stays under 10% from L10 up under every setting tried, consistent with the Nov 26 note that armor-specialist spending remains open. Is that build meant to be viable?
- **Honed-Deflect at L1** is still 62%. Cutting Deflection or Honed fixes L1 but hurts L5–75.
- **Hulking caps at L50–75:** raising them by about 15% helped in round 3 (−0.6 to −0.8 points). This is a candidate for the next round.

## Rounds 4–5 update: armor investment and equal Accuracy/Agility prices

At the author's request, round 4 started from C6b and tested stronger armor investment, plus fully equal Accuracy and Agility price ladders per the Nov 27 direction. A 13th build was added: a "tank" with 50% of its training in armor (25% Accuracy, 25% damage). The scores below still leave out the tank and the 80% AR-specialist. Evidence: round 4 jobs `ee016579-19a5-4406-bea2-de8b9b4b9650` (armor), `6b9555b6-036a-4b42-8deb-15d1c64a207c` (prices), `dd0c52c7…` and `20b82012…` (sweeps); round 5 jobs `932b4c08-caa6-4fc4-817d-a63923adef6d` (validation), `02b87856…` and `a216764e…` (sweeps). 400 trials per pairing for validation.

**Findings.**

- **Armor investment is a cliff.** The specialist stays near zero until armor nearly cancels incoming damage, and then it dominates. Doubling armor training took the 80% build from under 10% to 63–73% at L50+. Moderate buffs work only when paired with less equipment armor, so the heavy-armor build doesn't run away.
- **Equal ladders cost balance on their own.** C6b scored 6.75. With both stats on the Agility (Upgrade 3.1) ladder it scored 7.40, and the other equal options scored 7.76–9.89. Evasion builds take over at L75–100 unless Accuracy per attribute point rises.

**Round 5 result (13-build roster):** C6b 7.59; candidate **C8 6.63**.

| Build | Rule set | L1 | L5 | L10 | L25 | L50 | L75 | L100 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Tank (50% armor) | C6b | 44.1 | 34.6 | 30.0 | 22.7 | 22.1 | 22.4 | 23.6 |
| Tank (50% armor) | C8 | 41.0 | 46.6 | 39.8 | 45.4 | 34.4 | 45.6 | 52.5 |
| AR-specialist (80%) | C6b | 44.1 | 32.0 | 7.7 | 0.8 | 2.3 | 3.1 | 7.6 |
| AR-specialist (80%) | C8 | 41.0 | 45.8 | 17.5 | 27.2 | 24.3 | 21.0 | 30.7 |

**C8 = C6b with these changes:**

| Area | C6b | C8 |
|---|---|---|
| Armor training per rank | 2 / 3 / 4 / 6 / 8 / 12 at L1 / 5 / 10 / 25 / 50 / 100 | 3 / 5 / 8 / 12 / 14 / 17 |
| Equipment armor rating | ×0.875 | ×0.5 |
| Accuracy and Agility training prices | Accuracy: lab ladder ×1.5; Agility: Upgrade 3.1 ladder | **Both on the Upgrade 3.1 ladder** (2/8/14/22/32/44/58/74 TP per two ranks), equal as the Nov 27 direction asks |
| Attribute Accuracy | floor((STR + DEX)/20) | (STR + DEX) × 0.05625, about /17.8; a round /18 is untested |

**Remaining issues for C8:** at L1, Honed-Deflect (66%), Hulking-STR (65%) and Barbarian (62%) run hot. Health falls to 34% at L100, and Accuracy reaches 65% at L75. Sweeps around the round 5 candidates suggest less base HP at L10 and a higher Evasion coefficient at L100. Equipment armor at ×0.5 halves catalogue AR, and that interacts with Deflection's 50% equipment AR rule. Both need an author decision before any catalogue change.
