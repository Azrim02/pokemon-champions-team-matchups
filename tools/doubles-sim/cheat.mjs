// Adds a tournament cheat sheet to web/src/plays/<team id>.json (run guide.mjs first): final Speeds, damage
// against the most likely M-D threats (their likely sets from data/usage-md-guess.json), the best lead for each
// archetype from the guide's games, and what to look for at team preview. Calcs use src/calc.js (@smogon/calc,
// Doubles, no terrain, no Intimidate), so the dashboard does not have to run them.
// Run it again after guide.mjs, which rewrites the file without the cheat sheet.
// Usage: node cheat.mjs <paste file> <team id> [threat count]
import fs from 'node:fs';

const here = new URL('./', import.meta.url).pathname, root = new URL('../../', import.meta.url).pathname;
const { dataset } = await import(root + 'test/helpers/dataset.js');
const { parseTeam, calcSetVsSet, speedOf, topThreats } = await import(root + 'src/index.js');
const [file, id, count = 20] = process.argv.slice(2);
const team = parseTeam(fs.readFileSync(file, 'utf8'));
const guideFile = `${root}web/src/plays/${id}.json`;
const guide = JSON.parse(fs.readFileSync(guideFile));
const usage = JSON.parse(fs.readFileSync(`${here}data/usage-md-guess.json`));

const forme = s => dataset.megaFormeFor(s.species, s.item) ?? s.species;
const speed = (s, tw = false) => speedOf(s, dataset, { side: { isTailwind: tw } });

// What gives each archetype away at team preview.
const SIGNS = {
  Sun: 'Charizard-Mega-Y, Torkoal, Venusaur (Chlorophyll)',
  Rain: 'Pelipper or Politoed with Archaludon, Mega Swampert, Mega Golisopod, Basculegion',
  Sand: 'Tyranitar / Mega Tyranitar or Hippowdon with Excadrill',
  'Snow / Aurora Veil': 'Ninetales-Alola or Mega Froslass (Aurora Veil)',
  'Trick Room': 'Farigiraf, Indeedee-F, Hatterene or Sinistcha with slow attackers (Torkoal, Snorlax, Mega Camerupt)',
  'Psychic Terrain': 'Indeedee / Indeedee-F with Expanding Force users (Armarouge, Mega Gardevoir, Hatterene)',
  'Tailwind offense': 'Whimsicott, Talonflame, Mega Aerodactyl or Pelipper with fast attackers',
  'Redirection + setup': 'Follow Me / Rage Powder (Indeedee-F, Volcarona, Sinistcha, Maushold, Clefable) with a setup sweeper',
  'Fake Out balance': 'Incineroar + Rillaboom with bulky attackers',
  Screens: 'Grimmsnarl (Light Clay)',
  'Mega Flying Tailwind': 'Mega Salamence, Mega Dragonite or Mega Staraptor with Tailwind',
  'Raichu offense': 'Mega Raichu X / Y with Sneasler',
  'Metagross mirror': 'Mega Metagross',
  'Commander (Dondozo + Tatsugiri)': 'Dondozo + Tatsugiri',
  'Heatran Trick Room': 'Heatran / Mega Heatran with a Trick Room setter',
  'Mega Latios / Latias': 'Mega Latios or Mega Latias',
  'Regieleki + Choice offense': 'Regieleki with Choice Specs / Band attackers (Porygon-Z, Latios, Regidrago, Terrakion)',
};

// Most likely threats: one likely set each, skipping your own species.
const mine = new Set(team.map(s => dataset.getPokemon(s.species).baseSpecies ?? s.species));
const threats = topThreats(usage, dataset, { n: 60 }).map(t => t.sets[0]).filter(Boolean)
  .filter(s => !mine.has(dataset.getPokemon(s.species).baseSpecies ?? s.species)).slice(0, +count);

const best = rows => rows.filter(r => r.percent).sort((a, b) => b.percent[0] - a.percent[0] || b.percent[1] - a.percent[1])[0];
const threatRows = threats.map(t => {
  const ours = team.map(s => ({ s, r: best(calcSetVsSet(s, t, dataset)) })).filter(x => x.r).sort((a, b) => b.r.percent[0] - a.r.percent[0])[0];
  const theirs = team.map(s => ({ s, r: best(calcSetVsSet(t, s, dataset, {}, { reverse: true })) })).filter(x => x.r).sort((a, b) => b.r.percent[0] - a.r.percent[0])[0];
  return {
    species: forme(t), item: t.item, speed: speed(t),
    ourBest: ours && { mon: ours.s.species, move: ours.r.move, percent: ours.r.percent, ko: ours.r.koChance },
    theirBest: theirs && { target: theirs.s.species, move: theirs.r.move, percent: theirs.r.percent, ko: theirs.r.koChance },
  };
});

const leads = guide.archetypes.map(a => {
  const ok = a.leads.filter(l => l.games >= 4).sort((x, y) => y.win - x.win || y.games - x.games);
  return { name: a.name, signs: SIGNS[a.name] ?? '', win: a.win, lead: ok[0]?.pair ?? a.leads[0]?.pair ?? [], leadWin: ok[0]?.win ?? null, leadGames: ok[0]?.games ?? 0 };
});

guide.cheat = {
  note: 'Damage: min–max % of HP, Doubles, no terrain, no Intimidate, likely sets from the guessed M-D usage. Speeds are final stats at level 50.',
  team: team.map(s => ({ species: s.species, forme: forme(s), item: s.item, ability: dataset.getPokemon(forme(s)).isMega ? Object.values(dataset.getPokemon(forme(s)).abilities)[0] : s.ability,
    speed: speed(s), tailwind: speed(s, true), moves: s.moves, job: guide.mons.find(m => m.species === s.species)?.role.split('. ')[0] ?? '' })),
  leads, threats: threatRows,
};
fs.writeFileSync(guideFile, JSON.stringify(guide, null, 1) + '\n');
console.log(id, 'cheat sheet:', team.length, 'Pokémon,', threatRows.length, 'threats,', leads.length, 'archetypes');
for (const t of threatRows) console.log(`${t.species} (${t.speed}) | us: ${t.ourBest?.mon} ${t.ourBest?.move} ${t.ourBest?.percent.join('-')}% | them: ${t.theirBest?.move} -> ${t.theirBest?.target} ${t.theirBest?.percent.join('-')}%`);
