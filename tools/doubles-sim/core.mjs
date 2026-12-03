// Reg M-D Bo1 search around a fixed core that the player picked: fills the open slots and tunes every set.
// Same opponents, Bo1 scoring and robust score as md.mjs (half the mean over groups, half the mean of the four worst),
// but the core's species are fixed and type repeats inside the core are allowed (the player chose them).
//   CORE="Metagross,Hydreigon,Primarina,Whimsicott" OPEN=2 node core.mjs
// Env: CORE (species; Metagross holds the Mega Stone), OPEN (open slots, default 6 − core), EXCLUDE (species the player
// does not have), ALLOW (open-slot species that may repeat a core type, default Rillaboom,Heatran), REF (saved team ids
// to compare against), KEEP (species whose best teams always reach validation), TAG (file names). Writes results/CORE-<tag>.md; checkpoints to results/core-<tag>-state.json.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { raw } from './sets.mjs';

process.env.PREVIEW ??= 'full';
const require = createRequire(import.meta.url);
const P = require('./pool.cjs');
const here = new URL('./', import.meta.url).pathname, root = new URL('../../', import.meta.url).pathname;
const { dataset } = await import(root + 'test/helpers/dataset.js');
const { validateTeam, defensiveProfile, effectiveness, exportTeam, parseTeam } = await import(root + 'src/index.js');
const json = f => JSON.parse(fs.readFileSync(f));
const list = (v, d = '') => (v ?? d).split(',').map(x => x.trim()).filter(Boolean);
const CORE = list(process.env.CORE, 'Metagross,Hydreigon,Primarina,Whimsicott');
const OPEN = +(process.env.OPEN ?? 6 - CORE.length);
const EXCLUDE = list(process.env.EXCLUDE, 'Krookodile'), ALLOW = list(process.env.ALLOW, 'Rillaboom,Heatran');
const KEEP = list(process.env.KEEP, 'Rillaboom,Terrakion'); // species the player wants tried: their best teams go through every stage
const REF = list(process.env.REF, 'metagross-salamence-krookodile-regmd,metagross-whimsicott-tailwind');
const TAG = process.env.TAG ?? CORE.map(s => s.toLowerCase()).join('-');
const SMOKE = !!process.env.SMOKE;
const d = k => json(`${here}data/opp${k}.json`);
const cut = a => (SMOKE ? a.slice(0, 4) : a);
const US = cut(d('MDS')), AS = cut(d('MDArchS')), UV = cut(d('MDV')), AV = cut(d('MDArchV'));
const ASn = d('MDArchS-names'), AVn = d('MDArchV-names');
const SEARCH = [...US, ...AS], SG = [...US.map(() => 'Usage'), ...ASn.slice(0, AS.length)];
const VAL = [...UV, ...AV], VG = [...UV.map(() => 'Usage'), ...AVn.slice(0, AV.length)];
const usage = json(`${here}data/usage-md-guess.json`);
const T = Object.keys(dataset.typechart);

// ---------- sets ----------
const sets = raw.filter(s => !validateTeam([s], dataset).length);
const wrap = s => {
  const f = dataset.getPokemon(dataset.megaFormeFor(s.species, s.item) ?? s.species);
  const ability = f.isMega ? Object.values(f.abilities)[0] : s.ability;
  const atk = new Set(s.moves.map(m => dataset.getMove(m)).filter(m => m.category !== 'Status').map(m =>
    s.ability === 'Liquid Voice' && m.name === 'Hyper Voice' ? 'Water' : s.ability === 'Pixilate' && m.type === 'Normal' ? 'Fairy' : m.type));
  return { s, mega: f.isMega, types: f.types, def: defensiveProfile(f.types, dataset.typechart, ability), atk: [...atk], tw: s.moves.includes('Tailwind') };
};
const X = sets.map(wrap);
const thr = usage.pokemon.slice(0, 45).map(p => ({ t: dataset.getPokemon(p.id).types, w: p.usagePct }));
const W = thr.reduce((a, x) => a + x.w, 0);
function cover(tm) {
  let holes = 0, stack = 0, off = 0;
  for (const t of T) {
    const weak = tm.filter(x => x.def[t] > 1).length, res = tm.filter(x => x.def[t] < 1).length;
    if (weak && !res) holes++;
    stack += Math.max(0, weak - res) + (weak >= 3 ? 1 : 0);
  }
  for (const o of thr) off += o.w * Math.min(3, tm.filter(x => x.atk.some(a => effectiveness(a, o.t, dataset.typechart) > 1)).length) / 3;
  return { holes, stack, off: off / W };
}
const coreTypes = new Set(CORE.flatMap(sp => X.find(x => x.s.species === sp).types));
const isCore = x => CORE.includes(x.s.species);
// Open-slot candidates: not in the core, not excluded, no second Mega Stone, no type shared with the core (unless allowed).
const flex = X.filter(x => !isCore(x) && !EXCLUDE.includes(x.s.species) && !x.mega && !/ite[ XY]?$/.test(x.s.item)
  && (ALLOW.includes(x.s.species) || !x.types.some(t => coreTypes.has(t))));
