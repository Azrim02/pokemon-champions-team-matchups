// Guessed Reg M-D usage, for opponent sampling until Smogon publishes M-D stats (first month: 2026-12).
// Starts from the latest M-C usage, adds hand-written entries for the Pokémon M-D added, gives some returning
// items (Choice Band / Specs, Assault Vest, Weakness Policy) to plausible users, and scales the M-C Pokémon
// down so a team still has six. Every number here is a guess. Writes data/usage-md-guess.json.
// Usage: node md-guess.mjs
import fs from 'node:fs';

const here = new URL('./', import.meta.url).pathname, root = new URL('../../', import.meta.url).pathname;
const { dataset } = await import(root + 'test/helpers/dataset.js');
const src = JSON.parse(fs.readFileSync(`${root}data/usage/2026-11/gen9championsvgc2026regmc-1760.json`));

// id, usage % of teams, abilities, items, spreads, moves (each "id pct"), teammates
const L = (s) => s.trim().split(/,\s*/).map(x => { const [id, pct] = x.trim().split(' '); return { id, pct: +pct }; });
const S = (s) => s.trim().split(/,\s*/).map(x => { const [spread, pct] = x.trim().split(' '); return { spread, pct: +pct }; });
const NEW = [
  { id: 'heatran', usagePct: 14, abilities: 'flashfire 95, flamebody 5', items: 'shucaberry 30, choicespecs 25, sitrusberry 20, leftovers 15, assaultvest 10',
    spreads: 'Modest:32/0/0/32/2/0 40, Modest:2/0/0/32/0/32 25, Quiet:32/0/2/32/0/0 20, Calm:32/0/0/2/32/0 15',
    moves: 'heatwave 90, earthpower 80, flashcannon 55, protect 70, magmastorm 30, willowisp 15, overheat 15', teammates: 'rillaboom incineroar sneasler kingambit farigiraf' },
  { id: 'heatranmega', usagePct: 8, abilities: 'watercompaction 100, flashfire 100', items: 'heatranite 100',
    spreads: 'Modest:32/0/0/32/2/0 45, Quiet:32/0/2/32/0/0 30, Modest:2/0/0/32/0/32 25',
    moves: 'heatwave 90, earthpower 85, flashcannon 60, protect 75, magmastorm 25, willowisp 10', teammates: 'farigiraf indeedeef rillaboom incineroar kingambit' },
  { id: 'dondozo', usagePct: 7, abilities: 'unaware 70, oblivious 30', items: 'leftovers 40, sitrusberry 35, rockyhelmet 25',
    spreads: 'Adamant:32/32/0/0/2/0 45, Impish:32/2/32/0/0/0 30, Adamant:2/32/0/0/0/32 25',
    moves: 'wavecrash 90, orderup 85, earthquake 50, protect 80, bodypress 15', teammates: 'tatsugiri incineroar rillaboom kingambit' },
  { id: 'tatsugiri', usagePct: 7, abilities: 'commander 100', items: 'focussash 45, choicescarf 30, sitrusberry 25',
    spreads: 'Timid:2/0/0/32/0/32 60, Modest:2/0/0/32/0/32 40',
    moves: 'dracometeor 90, muddywater 80, icywind 60, protect 50, taunt 20', teammates: 'dondozo incineroar rillaboom kingambit' },
  { id: 'tatsugiricurlymega', usagePct: 4, abilities: 'specialorder 100, stormdrain 100', items: 'tatsugirinite 100',
    spreads: 'Modest:2/0/0/32/0/32 55, Timid:2/0/0/32/0/32 45',
    moves: 'dracometeor 90, muddywater 85, icywind 50, protect 75, dragonpulse 25', teammates: 'incineroar sneasler whimsicott kingambit' },
  { id: 'latiosmega', usagePct: 5, abilities: 'levitate 100', items: 'latiosite 100',
    spreads: 'Timid:2/0/0/32/0/32 70, Modest:2/0/0/32/0/32 30',
    moves: 'dracometeor 90, lusterpurge 70, tailwind 40, protect 70, psyshock 25, icebeam 20', teammates: 'incineroar rillaboom kingambit sneasler' },
  { id: 'latiasmega', usagePct: 4, abilities: 'levitate 100', items: 'latiasite 100',
    spreads: 'Timid:2/0/0/32/0/32 50, Calm:32/0/0/2/32/0 50',
    moves: 'mistball 70, dracometeor 60, tailwind 55, protect 60, recover 30, helpinghand 25', teammates: 'incineroar kingambit garchomp sneasler' },
  { id: 'latios', usagePct: 3, abilities: 'levitate 100', items: 'choicespecs 60, lifeorb 40',
    spreads: 'Timid:2/0/0/32/0/32 100', moves: 'dracometeor 95, lusterpurge 80, psyshock 50, icebeam 40, protect 30', teammates: 'incineroar rillaboom kingambit' },
  { id: 'regieleki', usagePct: 5, abilities: 'transistor 100', items: 'focussash 45, lightclay 30, choicespecs 25',
    spreads: 'Timid:2/0/0/32/0/32 100', moves: 'electroweb 90, thunderbolt 80, voltswitch 40, protect 55, reflect 20, lightscreen 20', teammates: 'incineroar kingambit garchomp' },
  { id: 'terrakion', usagePct: 4, abilities: 'justified 100', items: 'focussash 40, choiceband 35, lifeorb 25',
    spreads: 'Jolly:2/32/0/0/0/32 80, Adamant:2/32/0/0/0/32 20', moves: 'closecombat 95, rockslide 90, protect 60, quickguard 25, earthquake 20, stoneedge 15', teammates: 'rillaboom incineroar' },
  { id: 'porygonz', usagePct: 3, abilities: 'adaptability 90, download 10', items: 'choicespecs 60, lifeorb 40',
    spreads: 'Modest:2/0/0/32/0/32 60, Timid:2/0/0/32/0/32 40', moves: 'triattack 80, hyperbeam 40, icebeam 50, shadowball 50, protect 30, darkpulse 20', teammates: 'indeedeef farigiraf incineroar' },
  { id: 'flygon', usagePct: 2, abilities: 'levitate 100', items: 'lifeorb 40, choicescarf 30, focussash 30',
    spreads: 'Jolly:2/32/0/0/0/32 100', moves: 'earthquake 90, dragonclaw 70, tailwind 50, protect 50, rockslide 40, uturn 20', teammates: 'rillaboom incineroar' },
  { id: 'grafaiai', usagePct: 2, abilities: 'prankster 90, unburden 10', items: 'focussash 50, sitrusberry 50',
    spreads: 'Jolly:2/32/0/0/0/32 100', moves: 'gunkshot 70, encore 70, taunt 50, protect 50, uturn 40, knockoff 30', teammates: 'kingambit sneasler' },
  { id: 'cobalion', usagePct: 2, abilities: 'justified 100', items: 'sitrusberry 50, lifeorb 50',
    spreads: 'Jolly:2/32/0/0/0/32 100', moves: 'closecombat 90, ironhead 80, quickguard 40, protect 60, stoneedge 20', teammates: 'rillaboom incineroar' },
  { id: 'regidrago', usagePct: 2, abilities: 'dragonsmaw 100', items: 'choicespecs 60, lifeorb 40',
    spreads: 'Modest:32/0/0/32/2/0 60, Timid:2/0/0/32/0/32 40', moves: 'dragonenergy 95, dracometeor 70, earthpower 50, dragonpulse 40, protect 30', teammates: 'incineroar rillaboom' },
  { id: 'zangoose', usagePct: 1.5, abilities: 'toxicboost 100', items: 'toxicorb 100',
    spreads: 'Jolly:2/32/0/0/0/32 100', moves: 'facade 95, closecombat 70, quickattack 50, protect 60, knockoff 30', teammates: 'incineroar' },
  { id: 'flamigo', usagePct: 1.5, abilities: 'scrappy 60, costar 40', items: 'focussash 60, lifeorb 40',
    spreads: 'Jolly:2/32/0/0/0/32 100', moves: 'closecombat 90, bravebird 85, protect 60, feint 30, uturn 30', teammates: 'rillaboom incineroar' },
  { id: 'kecleon', usagePct: 1, abilities: 'protean 100', items: 'sitrusberry 100',
    spreads: 'Adamant:32/32/0/0/2/0 100', moves: 'fakeout 90, knockoff 70, suckerpunch 60, shadowsneak 40, drainpunch 30', teammates: 'incineroar' },
];
// Returning items given to M-C Pokémon that ran them in other formats: [pokemon id, item id, % of its sets]
const ITEMS = [['gholdengo', 'choicespecs', 20], ['sylveon', 'choicespecs', 15], ['archaludon', 'assaultvest', 18],
  ['archaludon', 'weaknesspolicy', 10], ['rillaboom', 'assaultvest', 15], ['garchomp', 'choiceband', 8], ['basculegion', 'choiceband', 10],
  ['kingambit', 'assaultvest', 6], ['incineroar', 'assaultvest', 6], ['primarina', 'choicespecs', 12], ['dragonite', 'choiceband', 15],
  ['armarouge', 'choicespecs', 12], ['kommoo', 'weaknesspolicy', 10]];

