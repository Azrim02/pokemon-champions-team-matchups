# Reg M-D search, Bo1 (Mega Metagross + Rillaboom)

Written 2026-12-03T04:17:10.800Z by `tools/doubles-sim/md.mjs`.

Opponents are guesses: no M-D usage exists yet. Usage teams come from Nov 2026 M-C usage plus hand-written M-D entries (`md-guess.mjs`); archetypes are 13 M-C styles plus Commander, Heatran Trick Room, Mega Latios/Latias and Regieleki + Choice. 51905 type-distinct teams; 360 played. Validation: single games (Bo1), 4 against each of 150 usage teams and 136 archetype teams that the search never used. Win rates are game win rates. Robust = half the mean over groups, half the mean of the four worst groups. ± is the standard error across opponents.

| # | Team (Metagross, Rillaboom +) | Robust | Usage | Archetypes | Worst groups | Fours used ≥5% | Least brought | Heatran |
|---|---|---|---|---|---|---|---|---|
| 1 | Salamence, Krookodile, Milotic, Heatran | 61.0 | 64.4 ± 2.2 | 67.5 ± 2.3 | Rain 53.1, Redirection + setup 53.1, Psychic Terrain 56.3 | 0 | 48.8% | yes |
| 2 | metagross-primarina | 58.6 | 67.7 ± 2.3 | 66.4 ± 2.3 | Rain 46.9, Redirection + setup 46.9, Metagross mirror 53.1 | 1 | 39.5% |  |
| 3 | Salamence, Krookodile, Milotic, Heatran | 58.2 | 66.7 ± 2.3 | 67.3 ± 2.3 | Tailwind offense 40.6, Rain 50.0, Snow / Aurora Veil 53.1 | 0 | 51.7% | yes |
| 4 | metagross-whimsicott-tailwind | 57.4 | 63.2 ± 2.2 | 64.9 ± 2.3 | Redirection + setup 43.8, Mega Flying Tailwind 50.0, Sun 53.1 | 0 | 53.4% |  |
| 5 | Hydreigon, Annihilape, Azumarill, Heatran | 56.0 | 68.7 ± 2.2 | 64.9 ± 2.5 | Rain 43.8, Snow / Aurora Veil 46.9, Mega Flying Tailwind 46.9 | 0 | 54.3% | yes |
| 6 | Salamence, Krookodile, Basculegion, Heatran | 54.0 | 64.0 ± 2.3 | 62.7 ± 2.4 | Rain 37.5, Screens 43.8, Tailwind offense 46.9 | 1 | 36.9% | yes |
| 7 | Salamence, Krookodile, Sylveon, Heatran | 54.0 | 68.7 ± 2.2 | 60.7 ± 2.5 | Rain 43.8, Snow / Aurora Veil 46.9, Fake Out balance 46.9 | 0 | 53.2% | yes |
| 8 | Garchomp, Rotom-Wash, Volcarona, Tyranitar | 52.7 | 59.5 ± 2.3 | 59.2 ± 2.3 | Trick Room 43.8, Snow / Aurora Veil 46.9, Fake Out balance 46.9 | 0 | 39.5% |  |
| 9 | Salamence, Krookodile, Sylveon, Heatran | 51.7 | 64.2 ± 2.5 | 61.0 ± 2.4 | Rain 31.3, Snow / Aurora Veil 40.6, Redirection + setup 46.9 | 0 | 51.6% | yes |
| 10 | metagross-rillaboom-regmd | 50.5 | 61.7 ± 2.5 | 59.4 ± 2.4 | Mega Flying Tailwind 34.4, Snow / Aurora Veil 40.6, Raichu offense 43.8 | 1 | 50.4% | yes |
| 11 | metagross-salamence-regmd | 49.2 | 62.7 ± 2.4 | 59.9 ± 2.4 | Snow / Aurora Veil 34.4, Screens 34.4, Tailwind offense 40.6 | 0 | 54.7% | yes |

## By group