const legal = tm => new Set(tm.map(x => x.s.species)).size === 6 && new Set(tm.map(x => x.s.item)).size === 6
  && tm[0].mega && tm.slice(1).every(x => !x.mega) && !validateTeam(tm.map(x => x.s), dataset).length;

// ---------- checkpointed evaluation (as md.mjs) ----------
const CP = `${here}results/${SMOKE ? 'smoke-' : ''}core-${TAG}-state.json`;
const state = fs.existsSync(CP) ? json(CP) : { res: {} };
const save = () => { fs.writeFileSync(CP + '.tmp', JSON.stringify(state)); fs.renameSync(CP + '.tmp', CP); };
const key = tm => tm.map(x => [x.s.species, x.s.item, x.s.nature, Object.values(x.s.evs).join('/'), x.s.moves.join('-')].join('|')).join(' + ');
const t0 = Date.now(); let played = 0;
const progress = (stage, done, total) => fs.writeFileSync(`${here}results/core-${TAG}-progress.json`, JSON.stringify(
  { stage, done, total, gamesThisRun: played, secondsThisRun: Math.round((Date.now() - t0) / 1000), at: new Date().toISOString() }));
async function play(stage, teams, opps, games, seed, detail = false) {
  if (SMOKE) { games = 1; teams = teams.slice(0, 3); }
  const SZ = detail ? 2 : 8;
  for (let i = 0; i < teams.length; i += SZ) {
    progress(stage, i, teams.length);
    const todo = teams.slice(i, i + SZ).filter(tm => !(state.res[key(tm)]?.[stage]));
    if (!todo.length) continue;
    const r = await P.evalTeams(todo.map(tm => tm.map(x => x.s)), opps, games, seed, detail, false);
    r.forEach((x, k) => {
      const e = (state.res[key(todo[k])] ??= {});
      e[stage] = { w: x.w, n: x.n, per: x.per, ...(detail ? { mv: x.mv, bring: x.bring, lead: x.lead, four: x.four, t1: x.t1, sample: x.sample, oppLead: x.oppLead } : {}), st: x.st };
      played += x.n;
    });
    save();
  }
  progress(stage, teams.length, teams.length);
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const se = a => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1) / a.length); };
const groupMeans = (per, groups) => { const g = {}; per.forEach((p, i) => (g[groups[i]] ??= []).push(p)); return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, mean(v)])); };
const robust = gm => { const v = Object.values(gm).sort((a, b) => a - b); return .5 * mean(v) + .5 * mean(v.slice(0, 4)); };
const score = (tm, stage, groups) => { const p = state.res[key(tm)]?.[stage]?.per; return p ? robust(groupMeans(p, groups)) : -1; };
const rank = (teams, stage, groups) => [...teams].sort((a, b) => score(b, stage, groups) - score(a, stage, groups));
const uniq = teams => [...new Map(teams.map(t => [key(t), t])).values()];
const has = sp => tm => tm.some(x => x.s.species === sp);

// ---------- 1: open slots ----------
const base = CORE.map(sp => X.find(x => x.s.species === sp)); // first listed set of each core species
const per = []; for (const x of flex) if (KEEP.includes(x.s.species) || per.filter(y => y.s.species === x.s.species).length < 2) per.push(x);
const fits = (tm, x) => !tm.some(y => y.s.item === x.s.item || y.s.species === x.s.species)
  && (tm.length < CORE.length || !tm.slice(CORE.length).some(y => y.types.some(t => x.types.includes(t)))); // open slots differ in type
