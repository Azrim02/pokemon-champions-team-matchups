# Reg M-D Bo1 search: Metagross, Hydreigon, Primarina, Whimsicott + 2

Written 2026-12-03T05:49:30.481Z by `tools/doubles-sim/core.mjs` (TAG=metagross-hydreigon-primarina-whimsicott).

Fixed: Metagross, Hydreigon, Primarina, Whimsicott (all sets still tuned). Excluded: Krookodile. Open slots may repeat a core type only for Rillaboom, Heatran. 470 open-slot fills; 198 played. Opponents are the same guessed M-D teams as `md.mjs`. Validation: 4 single games against each of 150 usage teams and 136 archetype teams the search never used. Robust = half the mean over groups, half the mean of the four worst groups; "All games" is the plain game win rate ± its standard error, the steadier number for close teams.

| # | Open slots | Core items | Robust | All games | Usage | Archetypes | Worst groups | Fours ≥5% |
|---|---|---|---|---|---|---|---|---|
| 1 | metagross-salamence-krookodile-regmd |  | 61.0 | 65.9 ± 1.6 | 64.4 | 67.5 | Rain 53.1, Redirection + setup 53.1, Psychic Terrain 56.3 | 0 |
| 2 | metagross-whimsicott-tailwind |  | 57.4 | 64.0 ± 1.6 | 63.2 | 64.9 | Redirection + setup 43.8, Mega Flying Tailwind 50.0, Sun 53.1 | 0 |
| 3 | metagross-whimsicott-primarina-regmd |  | 56.7 | 64.3 ± 1.6 | 65.3 | 63.2 | Fake Out balance 37.5, Redirection + setup 50.0, Sand 56.3 | 1 |
| 4 | Rillaboom (Sitrus Berry), Heatran (Shuca Berry) | Metagrossite, Life Orb, Leftovers, Focus Sash | 52.9 | 59.7 ± 1.7 | 60.5 | 58.8 | Fake Out balance 43.8, Snow / Aurora Veil 46.9, Mega Flying Tailwind 46.9 | 0 |
| 5 | Rillaboom (Miracle Seed), Heatran (Shuca Berry) | Metagrossite, Life Orb, Leftovers, Focus Sash | 52.3 | 60.8 ± 1.7 | 63.0 | 58.3 | Screens 43.8, Redirection + setup 46.9, Fake Out balance 46.9 | 1 |
| 6 | Staraptor (Choice Scarf), Heatran (Shuca Berry) | Metagrossite, Life Orb, Leftovers, Focus Sash | 48.1 | 58.2 ± 1.8 | 60.0 | 56.2 | Raichu offense 25.0, Snow / Aurora Veil 43.8, Mega Flying Tailwind 43.8 | 0 |
| 7 | Talonflame (Sitrus Berry), Annihilape (Choice Scarf) | Metagrossite, Life Orb, Leftovers, Focus Sash | 47.2 | 55.5 ± 1.7 | 57.2 | 53.7 | Mega Flying Tailwind 37.5, Rain 40.6, Raichu offense 40.6 | 0 |
| 8 | Volcarona (Rocky Helmet), Terrakion (Choice Band) | Metagrossite, Life Orb, Leftovers, Focus Sash | 43.9 | 54.3 ± 1.8 | 57.5 | 50.7 | Mega Flying Tailwind 31.3, Tailwind offense 37.5, Fake Out balance 37.5 | 0 |

## By group