| Group | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Usage | 64.4 | 67.7 | 66.7 | 63.2 | 68.7 | 64.0 | 68.7 | 59.5 | 64.2 | 61.7 | 62.7 |
| Sun | 78.1 | 81.3 | 81.3 | 53.1 | 78.1 | 81.3 | 65.6 | 68.8 | 78.1 | 62.5 | 75.0 |
| Rain | 53.1 | 46.9 | 50.0 | 62.5 | 43.8 | 37.5 | 43.8 | 71.9 | 31.3 | 53.1 | 81.3 |
| Sand | 71.9 | 62.5 | 81.3 | 65.6 | 59.4 | 84.4 | 56.3 | 71.9 | 78.1 | 75.0 | 59.4 |
| Snow / Aurora Veil | 65.6 | 65.6 | 53.1 | 53.1 | 46.9 | 53.1 | 46.9 | 46.9 | 40.6 | 40.6 | 34.4 |
| Trick Room | 96.9 | 56.3 | 87.5 | 87.5 | 65.6 | 81.3 | 84.4 | 43.8 | 78.1 | 81.3 | 84.4 |
| Psychic Terrain | 56.3 | 75.0 | 59.4 | 62.5 | 84.4 | 53.1 | 65.6 | 68.8 | 65.6 | 53.1 | 56.3 |
| Tailwind offense | 62.5 | 65.6 | 40.6 | 62.5 | 62.5 | 46.9 | 50.0 | 50.0 | 50.0 | 46.9 | 40.6 |
| Redirection + setup | 53.1 | 46.9 | 59.4 | 43.8 | 59.4 | 59.4 | 50.0 | 56.3 | 46.9 | 56.3 | 71.9 |
| Fake Out balance | 71.9 | 75.0 | 75.0 | 62.5 | 50.0 | 59.4 | 46.9 | 46.9 | 68.8 | 78.1 | 59.4 |
| Screens | 59.4 | 75.0 | 53.1 | 62.5 | 68.8 | 43.8 | 50.0 | 46.9 | 56.3 | 50.0 | 34.4 |
| Mega Flying Tailwind | 56.3 | 59.4 | 71.9 | 50.0 | 46.9 | 65.6 | 68.8 | 50.0 | 53.1 | 34.4 | 56.3 |
| Raichu offense | 78.1 | 68.8 | 62.5 | 75.0 | 56.3 | 59.4 | 62.5 | 90.6 | 62.5 | 43.8 | 53.1 |
| Metagross mirror | 78.1 | 53.1 | 65.6 | 65.6 | 81.3 | 75.0 | 62.5 | 59.4 | 62.5 | 56.3 | 68.8 |
| Commander (Dondozo + Tatsugiri) | 75.0 | 68.8 | 93.8 | 78.1 | 90.6 | 62.5 | 84.4 | 62.5 | 65.6 | 84.4 | 65.6 |
| Heatran Trick Room | 75.0 | 84.4 | 84.4 | 84.4 | 78.1 | 84.4 | 68.8 | 59.4 | 65.6 | 81.3 | 71.9 |
| Mega Latios / Latias | 56.3 | 65.6 | 62.5 | 62.5 | 65.6 | 56.3 | 56.3 | 50.0 | 62.5 | 46.9 | 43.8 |
| Regieleki + Choice offense | 59.4 | 78.1 | 62.5 | 71.9 | 65.6 | 62.5 | 68.8 | 62.5 | 71.9 | 65.6 | 62.5 |

## Salamence, Krookodile, Milotic, Heatran

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 28 HP / 8 Atk / 1 Def / 1 SpD / 28 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
EVs: 28 HP / 32 Atk / 6 Spe
Adamant Nature
- Fake Out
- Grassy Glide
- Wood Hammer
- U-turn

Salamence @ Life Orb
Ability: Intimidate
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Draco Meteor
- Flamethrower
- Tailwind
- Protect

Krookodile @ Choice Scarf
Ability: Intimidate
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- High Horsepower
- Knock Off
- Rock Slide
- Close Combat

Milotic @ Sitrus Berry
Ability: Competitive
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Scald
- Ice Beam
- Icy Wind
- Protect

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1143 games): Metagross: brought 84.4%, led 40.8%, won 66.5%; Krookodile: brought 77.3%, led 36.6%, won 64.4%; Milotic: brought 68.9%, led 40.5%, won 65.0%; Rillaboom: brought 61.4%, led 28.3%, won 63.7%; Heatran: brought 59.1%, led 31.2%, won 67.7%; Salamence: brought 48.8%, led 22.7%, won 69.0%

Selections of four: 

Best leads: Heatran + Salamence (82.1% of 67), Milotic + Salamence (73.6% of 53), Heatran + Milotic (69.1% of 81), Krookodile + Metagross (68.6% of 105), Krookodile + Salamence (67.5% of 40)