let cands = [];
const grow = (tm, from) => {
  if (tm.length === 6) { const v = cover(tm); cands.push({ tm, q: v.off * 10 - v.stack * .35 - v.holes * .6 + (tm.some(x => x.tw) ? 0 : -5) }); return; }
  for (let i = from; i < per.length; i++) if (fits(tm, per[i])) grow([...tm, per[i]], i + 1);
};
grow(base, 0);
const total = cands.length;
cands.sort((a, b) => b.q - a.q);
const seen = {}, short = [];
for (const { tm } of cands) {
  const ks = tm.slice(CORE.length).map(x => x.s.species), id = '#' + [...ks].sort();
  if (seen[id] || ks.some(s => (seen[s] || 0) >= 30)) continue;
  seen[id] = 1; ks.forEach(s => { seen[s] = (seen[s] || 0) + 1; }); short.push(tm); if (short.length >= (SMOKE ? 6 : 300)) break;
}
// The type heuristic can rank a KEEP species low (Rillaboom repeats Grass with Whimsicott): always play its best fills too.
for (const sp of KEEP) for (const { tm } of cands.filter(c => has(sp)(c.tm)).slice(0, SMOKE ? 0 : 15)) if (!short.includes(tm)) short.push(tm);
console.log('open-slot fills', total, 'shortlist', short.length, KEEP.map(sp => `with ${sp} ${short.filter(has(sp)).length}`).join(', '));
const S1 = [...US.filter((_, i) => i % 4 === 0), ...AS.filter((_, i) => i % 3 === 0)];
const S1G = [...US.filter((_, i) => i % 4 === 0).map(() => 'Usage'), ...ASn.filter((_, i) => i % 3 === 0)];
await play('s1', short, S1, 1, 2101);
let L = uniq([...rank(short, 's1', S1G).slice(0, 45), ...KEEP.flatMap(sp => rank(short.filter(has(sp)), 's1', S1G).slice(0, 6))]);
await play('s2', L, SEARCH, 1, 2201);
L = rank(L, 's2', SG);

// ---------- 2: set variants (all six) and open-slot swaps around the best ----------
const neighbours = tm => { const o = [];
  for (let i = 0; i < 6; i++) for (const x of [...X.filter(y => y.s.species === tm[i].s.species), ...(i >= CORE.length ? flex : [])]) {
    if (x === tm[i]) continue;
    const t = [...tm]; t[i] = x;
    if (i >= CORE.length && x.s.species !== tm[i].s.species && !fits(t.filter((_, j) => j !== i), x)) continue;
    if (legal(t)) o.push(t);
  } return o; };
const seeds = uniq([...L.slice(0, 3), ...KEEP.flatMap(sp => L.filter(has(sp)).slice(0, 1))]);
let N = uniq(seeds.flatMap(neighbours)).filter(t => !state.res[key(t)]?.s2);
if (N.length > 120) { // keep every set change; fill the rest with the best-covering swaps
  const sameSp = N.filter(t => seeds.some(s => t.every((x, i) => x.s.species === s[i].s.species)));
  N = [...sameSp, ...N.filter(t => !sameSp.includes(t)).sort((a, b) => cover(b).off - cover(a).off)].slice(0, 120);
}
await play('s3', N, SEARCH, 1, 2301);
const sc3 = t => score(t, state.res[key(t)]?.s3 ? 's3' : 's2', SG);
let best = uniq([...L.slice(0, 15), ...N]).sort((a, b) => sc3(b) - sc3(a));
best = uniq([...best.slice(0, 8), ...KEEP.flatMap(sp => best.filter(has(sp)).slice(0, 2)), ...best.filter(t => !KEEP.some(sp => has(sp)(t))).slice(0, 2)]);
await play('s4', best, SEARCH, 4, 2401);
best = rank(best, 's4', SG);

// ---------- 3: validate on opponents the search never saw (Bo1, 4 games each) ----------
const fin = uniq([...best.slice(0, SMOKE ? 2 : 4), ...KEEP.flatMap(sp => best.filter(has(sp)).slice(0, 1)), ...best.filter(t => !KEEP.some(sp => has(sp)(t))).slice(0, 1)]);
const refs = REF.map(f => { const tm = parseTeam(fs.readFileSync(`${root}web/src/teams/${f}.txt`, 'utf8')).map(wrap); tm.label = f; return tm; });
await play('bo1', [...fin, ...refs], VAL, SMOKE ? 1 : 4, 1701, true);