const out = { ...src, source: `${src.source} + tools/doubles-sim/md-guess.mjs (guessed Reg M-D additions)`, pokemon: [] };
const added = NEW.reduce((a, x) => a + x.usagePct, 0);
const total = src.pokemon.reduce((a, x) => a + x.usagePct, 0);
const scale = (total - added) / total;
for (const p of src.pokemon) {
  const e = { ...p, usagePct: p.usagePct * scale, items: [...p.items] };
  for (const [id, item, pct] of ITEMS) if (id === p.id) { e.items = e.items.map(i => ({ ...i, pct: i.pct * (1 - pct / 100) })); e.items.push({ id: item, pct }); e.items.sort((a, b) => b.pct - a.pct); }
  out.pokemon.push(e);
}
const problems = [];
for (const n of NEW) {
  const sp = dataset.getPokemon(n.id);
  if (!sp) { problems.push(`${n.id}: not in the M-D data`); continue; }
  const base = sp.battleOnly ? dataset.getPokemon([sp.battleOnly].flat()[0]) : sp;
  const moves = L(n.moves);
  for (const m of moves) if (!dataset.getMove(m.id) || !dataset.canLearn(base.id, m.id)) problems.push(`${n.id}: cannot learn ${m.id}`);
  for (const i of L(n.items)) if (!dataset.getItem(i.id)) problems.push(`${n.id}: item ${i.id} not legal`);
  out.pokemon.push({ id: n.id, name: sp.name, usagePct: n.usagePct, rawCount: 0, abilities: L(n.abilities), items: L(n.items),
    moves, spreads: S(n.spreads), teammates: n.teammates.split(' '), checksAndCounters: [] });
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
out.pokemon.sort((a, b) => b.usagePct - a.usagePct);
fs.writeFileSync(`${here}data/usage-md-guess.json`, JSON.stringify(out));
console.log(`${NEW.length} M-D entries (${added}% of team slots), M-C Pokémon scaled by ${scale.toFixed(3)}. Top 30:`,
  out.pokemon.slice(0, 30).map(p => `${p.id} ${p.usagePct.toFixed(1)}`).join(', '));