Moves: Metagross:Protect 1436, Metagross:Psychic Fangs 1143, Milotic:Protect 1114, Milotic:Scald 988, Metagross:Iron Head 948, Metagross:Stomping Tantrum 927, Heatran:Protect 907, Heatran:Heat Wave 861, Rillaboom:Grassy Glide 739, Milotic:Icy Wind 712, Milotic:Ice Beam 645, Heatran:Flash Cannon 572, Krookodile:High Horsepower 562, Heatran:Earth Power 559, Salamence:Protect 550, Rillaboom:Fake Out 477, Krookodile:Knock Off 448, Salamence:Tailwind 437, Salamence:Draco Meteor 425, Rillaboom:Wood Hammer 410

Hardest opponents:

- 0.0% (Usage): Delphox @ Delphoxite, Farigiraf @ Colbur Berry, Kingambit @ Chople Berry, Salamence @ Salamencite, Sneasler @ Focus Sash, Milotic @ Leftovers
- 0.0% (Usage): Archaludon @ Leftovers, Blastoise @ Blastoisinite, Sneasler @ White Herb, Regidrago @ Life Orb, Dragonite @ Dragoninite, Rillaboom @ Miracle Seed
- 0.0% (Usage): Dragonite @ Dragoninite, Kingambit @ Black Glasses, Rillaboom @ Miracle Seed, Sneasler @ Focus Sash, Armarouge @ Choice Specs, Indeedee-F @ Colbur Berry
- 0.0% (Usage): Sinistcha @ Colbur Berry, Rillaboom @ Occa Berry, Absol @ Absolite Z, Arcanine-Hisui @ Focus Sash, Salamence @ Salamencite, Politoed @ Life Orb
- 0.0% (Usage): Garchomp @ Choice Scarf, Sneasler @ Focus Sash, Latios @ Latiosite, Ninetales @ Life Orb, Gengar @ Gengarite, Kingambit @ Assault Vest

## Salamence, Krookodile, Milotic, Heatran

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
EVs: 28 HP / 32 Atk / 6 Spe
Adamant Nature
- Fake Out
- Grassy Glide
- Wood Hammer
- U-turn

Salamence @ Life Orb
Ability: Intimidate
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Draco Meteor
- Flamethrower
- Tailwind
- Protect

Krookodile @ Choice Scarf
Ability: Intimidate
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- High Horsepower
- Knock Off
- Rock Slide
- Close Combat

Milotic @ Sitrus Berry
Ability: Competitive
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Scald
- Ice Beam
- Icy Wind
- Protect

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1144 games): Metagross: brought 81.9%, led 42.0%, won 67.0%; Krookodile: brought 79.7%, led 37.7%, won 66.0%; Milotic: brought 69.5%, led 40.0%, won 65.3%; Rillaboom: brought 60.0%, led 29.7%, won 67.8%; Heatran: brought 57.2%, led 29.1%, won 68.0%; Salamence: brought 51.7%, led 21.4%, won 68.4%

Selections of four: 

Best leads: Milotic + Rillaboom (77.1% of 83), Heatran + Metagross (74.5% of 55), Heatran + Salamence (74.1% of 58), Metagross + Rillaboom (71.8% of 149), Heatran + Rillaboom (71.8% of 39)

Moves: Metagross:Protect 1280, Milotic:Protect 1069, Milotic:Scald 1038, Metagross:Psychic Fangs 986, Heatran:Protect 930, Heatran:Heat Wave 854, Metagross:Iron Head 844, Milotic:Icy Wind 734, Metagross:Stomping Tantrum 690, Krookodile:High Horsepower 658, Rillaboom:Grassy Glide 657, Milotic:Ice Beam 657, Heatran:Flash Cannon 571, Salamence:Protect 529, Heatran:Earth Power 501, Rillaboom:Fake Out 456, Salamence:Tailwind 455, Krookodile:Knock Off 440, Salamence:Draco Meteor 435, Rillaboom:Wood Hammer 433

Hardest opponents:

- 0.0% (Usage): Garchomp @ Garchompite Z, Delphox @ Delphoxite, Corviknight @ Leftovers, Kingambit @ Chople Berry, Venusaur @ Wide Lens, Whimsicott @ Focus Sash
- 0.0% (Usage): Garchomp @ Life Orb, Kingambit @ Chople Berry, Charizard @ Charizardite Y, Sneasler @ White Herb, Pelipper @ Focus Sash, Floette-Eternal @ Floettite
- 0.0% (Usage): Kingambit @ Black Glasses, Salamence @ Salamencite, Rillaboom @ Miracle Seed, Garchomp @ Garchompite Z, Sneasler @ Focus Sash, Incineroar @ Sitrus Berry
- 0.0% (Usage): Terrakion @ Life Orb, Gardevoir @ Gardevoirite, Latias @ Latiasite, Kingambit @ Chople Berry, Garchomp @ Choice Scarf, Indeedee-F @ Colbur Berry
- 0.0% (Rain): Politoed @ Sitrus Berry, Golisopod @ Golisopite, Basculegion @ Choice Scarf, Kingambit @ Chople Berry, Incineroar @ White Herb, Sneasler @ Grassy Seed

## Hydreigon, Annihilape, Azumarill, Heatran

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
EVs: 28 HP / 32 Atk / 6 Spe
Adamant Nature
- Fake Out
- Grassy Glide
- Wood Hammer
- U-turn

Hydreigon @ Focus Sash
Ability: Levitate
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Dark Pulse
- Draco Meteor
- Earth Power
- Tailwind

Annihilape @ Choice Scarf
Ability: Defiant
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Close Combat
- Rage Fist
- Rock Slide
- U-turn

Azumarill @ Sitrus Berry
Ability: Huge Power
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Aqua Jet
- Play Rough
- Helping Hand
- Protect

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1144 games): Metagross: brought 84.5%, led 44.7%, won 66.4%; Annihilape: brought 79.6%, led 40.9%, won 64.1%; Hydreigon: brought 71.3%, led 39.4%, won 66.7%; Rillaboom: brought 55.6%, led 26.2%, won 68.7%; Heatran: brought 54.6%, led 28.2%, won 70.4%; Azumarill: brought 54.3%, led 20.5%, won 66.5%

Selections of four: 

Best leads: Annihilape + Heatran (71.7% of 99), Hydreigon + Metagross (71.1% of 128), Heatran + Rillaboom (71.0% of 31), Hydreigon + Rillaboom (70.8% of 72), Azumarill + Heatran (70.7% of 41)

Moves: Metagross:Protect 1274, Metagross:Psychic Fangs 1046, Azumarill:Play Rough 938, Metagross:Iron Head 883, Heatran:Protect 840, Azumarill:Aqua Jet 840, Heatran:Heat Wave 791, Annihilape:Close Combat 736, Azumarill:Protect 728, Metagross:Stomping Tantrum 700, Rillaboom:Grassy Glide 639, Hydreigon:Dark Pulse 607, Hydreigon:Tailwind 562, Heatran:Flash Cannon 537, Heatran:Earth Power 497, Hydreigon:Draco Meteor 452, Hydreigon:Earth Power 443, Annihilape:Rock Slide 428, Rillaboom:Fake Out 416, Rillaboom:Wood Hammer 398

Hardest opponents:

- 0.0% (Usage): Salamence @ Salamencite, Incineroar @ Sitrus Berry, Tatsugiri @ Tatsugirinite, Regieleki @ Light Clay, Basculegion @ Colbur Berry, Sneasler @ Focus Sash
- 0.0% (Usage): Regieleki @ Focus Sash, Charizard @ Charizardite Y, Talonflame @ Sharp Beak, Salamence @ Salamencite, Garchomp @ Life Orb, Rillaboom @ Miracle Seed
- 0.0% (Usage): Dragonite @ Dragoninite, Kingambit @ Black Glasses, Rillaboom @ Miracle Seed, Sneasler @ Focus Sash, Armarouge @ Choice Specs, Indeedee-F @ Colbur Berry
- 0.0% (Usage): Arcanine-Hisui @ Focus Sash, Archaludon @ Leftovers, Pelipper @ Sitrus Berry, Golisopod @ Golisopite, Salamence @ Salamencite, Sneasler @ Psychic Seed
- 0.0% (Usage): Charizard @ Charizardite Y, Armarouge @ Focus Sash, Kingambit @ Life Orb, Regidrago @ Choice Specs, Floette-Eternal @ Floettite, Sneasler @ White Herb

## Salamence, Krookodile, Basculegion, Heatran

