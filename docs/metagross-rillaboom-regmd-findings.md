# Metagross / Rillaboom / Heatran (Reg M-D, Bo3)

**Date:** 3 Dec 2026 · **Format:** Reg M-D, Doubles, Bo3 with open team sheets · **Style:** balance, Tailwind, Mega Metagross + Rillaboom
**Team:** `web/src/teams/metagross-rillaboom-regmd.txt` (the dashboard's default team) · **Play tab:** `web/src/plays/metagross-rillaboom-regmd.json`
**Run:** `tools/doubles-sim/md.mjs`, report in `tools/doubles-sim/results/MD.md` (about 90,000 games)

## Result

The search did not find a team that beat the Reg M-D draft from 25 Nov 2026 (`docs/metagross-rillaboom-regmd-team.md`).
In the Bo3 validation against opponents the search never used, that draft had the best robust score and no group below 50%,
so it stays the recommended team. The best teams from the search were within about 3 points of it, which is inside the noise.

```
Metagross @ Metagrossite      Jolly    Psychic Fangs, Iron Head, Stomping Tantrum, Protect
Rillaboom @ Miracle Seed      Adamant  Fake Out, Grassy Glide, Wood Hammer, U-turn
Heatran @ Shuca Berry         Modest   Heat Wave, Earth Power, Flash Cannon, Protect
Hydreigon @ Life Orb          Modest   Dark Pulse, Draco Meteor, Tailwind, Protect
Sneasler @ Grassy Seed        Adamant  Close Combat, Dire Claw, Rock Slide, Protect
Milotic @ Sitrus Berry        Modest   Scald, Ice Beam, Haze, Recover
```

Heatran repeats Steel with Metagross. That is the one type repeat the search allowed, because a Heatran version for M-D was asked for.

## How the teams were tested

- **No M-D usage exists yet**, so the opponents are guesses. `md-guess.mjs` takes the Nov 2026 M-C usage (1760) and adds hand-written
  entries for the M-D Pokémon (Heatran 22% of teams with its Mega, Dondozo + Tatsugiri 7%, Mega Latios / Latias 9%, Regieleki 5%, …) and
  the returning items (Choice Band / Specs, Assault Vest, Weakness Policy).
- **Opponent groups:** usage-matched teams plus 17 archetypes: the 13 M-C ones and Commander, Heatran Trick Room, Mega Latios / Latias and
  Regieleki + Choice. Search sets and validation sets are separate.
- **Robust score:** half the mean over groups, half the mean of the four worst groups, because a local tournament field is hard to predict.
- **Bo3:** search stages score each opponent by the series win rate p²(3−2p). Validation plays real Bo3 series: after each game the loser
  picks the best selection against the winner's last one, and the winner keeps its selection 60% of the time.
- **Search:** 51,905 teams had Metagross + Rillaboom, Tailwind, a support Pokémon and no repeated type (Heatran excepted); 360 played,
  then 80, 170 swaps and set changes, 12 finalists at 728 games each, and 34 set changes on the top two.

## Validation (Bo3 series, 286 unseen opponent teams, 3 series each)

| # | Team (Metagross, Rillaboom +) | Robust | Usage teams | Archetypes | Worst groups |
|---|---|---|---|---|---|
| 1 | **Heatran, Hydreigon, Sneasler, Milotic (saved M-D draft)** | **60.6** | 68.9 ± 2.6 | 66.9 ± 2.6 | Snow 50, Rain 54, Tailwind offense 54 |
| 2 | Hydreigon (Sash), Annihilape (Scarf), Azumarill, Heatran | 58.5 | 68.0 ± 2.4 | 70.3 ± 2.8 | Screens, Rain, Snow 46 |
| 3 | Whimsicott, Hydreigon, Volcarona, Milotic (saved M-C default) | 58.3 | 65.3 ± 2.5 | 66.7 ± 2.6 | Snow 42, Mega Flying Tailwind 46 |
| 4 | Salamence, Krookodile (Scarf), Sylveon, Heatran | 58.1 | 69.6 ± 2.6 | 65.9 ± 2.6 | Snow 42, Mega Flying Tailwind 50 |
| 5 | Primarina, Garchomp, Volcarona, Tyranitar (saved M-C team) | 57.6 | 69.6 ± 2.3 | 67.2 ± 2.6 | Mega Flying Tailwind 38 |
| 6 | Salamence, Krookodile (Scarf), Milotic, Heatran (search winner) | 57.1 | 71.3 ± 2.4 | 65.0 ± 2.6 | Redirection 46 |
| 10 | Salamence, Hydreigon, Primarina, Heatran (saved M-D Salamence team) | 52.3 | 66.7 ± 2.3 | 62.7 ± 2.7 | Snow, Mega Flying Tailwind 38 |
| 11 | Garchomp, Rotom-Wash, Volcarona, Tyranitar (best with no repeated type) | 48.6 | 62.6 ± 2.6 | 58.3 ± 2.8 | Rain 29, Heatran Trick Room 33 |

± is the standard error across opponents. Each group has 8 teams × 3 series, so a single group's rate is only good to about ±10 points.

## What the search learned

- **Shuca Berry Heatran is the best M-D addition for this core.** It was in every team in the top 10 of stages 3 and 4. It absorbs the
  Fire attacks aimed at Metagross and Rillaboom, and Shuca Berry blunts the 4× Ground weakness once.
- **Salamence + Krookodile + Heatran** (two Intimidates) led the search stages, but did not beat the draft on unseen opponents.
- **Stage results regress.** The stage 2 leader (Rotom-Wash, Scrafty, Noivern, Heatran) fell to 11th of 12 with more games, and Ice Punch
  on Metagross looked +5 points in stage 5 but was −5.7 on the recheck. Trust the validation table, not the early stages.
- **Without Heatran** the best team was clearly weaker (48.6), mainly against Rain and Heatran Trick Room.

## Bo1 run and the pooled comparison (added 3 Dec 2026)

`BO1=1 node md.mjs` re-ranked the same search on game win rates and validated with 4 single games against each of the same 286 unseen
teams (`results/MD-BO1.md`). The Bo1 winner was the Salamence / Krookodile / Milotic / Heatran team with a bulkier Metagross
(28 HP / 8 Atk / 1 Def / 1 SpD / 28 Spe): robust 61.0, no group below 53%. The Bo3 pick above fell to 10th (50.5).

The two validations disagree because a group has only 24–32 results, so the four-worst-groups half of the robust score is noisy.
Pooling every validation game (Bo3 series games plus Bo1 games, about 3,200 per team) gives a steadier per-game comparison:

| Team (Metagross, Rillaboom +) | Pooled game win | Bo3 series win | Bo1 game win |
|---|---|---|---|
| Hydreigon (Sash), Annihilape (Scarf), Azumarill, Heatran | 65.2 ± 0.8 | 69.1 | 66.9 |
| Garchomp, Volcarona, Tyranitar, Primarina (saved M-C team) | 64.6 ± 0.8 | 68.5 | 67.0 |
| Salamence, Krookodile (Scarf), Milotic, Heatran | 64.2 ± 0.8 | 66.0 | 67.0 |
| **Same, bulky Metagross (`metagross-salamence-krookodile-regmd`)** | **64.1 ± 0.8** | **68.3** | **65.9** |
| Salamence, Krookodile (Scarf), Sylveon, Heatran | 64.0 ± 0.8 | 67.8 | 64.9 |
| Heatran, Hydreigon, Sneasler, Milotic (`metagross-rillaboom-regmd`) | 62.1 ± 0.9 | 67.9 | 60.6 |

**Correction to the Bo3 pick:** on pooled games, `metagross-rillaboom-regmd` is about 2 points behind the top group. Its Bo3 lead
came from the noisy worst-group term. `metagross-salamence-krookodile-regmd` is level with it in Bo3 series (68.3 vs 67.9), better in
Bo1 (65.9 vs 60.6) and has no weak group in either format, so it is the recommended team for both Bo1 and Bo3. The top five teams in the
pooled table are within about 1 point of each other: any of them is a sound choice.

## Player's core: Metagross, Hydreigon, Primarina, Whimsicott (added 3 Dec 2026)

The player has no Krookodile and asked for Mega Metagross, Hydreigon, Primarina and Whimsicott, with Rillaboom optional and
Terrakion worth a try. `core.mjs` searched the two open slots (470 fills, 198 played, Rillaboom and Terrakion kept to the end) and
validated in Bo1 on the same unseen teams (`results/CORE-metagross-hydreigon-primarina-whimsicott.md`):

| Team | All games | Robust | Weakest group |
|---|---|---|---|
| `metagross-salamence-krookodile-regmd` (reference) | 65.9 ± 1.6 | 61.0 | Rain, Redirection 53 |
| **`metagross-whimsicott-primarina-regmd`: core + Rillaboom + Heatran, M-C team's sets** | **64.3 ± 1.6** | **56.7** | **Fake Out balance 38** |
| `metagross-whimsicott-tailwind` (M-C team: Volcarona + Milotic, no Primarina) | 64.0 ± 1.6 | 57.4 | Redirection 44 |
| Core + Rillaboom + Heatran, search's sets (Iron Head, U-turn, Flamethrower) | 60.8 ± 1.7 | 52.3 | Screens 44 |
| Core + Staraptor (Scarf) + Heatran | 58.2 ± 1.8 | 48.1 | Raichu offense 25 |
| Core + Volcarona + Terrakion (Band), best Terrakion team | 54.3 ± 1.8 | 43.9 | Mega Flying Tailwind 31 |

Heatran (Shuca Berry) was in almost every top fill again. The same six Pokémon did 3.5 points better with the M-C team's sets
(Ice Punch Metagross, High Horsepower Rillaboom, Earth Power Hydreigon) than with the search's first-listed sets. Terrakion did not
fit this core. `metagross-whimsicott-primarina-regmd` is now the default team; it is about 1.6 points behind the Salamence /
Krookodile team, inside the noise, and is the best team found with the player's Pokémon.

**Player's move change (not simulated):** the player cut two of the four Ground moves: Hydreigon Earth Power → Flamethrower
(Steel types, and a neutral hit on Fairy types) and Heatran Earth Power → Power Gem (4× on Charizard, Volcarona, Talonflame). The cost:
Heatran no longer hurts an opposing Heatran. The win rates above are for the tested sets; in the earlier one-move tests, Flamethrower
on Hydreigon was −2.5 and Flamethrower (not Power Gem) on Heatran −3.3 points, near the noise.

## Limits

- The opponents are guesses until Smogon publishes M-D usage (first month 2026-12). Re-run `md-guess.mjs` with real usage then.
- The AI sees both teams' full sets (as with open team sheets) and is weaker than a good player.
- Snow / Aurora Veil was the weakest group for almost every team, including this one.