// ---------- report ----------
const pct = x => (100 * x).toFixed(1);
const rows = [...fin, ...refs].filter(tm => state.res[key(tm)]?.bo1).map(tm => {
  const e = state.res[key(tm)].bo1, gm = groupMeans(e.per, VG), games = e.st.games || e.n;
  const fours = Object.entries(e.four).filter(([, v]) => v[0] >= .05 * games).sort((a, b) => b[1][0] - a[1][0]);
  return { tm, e, gm, games, fours, rob: robust(gm), u: e.per.slice(0, UV.length), a: e.per.slice(UV.length) };
}).sort((x, y) => y.rob - x.rob);
const name = r => r.tm.label ?? r.tm.slice(CORE.length).map(x => `${x.s.species} (${x.s.item})`).join(', ');
const sets1 = r => r.tm.slice(0, CORE.length).map(x => `${x.s.item}`).join(', ');
const groups = [...new Set(VG)];
let md = `# Reg M-D Bo1 search: ${CORE.join(', ')} + ${OPEN}\n\nWritten ${new Date().toISOString()} by \`tools/doubles-sim/core.mjs\` (TAG=${TAG}).\n\n`
  + `Fixed: ${CORE.join(', ')} (all sets still tuned). Excluded: ${EXCLUDE.join(', ') || 'none'}. Open slots may repeat a core type only for ${ALLOW.join(', ')}. `
  + `${total} open-slot fills; ${short.length} played. Opponents are the same guessed M-D teams as \`md.mjs\`. Validation: 4 single games against each of `
  + `${UV.length} usage teams and ${AV.length} archetype teams the search never used. Robust = half the mean over groups, half the mean of the four worst groups; `
  + `"All games" is the plain game win rate ± its standard error, the steadier number for close teams.\n\n`
  + `| # | Open slots | Core items | Robust | All games | Usage | Archetypes | Worst groups | Fours ≥5% |\n|---|---|---|---|---|---|---|---|---|\n`
  + rows.map((r, i) => `| ${i + 1} | ${name(r)} | ${r.tm.label ? '' : sets1(r)} | ${pct(r.rob)} | ${pct(mean(r.e.per))} ± ${pct(se(r.e.per))} | ${pct(mean(r.u))} | ${pct(mean(r.a))} | ${Object.entries(r.gm).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([k, v]) => `${k} ${pct(v)}`).join(', ')} | ${r.fours.length} |`).join('\n')
  + `\n\n## By group\n\n| Group | ${rows.map((_, i) => i + 1).join(' | ')} |\n|---|${rows.map(() => '---').join('|')}|\n`
  + groups.map(g => `| ${g} | ${rows.map(r => pct(r.gm[g])).join(' | ')} |`).join('\n') + '\n';
rows.filter(r => !r.tm.label).slice(0, 4).forEach(r => {
  const worst = r.e.per.map((p, k) => [p, k]).sort((a, b) => a[0] - b[0]).slice(0, 5);
  md += `\n## ${name(r)}\n\n\`\`\`\n${exportTeam(r.tm.map(x => x.s))}\`\`\`\n\n`
    + `Per game (${r.games} games): ` + Object.entries(r.e.bring).sort((a, b) => b[1][0] - a[1][0]).map(([k, v]) => `${k}: brought ${pct(v[0] / r.games)}%, led ${pct(v[1] / r.games)}%, won ${pct(v[2] / v[0])}%`).join('; ')
    + `\n\nSelections of four: ${r.fours.map(([k, v]) => `${k} (${pct(v[0] / r.games)}%, won ${pct(v[1] / v[0])}%)`).join('; ')}`
    + `\n\nBest leads: ${Object.entries(r.e.lead).filter(([, v]) => v[0] >= 20).sort((a, b) => b[1][1] / b[1][0] - a[1][1] / a[1][0]).slice(0, 5).map(([k, v]) => `${k} (${pct(v[1] / v[0])}% of ${v[0]})`).join(', ')}`
    + `\n\nHardest opponents:\n\n${worst.map(([p, k]) => `- ${pct(p)}% (${VG[k]}): ${VAL[k].map(s => `${s.species} @ ${s.item}`).join(', ')}`).join('\n')}\n`;
});
md += `\nErrors: ${JSON.stringify(rows.map(r => r.e.st)).replaceAll(root, '')}\n`;
fs.writeFileSync(`${here}results/${SMOKE ? 'smoke-' : ''}CORE-${TAG}.md`, md);
progress('complete', 1, 1);
console.log('DONE'); P.close(); process.exit(0);