```
Metagross @ Metagrossite
Ability: Clear Body
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Psychic Fangs
- Iron Head
- Stomping Tantrum
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
EVs: 28 HP / 32 Atk / 6 Spe
Adamant Nature
- Fake Out
- Grassy Glide
- Wood Hammer
- U-turn

Salamence @ Life Orb
Ability: Intimidate
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Draco Meteor
- Flamethrower
- Tailwind
- Protect

Krookodile @ Choice Scarf
Ability: Intimidate
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- High Horsepower
- Knock Off
- Rock Slide
- Close Combat

Basculegion @ Sitrus Berry
Ability: Adaptability
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Wave Crash
- Last Respects
- Aqua Jet
- Flip Turn

Heatran @ Shuca Berry
Ability: Flash Fire
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Earth Power
- Flash Cannon
- Protect
```

Per game (1144 games): Metagross: brought 88.3%, led 44.5%, won 63.2%; Krookodile: brought 84.5%, led 35.6%, won 61.8%; Rillaboom: brought 67.2%, led 32.5%, won 63.5%; Heatran: brought 65.0%, led 38.9%, won 63.7%; Salamence: brought 58.0%, led 28.7%, won 64.5%; Basculegion: brought 36.9%, led 19.8%, won 64.9%

Selections of four: Heatran + Krookodile / Metagross + Rillaboom (5.2%, won 65.0%)

Best leads: Basculegion + Rillaboom (72.7% of 33), Heatran + Salamence (70.1% of 87), Basculegion + Metagross (67.3% of 49), Heatran + Metagross (66.7% of 93), Metagross + Rillaboom (66.4% of 152)

Moves: Metagross:Protect 1513, Metagross:Psychic Fangs 1098, Heatran:Protect 1071, Metagross:Iron Head 994, Heatran:Heat Wave 922, Metagross:Stomping Tantrum 853, Rillaboom:Grassy Glide 791, Heatran:Earth Power 763, Heatran:Flash Cannon 754, Krookodile:High Horsepower 720, Salamence:Protect 648, Salamence:Draco Meteor 625, Krookodile:Knock Off 573, Rillaboom:Fake Out 548, Salamence:Tailwind 538, Rillaboom:Wood Hammer 491, Salamence:Flamethrower 419, Rillaboom:U-turn 406, Basculegion:Aqua Jet 389, Krookodile:Rock Slide 364

Hardest opponents:

- 0.0% (Usage): Charizard @ Charizardite Y, Kingambit @ Life Orb, Incineroar @ Assault Vest, Farigiraf @ Sitrus Berry, Salamence @ Salamencite, Sneasler @ White Herb
- 0.0% (Usage): Charizard @ Charizardite Y, Basculegion-F @ Focus Sash, Swampert @ Swampertite, Rillaboom @ Miracle Seed, Indeedee-F @ Colbur Berry, Regieleki @ Light Clay
- 0.0% (Usage): Pelipper @ Choice Scarf, Salamence @ Salamencite, Froslass @ Froslassite, Basculegion-F @ Focus Sash, Garchomp @ Life Orb, Rillaboom @ Miracle Seed
- 0.0% (Snow / Aurora Veil): Froslass @ Froslassite, Kingambit @ Black Glasses, Sneasler @ Focus Sash, Dragonite @ Dragoninite, Heatran @ Shuca Berry, Basculegion @ Choice Scarf
- 0.0% (Psychic Terrain): Indeedee-F @ Rocky Helmet, Delphox @ Delphoxite, Basculegion @ Sitrus Berry, Kingambit @ Chople Berry, Excadrill @ Focus Sash, Drampa @ Life Orb

Errors: [{"err":22,"ex":"Can't move: High Horsepower needs a target :: move 2 1, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{},{"err":13,"ex":"Can't move: Weather Ball needs a target :: move 1, move 2"},{"err":22,"ex":"Can't move: Stomping Tantrum needs a target :: move 1, move 3"},{"err":7,"ex":"Can't move: Close Combat needs a target :: move 1 1, move 1"},{"err":19,"ex":"Can't move: High Horsepower needs a target :: move 1, move 3 2"},{"err":18,"ex":"Can't move: High Horsepower needs a target :: move 1, move 2 1"},{"err":20,"ex":"Can't move: Dragon Claw needs a target :: move 2 1, move 1"},{"err":15,"ex":"Can't move: High Horsepower needs a target :: move 1, move 2 1"},{"err":10,"ex":"Can't move: Luster Purge needs a target :: move 1, move 1 2"},{"err":17,"ex":"Can't move: Aqua Jet needs a target :: move 1, move 3"}]
