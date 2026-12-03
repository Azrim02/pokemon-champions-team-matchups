# Reg M-D search (Mega Metagross + Rillaboom)

Written 2026-12-03T04:05:33.942Z by `tools/doubles-sim/md.mjs`.

Opponents are guesses: no M-D usage exists yet. Usage teams come from Nov 2026 M-C usage plus hand-written M-D entries (`md-guess.mjs`); archetypes are 13 M-C styles plus Commander, Heatran Trick Room, Mega Latios/Latias and Regieleki + Choice. 51905 type-distinct teams; 360 played. Validation: Bo3 series (open team sheets; after each game the loser counters the winner's last selection), 3 series against each of 150 usage teams and 136 archetype teams that the search never used. Win rates are series win rates. Robust = half the mean over groups, half the mean of the four worst groups. ± is the standard error across opponents.

| # | Team (Metagross, Rillaboom +) | Robust | Usage | Archetypes | Worst groups | Fours used ≥5% | Least brought | Heatran |
|---|---|---|---|---|---|---|---|---|
| 1 | metagross-rillaboom-regmd | 60.6 | 68.9 ± 2.6 | 66.9 ± 2.6 | Snow / Aurora Veil 50.0, Rain 54.2, Tailwind offense 54.2 | 0 | 51.0% | yes |
| 2 | Hydreigon, Annihilape, Azumarill, Heatran | 58.5 | 68.0 ± 2.4 | 70.3 ± 2.8 | Screens 45.8, Rain 45.8, Snow / Aurora Veil 45.8 | 0 | 51.5% | yes |
| 3 | metagross-whimsicott-tailwind | 58.3 | 65.3 ± 2.5 | 66.7 ± 2.6 | Snow / Aurora Veil 41.7, Mega Flying Tailwind 45.8, Rain 54.2 | 0 | 52.1% |  |
| 4 | Salamence, Krookodile, Sylveon, Heatran | 58.1 | 69.6 ± 2.6 | 65.9 ± 2.6 | Snow / Aurora Veil 41.7, Mega Flying Tailwind 50.0, Rain 54.2 | 0 | 54.1% | yes |
| 5 | metagross-primarina | 57.6 | 69.6 ± 2.3 | 67.2 ± 2.6 | Mega Flying Tailwind 37.5, Redirection + setup 50.0, Snow / Aurora Veil 50.0 | 0 | 39.8% |  |
| 6 | Salamence, Krookodile, Milotic, Heatran | 57.1 | 71.3 ± 2.4 | 65.0 ± 2.6 | Redirection + setup 45.8, Snow / Aurora Veil 50.0, Fake Out balance 50.0 | 0 | 52.7% | yes |
| 7 | Salamence, Krookodile, Milotic, Heatran | 57.0 | 64.0 ± 2.7 | 68.4 ± 2.6 | Fake Out balance 37.5, Mega Latios / Latias 41.7, Redirection + setup 50.0 | 0 | 52.3% | yes |
| 8 | Salamence, Krookodile, Sylveon, Heatran | 56.3 | 69.8 ± 2.5 | 65.4 ± 2.6 | Rain 41.7, Mega Latios / Latias 45.8, Snow / Aurora Veil 50.0 | 0 | 53.7% | yes |
| 9 | Salamence, Krookodile, Basculegion, Heatran | 53.0 | 63.6 ± 2.8 | 61.0 ± 2.8 | Redirection + setup 37.5, Snow / Aurora Veil 45.8, Tailwind offense 45.8 | 0 | 38.0% | yes |
| 10 | metagross-salamence-regmd | 52.3 | 66.7 ± 2.3 | 62.7 ± 2.7 | Snow / Aurora Veil 37.5, Mega Flying Tailwind 37.5, Raichu offense 41.7 | 0 | 51.1% | yes |
| 11 | Garchomp, Rotom-Wash, Volcarona, Tyranitar | 48.6 | 62.6 ± 2.6 | 58.3 ± 2.8 | Rain 29.2, Heatran Trick Room 33.3, Mega Flying Tailwind 41.7 | 1 | 41.6% |  |

## By group

| Group | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Usage | 68.9 | 68.0 | 65.3 | 69.6 | 69.6 | 71.3 | 64.0 | 69.8 | 63.6 | 66.7 | 62.6 |
| Sun | 83.3 | 79.2 | 58.3 | 75.0 | 70.8 | 83.3 | 91.7 | 83.3 | 75.0 | 95.8 | 87.5 |
| Rain | 54.2 | 45.8 | 54.2 | 54.2 | 54.2 | 58.3 | 66.7 | 41.7 | 54.2 | 75.0 | 29.2 |
| Sand | 79.2 | 75.0 | 62.5 | 100.0 | 79.2 | 87.5 | 87.5 | 79.2 | 83.3 | 50.0 | 58.3 |
| Snow / Aurora Veil | 50.0 | 45.8 | 41.7 | 41.7 | 50.0 | 50.0 | 58.3 | 50.0 | 45.8 | 37.5 | 58.3 |
| Trick Room | 83.3 | 91.7 | 79.2 | 79.2 | 75.0 | 79.2 | 83.3 | 75.0 | 58.3 | 87.5 | 54.2 |
| Psychic Terrain | 58.3 | 62.5 | 70.8 | 54.2 | 75.0 | 58.3 | 62.5 | 50.0 | 54.2 | 58.3 | 62.5 |
| Tailwind offense | 54.2 | 75.0 | 62.5 | 58.3 | 62.5 | 58.3 | 66.7 | 62.5 | 45.8 | 50.0 | 62.5 |
| Redirection + setup | 75.0 | 66.7 | 58.3 | 62.5 | 50.0 | 45.8 | 50.0 | 66.7 | 37.5 | 66.7 | 58.3 |
| Fake Out balance | 70.8 | 62.5 | 58.3 | 54.2 | 54.2 | 50.0 | 37.5 | 54.2 | 54.2 | 58.3 | 66.7 |
| Screens | 62.5 | 45.8 | 70.8 | 66.7 | 95.8 | 54.2 | 83.3 | 87.5 | 58.3 | 66.7 | 54.2 |
| Mega Flying Tailwind | 58.3 | 50.0 | 45.8 | 50.0 | 37.5 | 50.0 | 70.8 | 66.7 | 50.0 | 37.5 | 41.7 |
| Raichu offense | 58.3 | 66.7 | 87.5 | 58.3 | 79.2 | 66.7 | 70.8 | 50.0 | 62.5 | 41.7 | 91.7 |
| Metagross mirror | 62.5 | 87.5 | 70.8 | 83.3 | 62.5 | 54.2 | 75.0 | 75.0 | 79.2 | 70.8 | 54.2 |
| Commander (Dondozo + Tatsugiri) | 83.3 | 83.3 | 75.0 | 79.2 | 79.2 | 70.8 | 79.2 | 79.2 | 62.5 | 87.5 | 50.0 |
| Heatran Trick Room | 79.2 | 91.7 | 91.7 | 75.0 | 79.2 | 87.5 | 83.3 | 75.0 | 87.5 | 75.0 | 33.3 |
| Mega Latios / Latias | 58.3 | 83.3 | 58.3 | 62.5 | 70.8 | 66.7 | 41.7 | 45.8 | 66.7 | 54.2 | 58.3 |
| Regieleki + Choice offense | 66.7 | 83.3 | 87.5 | 66.7 | 66.7 | 83.3 | 54.2 | 70.8 | 62.5 | 54.2 | 70.8 |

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

Per game (2063 games): Metagross: brought 85.4%, led 43.8%, won 63.4%; Annihilape: brought 73.6%, led 38.3%, won 63.4%; Hydreigon: brought 71.4%, led 38.3%, won 64.7%; Rillaboom: brought 64.7%, led 27.4%, won 65.0%; Heatran: brought 53.4%, led 29.8%, won 68.0%; Azumarill: brought 51.5%, led 22.4%, won 62.0%

Selections of four: 

Best leads: Heatran + Metagross (78.6% of 98), Annihilape + Rillaboom (71.1% of 97), Heatran + Rillaboom (70.7% of 92), Hydreigon + Rillaboom (68.3% of 104), Annihilape + Heatran (67.8% of 146)

Moves: Metagross:Protect 2473, Metagross:Psychic Fangs 1842, Azumarill:Play Rough 1612, Heatran:Protect 1585, Metagross:Iron Head 1562, Azumarill:Aqua Jet 1410, Metagross:Stomping Tantrum 1382, Heatran:Heat Wave 1334, Rillaboom:Grassy Glide 1288, Azumarill:Protect 1263, Annihilape:Close Combat 1136, Hydreigon:Tailwind 1014, Hydreigon:Dark Pulse 1005, Heatran:Flash Cannon 933, Heatran:Earth Power 857, Rillaboom:Fake Out 853, Hydreigon:Earth Power 845, Hydreigon:Draco Meteor 818, Annihilape:Rage Fist 812, Rillaboom:Wood Hammer 753

Hardest opponents:

- 0.0% (Usage): Heatran @ Leftovers, Floette-Eternal @ Floettite, Sneasler @ Focus Sash, Incineroar @ Sitrus Berry, Gholdengo @ Life Orb, Raichu @ Raichunite X
- 0.0% (Usage): Delphox @ Delphoxite, Farigiraf @ Colbur Berry, Kingambit @ Chople Berry, Salamence @ Salamencite, Sneasler @ Focus Sash, Milotic @ Leftovers
- 0.0% (Usage): Floette-Eternal @ Floettite, Froslass @ Froslassite, Pelipper @ Sitrus Berry, Rillaboom @ Grassy Seed, Sneasler @ Focus Sash, Archaludon @ Leftovers
- 0.0% (Usage): Archaludon @ Leftovers, Blastoise @ Blastoisinite, Sneasler @ White Herb, Regidrago @ Life Orb, Dragonite @ Dragoninite, Rillaboom @ Miracle Seed
- 0.0% (Usage): Armarouge @ Focus Sash, Sneasler @ Grassy Seed, Tyranitar @ Tyranitarite, Gholdengo @ Life Orb, Kingambit @ Black Glasses, Heatran @ Heatranite

## Salamence, Krookodile, Sylveon, Heatran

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

Sylveon @ Fairy Feather
Ability: Pixilate
EVs: 32 HP / 26 Def / 8 SpA
Modest Nature
- Hyper Voice
- Quick Attack
- Moonblast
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

Per game (2067 games): Metagross: brought 83.2%, led 40.0%, won 63.9%; Krookodile: brought 80.3%, led 35.3%, won 61.9%; Rillaboom: brought 66.5%, led 33.3%, won 61.8%; Sylveon: brought 58.9%, led 32.1%, won 64.1%; Heatran: brought 57.0%, led 33.9%, won 66.0%; Salamence: brought 54.1%, led 25.4%, won 63.8%

Selections of four: 

Best leads: Heatran + Salamence (76.3% of 118), Heatran + Metagross (71.9% of 121), Heatran + Sylveon (70.0% of 180), Rillaboom + Sylveon (65.5% of 113), Krookodile + Sylveon (65.3% of 196)

Moves: Metagross:Protect 2491, Metagross:Psychic Fangs 1799, Metagross:Stomping Tantrum 1635, Heatran:Protect 1626, Heatran:Heat Wave 1560, Metagross:Iron Head 1530, Rillaboom:Grassy Glide 1454, Sylveon:Protect 1409, Sylveon:Hyper Voice 1371, Krookodile:High Horsepower 1165, Salamence:Protect 1144, Heatran:Flash Cannon 1127, Heatran:Earth Power 1120, Salamence:Tailwind 992, Sylveon:Moonblast 967, Salamence:Draco Meteor 966, Sylveon:Quick Attack 964, Rillaboom:Fake Out 952, Rillaboom:Wood Hammer 901, Krookodile:Knock Off 866

Hardest opponents:

- 0.0% (Usage): Incineroar @ Sitrus Berry, Absol @ Absolite Z, Floette-Eternal @ Floettite, Garchomp @ Life Orb, Kingambit @ Assault Vest, Farigiraf @ Grassy Seed
- 0.0% (Usage): Archaludon @ Leftovers, Charizard @ Charizardite Y, Sneasler @ Psychic Seed, Dragonite @ Dragoninite, Kingambit @ Black Glasses, Incineroar @ Sitrus Berry
- 0.0% (Usage): Armarouge @ Focus Sash, Sneasler @ Grassy Seed, Tyranitar @ Tyranitarite, Gholdengo @ Life Orb, Kingambit @ Black Glasses, Heatran @ Heatranite
- 0.0% (Usage): Metagross @ Metagrossite, Garchomp @ Choice Scarf, Whimsicott @ Focus Sash, Charizard @ Charizardite Y, Politoed @ Life Orb, Kingambit @ Assault Vest
- 0.0% (Usage): Kingambit @ Black Glasses, Salamence @ Salamencite, Rillaboom @ Miracle Seed, Garchomp @ Garchompite Z, Sneasler @ Focus Sash, Incineroar @ Sitrus Berry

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

Per game (2055 games): Metagross: brought 86.1%, led 41.8%, won 63.8%; Krookodile: brought 76.1%, led 35.6%, won 61.1%; Rillaboom: brought 65.6%, led 29.9%, won 61.5%; Milotic: brought 63.0%, led 38.9%, won 63.2%; Heatran: brought 56.4%, led 31.0%, won 65.8%; Salamence: brought 52.7%, led 22.7%, won 63.8%

Selections of four: 

Best leads: Heatran + Milotic (72.2% of 162), Metagross + Salamence (69.7% of 142), Heatran + Metagross (69.6% of 115), Milotic + Salamence (65.8% of 79), Metagross + Milotic (65.7% of 169)

Moves: Metagross:Protect 2667, Metagross:Psychic Fangs 2213, Milotic:Protect 1767, Metagross:Iron Head 1751, Metagross:Stomping Tantrum 1599, Heatran:Protect 1589, Milotic:Scald 1562, Heatran:Heat Wave 1447, Rillaboom:Grassy Glide 1352, Milotic:Icy Wind 1216, Milotic:Ice Beam 1143, Krookodile:High Horsepower 1032, Salamence:Protect 1013, Rillaboom:Fake Out 936, Heatran:Flash Cannon 928, Heatran:Earth Power 902, Krookodile:Knock Off 842, Salamence:Tailwind 838, Rillaboom:Wood Hammer 837, Salamence:Draco Meteor 809

Hardest opponents:

- 0.0% (Usage): Lycanroc @ Focus Sash, Staraptor @ Staraptite, Kingambit @ Chople Berry, Whimsicott @ Life Orb, Vivillon @ Choice Scarf, Milotic @ Rindo Berry
- 0.0% (Usage): Armarouge @ Focus Sash, Sneasler @ Grassy Seed, Tyranitar @ Tyranitarite, Gholdengo @ Life Orb, Kingambit @ Black Glasses, Heatran @ Heatranite
- 0.0% (Usage): Garchomp @ Garchompite Z, Delphox @ Delphoxite, Corviknight @ Leftovers, Kingambit @ Chople Berry, Venusaur @ Wide Lens, Whimsicott @ Focus Sash
- 0.0% (Usage): Heatran @ Heatranite, Rillaboom @ Miracle Seed, Salamence @ Salamencite, Sneasler @ Psychic Seed, Garchomp @ Choice Band, Kingambit @ Life Orb
- 0.0% (Usage): Dragonite @ Dragoninite, Basculegion @ Focus Sash, Charizard @ Charizardite Y, Kingambit @ Chople Berry, Incineroar @ Assault Vest, Gholdengo @ Life Orb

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

Per game (2069 games): Metagross: brought 83.6%, led 38.6%, won 62.5%; Krookodile: brought 78.2%, led 38.7%, won 61.7%; Rillaboom: brought 66.1%, led 29.2%, won 60.6%; Milotic: brought 65.9%, led 40.5%, won 64.1%; Heatran: brought 53.8%, led 29.5%, won 64.7%; Salamence: brought 52.3%, led 23.6%, won 63.2%

Selections of four: 

Best leads: Heatran + Milotic (71.3% of 157), Heatran + Salamence (70.9% of 110), Rillaboom + Salamence (66.0% of 50), Heatran + Krookodile (65.7% of 181), Krookodile + Milotic (64.8% of 227)

Moves: Metagross:Protect 2430, Milotic:Protect 1851, Metagross:Psychic Fangs 1834, Milotic:Scald 1828, Heatran:Protect 1553, Metagross:Iron Head 1541, Heatran:Heat Wave 1422, Rillaboom:Grassy Glide 1421, Metagross:Stomping Tantrum 1336, Milotic:Icy Wind 1294, Milotic:Ice Beam 1156, Salamence:Protect 1113, Krookodile:High Horsepower 1043, Heatran:Flash Cannon 930, Rillaboom:Fake Out 921, Heatran:Earth Power 878, Krookodile:Knock Off 870, Rillaboom:Wood Hammer 855, Salamence:Draco Meteor 847, Salamence:Tailwind 839

Hardest opponents:

- 0.0% (Usage): Salamence @ Salamencite, Incineroar @ Sitrus Berry, Tatsugiri @ Tatsugirinite, Regieleki @ Light Clay, Basculegion @ Colbur Berry, Sneasler @ Focus Sash
- 0.0% (Usage): Sneasler @ Electric Seed, Pyroar @ Pyroarite, Floette-Eternal @ Floettite, Kingambit @ Chople Berry, Heatran @ Sitrus Berry, Rillaboom @ Life Orb
- 0.0% (Usage): Armarouge @ Focus Sash, Sneasler @ Grassy Seed, Tyranitar @ Tyranitarite, Gholdengo @ Life Orb, Kingambit @ Black Glasses, Heatran @ Heatranite
- 0.0% (Usage): Heatran @ Heatranite, Armarouge @ Focus Sash, Kingambit @ Life Orb, Indeedee-F @ Rocky Helmet, Garchomp @ Garchompite Z, Rillaboom @ Miracle Seed
- 0.0% (Usage): Salamence @ Salamencite, Kingambit @ Chople Berry, Armarouge @ Focus Sash, Sneasler @ White Herb, Whimsicott @ Fairy Feather, Charizard @ Charizardite Y

Errors: [{"games":2073,"err":4,"ex":"Can't move: Weather Ball needs a target :: pass, move 1"},{"games":2063,"err":17,"ex":"Can't move: Stomping Tantrum needs a target :: move 2 1, move 1"},{"games":2081,"err":10,"ex":"Can't move: Weather Ball needs a target :: move 1, move 3 2"},{"games":2067,"err":36,"ex":"Can't move: High Horsepower needs a target :: move 1, move 4"},{"games":2082,"err":8,"ex":"Can't move: Latias's Recover is disabled :: pass, move 1","crash":2,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"games":2055,"err":7,"ex":"Can't move: High Horsepower needs a target :: move 4, move 1","crash":2,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"games":2069,"err":20,"ex":"Can't move: High Horsepower needs a target :: move 2 1, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"games":2066,"err":43,"ex":"Can't move: High Horsepower needs a target :: move 3 2, move 1"},{"games":2109,"err":21,"ex":"Can't move: High Horsepower needs a target :: pass, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"games":2100,"err":26,"ex":"Can't move: Regidrago's Dragon Energy is disabled :: pass, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."},{"games":2082,"err":32,"ex":"Can't move: Dragon Claw needs a target :: move 1 1, move 1","crash":1,"ce":"Error: Choices are done immediately after a request\n    at Battle.makeRequest (vendor/pokemon-showdown/dist/sim/battle.js:1173:13)\n    at Battle.endTurn (vendor/pokemon-showdown/dist/sim/battle."}]