| Group | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Usage | 64.4 | 63.2 | 65.3 | 60.5 | 63.0 | 60.0 | 57.2 | 57.5 |
| Sun | 78.1 | 53.1 | 87.5 | 59.4 | 68.8 | 65.6 | 62.5 | 53.1 |
| Rain | 53.1 | 62.5 | 62.5 | 56.3 | 71.9 | 52.1 | 40.6 | 53.1 |
| Sand | 71.9 | 65.6 | 56.3 | 50.0 | 68.8 | 65.6 | 50.0 | 40.6 |
| Snow / Aurora Veil | 65.6 | 53.1 | 56.3 | 46.9 | 50.0 | 43.8 | 56.3 | 59.4 |
| Trick Room | 96.9 | 87.5 | 81.3 | 84.4 | 78.1 | 87.5 | 43.8 | 78.1 |
| Psychic Terrain | 56.3 | 62.5 | 59.4 | 56.3 | 50.0 | 50.0 | 78.1 | 62.5 |
| Tailwind offense | 62.5 | 62.5 | 68.8 | 50.0 | 53.1 | 46.9 | 46.9 | 37.5 |
| Redirection + setup | 53.1 | 43.8 | 50.0 | 53.1 | 46.9 | 46.9 | 43.8 | 53.1 |
| Fake Out balance | 71.9 | 62.5 | 37.5 | 43.8 | 46.9 | 50.0 | 59.4 | 37.5 |
| Screens | 59.4 | 62.5 | 65.6 | 59.4 | 43.8 | 65.6 | 59.4 | 50.0 |
| Mega Flying Tailwind | 56.3 | 50.0 | 56.3 | 46.9 | 50.0 | 43.8 | 37.5 | 31.3 |
| Raichu offense | 78.1 | 75.0 | 59.4 | 65.6 | 50.0 | 25.0 | 40.6 | 43.8 |
| Metagross mirror | 78.1 | 65.6 | 56.3 | 59.4 | 62.5 | 56.3 | 59.4 | 59.4 |
| Commander (Dondozo + Tatsugiri) | 75.0 | 78.1 | 71.9 | 68.8 | 78.1 | 46.9 | 68.8 | 43.8 |
| Heatran Trick Room | 75.0 | 84.4 | 84.4 | 78.1 | 62.5 | 87.5 | 59.4 | 65.6 |
| Mega Latios / Latias | 56.3 | 62.5 | 56.3 | 53.1 | 46.9 | 53.1 | 56.3 | 46.9 |
| Regieleki + Choice offense | 59.4 | 71.9 | 65.6 | 68.8 | 62.5 | 68.8 | 50.0 | 46.9 |

## Rillaboom (Sitrus Berry), Heatran (Shuca Berry)

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Hydreigon @ Life Orb
Ability: Levitate
EVs: 20 HP / 32 SpA / 14 Spe
Modest Nature
- Dark Pulse
- Draco Meteor
- Flamethrower
- Protect

Primarina @ Leftovers
Ability: Liquid Voice
EVs: 32 HP / 2 Def / 32 SpA
Modest Nature
- Hyper Voice
- Moonblast
- Haze
- Protect

Whimsicott @ Focus Sash
Ability: Prankster
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Tailwind
- Moonblast
- Encore
- Protect

Rillaboom @ Sitrus Berry
Ability: Grassy Surge
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Fake Out
- Grassy Glide
- High Horsepower
- U-turn

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1144 games): Metagross: brought 79.7%, led 30.3%, won 61.5%; Rillaboom: brought 69.8%, led 33.4%, won 59.0%; Whimsicott: brought 69.1%, led 49.4%, won 57.6%; Heatran: brought 67.1%, led 26.4%, won 61.8%; Primarina: brought 61.1%, led 37.2%, won 60.5%; Hydreigon: brought 53.2%, led 23.3%, won 57.0%

Selections of four: 

Best leads: Heatran + Rillaboom (72.2% of 54), Heatran + Hydreigon (71.4% of 63), Heatran + Metagross (71.1% of 38), Hydreigon + Metagross (69.6% of 56), Heatran + Primarina (68.9% of 45)

Hardest opponents:

- 0.0% (Usage): Grimmsnarl @ Light Clay, Dragonite @ Dragoninite, Indeedee-F @ Rocky Helmet, Incineroar @ Sitrus Berry, Basculegion @ Choice Scarf, Archaludon @ Leftovers
- 0.0% (Usage): Charizard @ Charizardite Y, Floette-Eternal @ Floettite, Terrakion @ Focus Sash, Indeedee-F @ Rocky Helmet, Armarouge @ Life Orb, Sneasler @ Electric Seed
- 0.0% (Usage): Kingambit @ Black Glasses, Salamence @ Salamencite, Rillaboom @ Miracle Seed, Garchomp @ Garchompite Z, Sneasler @ Focus Sash, Incineroar @ Sitrus Berry
- 0.0% (Usage): Garchomp @ Choice Scarf, Sneasler @ Focus Sash, Latios @ Latiosite, Ninetales @ Life Orb, Gengar @ Gengarite, Kingambit @ Assault Vest
- 0.0% (Usage): Staraptor @ Staraptite, Politoed @ Life Orb, Armarouge @ Focus Sash, Basculegion @ Colbur Berry, Archaludon @ Leftovers, Golisopod @ Golisopite

## Rillaboom (Miracle Seed), Heatran (Shuca Berry)

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Hydreigon @ Life Orb
Ability: Levitate
EVs: 20 HP / 32 SpA / 14 Spe
Modest Nature
- Dark Pulse
- Draco Meteor
- Flamethrower
- Protect

Primarina @ Leftovers
Ability: Liquid Voice
EVs: 32 HP / 2 Def / 32 SpA
Modest Nature
- Hyper Voice
- Moonblast
- Haze
- Protect

Whimsicott @ Focus Sash
Ability: Prankster
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Tailwind
- Moonblast
- Encore
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
EVs: 26 HP / 5 Atk / 1 Def / 31 SpD / 3 Spe
Adamant Nature
- Fake Out
- Grassy Glide
- Wood Hammer
- U-turn

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1144 games): Metagross: brought 82.5%, led 30.2%, won 61.1%; Whimsicott: brought 71.3%, led 50.6%, won 60.3%; Heatran: brought 71.2%, led 29.2%, won 61.6%; Primarina: brought 60.6%, led 33.8%, won 61.0%; Rillaboom: brought 57.7%, led 30.5%, won 63.2%; Hydreigon: brought 56.6%, led 25.7%, won 56.9%

Selections of four: Primarina + Whimsicott / Heatran + Metagross (6.1%, won 58.6%)

Best leads: Heatran + Metagross (77.5% of 40), Primarina + Rillaboom (72.2% of 72), Metagross + Primarina (70.7% of 41), Metagross + Rillaboom (63.7% of 80), Heatran + Hydreigon (63.3% of 90)

Hardest opponents:

- 0.0% (Usage): Annihilape @ Expert Belt, Incineroar @ Assault Vest, Sneasler @ White Herb, Raichu @ Raichunite Y, Salamence @ Salamencite, Rillaboom @ Occa Berry
- 0.0% (Usage): Archaludon @ Leftovers, Blastoise @ Blastoisinite, Sneasler @ White Herb, Regidrago @ Life Orb, Dragonite @ Dragoninite, Rillaboom @ Miracle Seed
- 0.0% (Usage): Dragonite @ Dragoninite, Kingambit @ Black Glasses, Rillaboom @ Miracle Seed, Sneasler @ Focus Sash, Armarouge @ Choice Specs, Indeedee-F @ Colbur Berry
- 0.0% (Usage): Golisopod @ Golisopite, Kommo-o @ Life Orb, Ceruledge @ Grassy Seed, Sneasler @ Psychic Seed, Garchomp @ Choice Band, Rillaboom @ Miracle Seed
- 0.0% (Usage): Golisopod @ Golisopite, Gardevoir @ Gardevoirite, Sneasler @ White Herb, Heatran @ Assault Vest, Flamigo @ Focus Sash, Incineroar @ Sitrus Berry

## Staraptor (Choice Scarf), Heatran (Shuca Berry)

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Bullet Punch
- Stomping Tantrum
- Protect

Hydreigon @ Life Orb
Ability: Levitate
EVs: 20 HP / 32 SpA / 14 Spe
Modest Nature
- Dark Pulse
- Draco Meteor
- Flamethrower
- Protect

Primarina @ Leftovers
Ability: Liquid Voice
EVs: 32 HP / 2 Def / 32 SpA
Modest Nature
- Hyper Voice
- Moonblast
- Haze
- Protect

Whimsicott @ Focus Sash
Ability: Prankster
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Tailwind
- Moonblast
- Encore
- Protect

Staraptor @ Choice Scarf
Ability: Intimidate
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Brave Bird
- Close Combat
- U-turn
- Double-Edge

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1143 games): Metagross: brought 79.4%, led 31.9%, won 59.4%; Whimsicott: brought 73.1%, led 54.5%, won 56.9%; Heatran: brought 70.3%, led 27.3%, won 61.1%; Staraptor: brought 64.5%, led 27.5%, won 57.7%; Primarina: brought 62.9%, led 38.2%, won 59.4%; Hydreigon: brought 49.9%, led 20.6%, won 53.2%

Selections of four: 

Best leads: Hydreigon + Metagross (70.0% of 30), Hydreigon + Staraptor (67.9% of 28), Heatran + Staraptor (65.1% of 63), Heatran + Metagross (64.7% of 34), Heatran + Hydreigon (64.0% of 50)

Hardest opponents:

- 0.0% (Usage): Salamence @ Salamencite, Gengar @ Gengarite, Sneasler @ Focus Sash, Farigiraf @ Sitrus Berry, Ceruledge @ Grassy Seed, Rillaboom @ Assault Vest
- 0.0% (Usage): Gardevoir @ Gardevoirite, Pelipper @ Choice Scarf, Basculegion-F @ Focus Sash, Porygon-Z @ Choice Specs, Kingambit @ Chople Berry, Golisopod @ Golisopite
- 0.0% (Usage): Dondozo @ Sitrus Berry, Tatsugiri @ Focus Sash, Floette-Eternal @ Floettite, Basculegion @ Choice Scarf, Garchomp @ Life Orb, Heatran @ Heatranite
- 0.0% (Usage): Latios @ Latiosite, Basculegion @ Life Orb, Raichu @ Raichunite Y, Garchomp @ Choice Scarf, Rillaboom @ Miracle Seed, Sneasler @ White Herb
- 0.0% (Usage): Pelipper @ Choice Scarf, Salamence @ Salamencite, Froslass @ Froslassite, Basculegion-F @ Focus Sash, Garchomp @ Life Orb, Rillaboom @ Miracle Seed

## Talonflame (Sitrus Berry), Annihilape (Choice Scarf)

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Hydreigon @ Life Orb
Ability: Levitate
EVs: 20 HP / 32 SpA / 14 Spe
Modest Nature
- Dark Pulse
- Draco Meteor
- Flamethrower
- Protect

Primarina @ Leftovers
Ability: Liquid Voice
EVs: 32 HP / 2 Def / 32 SpA
Modest Nature
- Hyper Voice
- Moonblast
- Haze
- Protect

Whimsicott @ Focus Sash
Ability: Prankster
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Tailwind
- Moonblast
- Encore
- Protect

Talonflame @ Sitrus Berry
Ability: Gale Wings
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Tailwind
- Dual Wingbeat
- Flare Blitz
- Will-O-Wisp

Annihilape @ Choice Scarf
Ability: Defiant
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Close Combat
- Rage Fist
- Rock Slide
- U-turn
```

Per game (1144 games): Metagross: brought 82.2%, led 37.7%, won 55.1%; Annihilape: brought 80.9%, led 38.7%, won 55.8%; Talonflame: brought 68.1%, led 35.4%, won 54.8%; Whimsicott: brought 58.7%, led 33.0%, won 55.0%; Primarina: brought 57.6%, led 32.7%, won 57.5%; Hydreigon: brought 52.6%, led 22.6%, won 55.0%

Selections of four: 

Best leads: Annihilape + Hydreigon (66.7% of 42), Hydreigon + Metagross (65.5% of 55), Annihilape + Whimsicott (60.4% of 101), Primarina + Talonflame (60.2% of 93), Metagross + Primarina (58.7% of 63)

Hardest opponents:

- 0.0% (Usage): Whimsicott @ Occa Berry, Lycanroc @ Focus Sash, Staraptor @ Staraptite, Charizard @ Charizardite Y, Indeedee-F @ Rocky Helmet, Gholdengo @ Life Orb
- 0.0% (Usage): Raichu @ Raichunite Y, Glimmora @ Life Orb, Heatran @ Choice Specs, Rillaboom @ Grassy Seed, Armarouge @ Focus Sash, Indeedee-F @ Rocky Helmet
- 0.0% (Usage): Heatran @ Leftovers, Floette-Eternal @ Floettite, Sneasler @ Focus Sash, Incineroar @ Sitrus Berry, Gholdengo @ Life Orb, Raichu @ Raichunite X
- 0.0% (Usage): Gardevoir @ Gardevoirite, Pelipper @ Choice Scarf, Basculegion-F @ Focus Sash, Porygon-Z @ Choice Specs, Kingambit @ Chople Berry, Golisopod @ Golisopite
- 0.0% (Usage): Regieleki @ Focus Sash, Charizard @ Charizardite Y, Talonflame @ Sharp Beak, Salamence @ Salamencite, Garchomp @ Life Orb, Rillaboom @ Miracle Seed

Errors: [{"err":22,"ex":"Can't move: High Horsepower needs a target :: move 2 1, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"err":22,"ex":"Can't move: Stomping Tantrum needs a target :: move 1, move 3"},{"err":12,"ex":"Can't move: Draco Meteor needs a target :: pass, move 1"},{"err":2,"ex":"Can't move: Order Up needs a target :: move 1, pass"},{"err":14,"ex":"Can't move: Stomping Tantrum needs a target :: move 1, move 1"},{"err":19,"ex":"Can't move: Brave Bird needs a target :: move 1, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"err":22,"ex":"Can't move: Dragon Claw needs a target :: move 1, move 1"},{"err":21,"ex":"Can't move: Latias's Recover is disabled :: move 1, move 1 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."}]
