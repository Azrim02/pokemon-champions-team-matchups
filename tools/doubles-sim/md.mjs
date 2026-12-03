// Reg M-D team search around Mega Metagross + Rillaboom, built for an unpredictable field.
// Opponents: guessed M-D usage teams (oppMDS / oppMDV, from md-guess.mjs + opp.mjs) and 17 archetypes, 4 of
// them new to M-D (oppMDArchS / oppMDArchV). Teams are ranked on a robust score: half the mean win rate over
// opponent groups (each archetype, plus "Usage"), half the mean of the four worst groups, so a team with no
// bad matchup beats one that only wins on average. Search on S sets, validate on V sets nothing was chosen on.
// Rules: no repeated type, except that Heatran may share Steel with Metagross (reported separately).
// BO1=1: Bo1 instead. Stages score the game win rate itself, validation plays 4 single games per opponent, and the
// report is results/MD-BO1.md. Games already played in shared stages come from the same checkpoint.
// Bo3 (default): search stages score each opponent by the series win rate p²(3−2p) of the game win rate p; validation
// plays real Bo3 series (ai.cjs series(): the loser of a game counters the winner's last selection).
// Writes results/MD.md. Checkpoints to results/md-state.json, so a stopped run resumes.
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
const SMOKE = !!process.env.SMOKE;
const BO1 = !!process.env.BO1, VS = BO1 ? 'bo1' : 'bo3';
const out = `${here}results/${SMOKE ? 'smoke-' : ''}md-`;
const d = k => json(`${here}data/opp${k}.json`);
const cut = a => (SMOKE ? a.slice(0, 4) : a);
const US = cut(d('MDS')), AS = cut(d('MDArchS')), UV = cut(d('MDV')), AV = cut(d('MDArchV'));
const ASn = d('MDArchS-names'), AVn = d('MDArchV-names');
const SEARCH = [...US, ...AS], SG = [...US.map(() => 'Usage'), ...ASn.slice(0, AS.length)];
const VAL = [...UV, ...AV], VG = [...UV.map(() => 'Usage'), ...AVn.slice(0, AV.length)];
const usage = json(`${here}data/usage-md-guess.json`);
const T = Object.keys(dataset.typechart);

// ---------- sets and type checks ----------
const sets = raw.filter(s => !validateTeam([s], dataset).length);
const wrap = s => {
  const f = dataset.getPokemon(dataset.megaFormeFor(s.species, s.item) ?? s.species);
  const ability = f.isMega ? Object.values(f.abilities)[0] : s.ability;
  const atk = new Set(s.moves.map(m => dataset.getMove(m)).filter(m => m.category !== 'Status').map(m =>
    s.ability === 'Liquid Voice' && m.name === 'Hyper Voice' ? 'Water' : s.ability === 'Pixilate' && m.type === 'Normal' ? 'Fairy' : m.type));
  const all = s.moves.join();
  return { s, types: f.types, def: defensiveProfile(f.types, dataset.typechart, ability), atk: [...atk],
    tw: s.moves.includes('Tailwind'),
    support: s.ability === 'Intimidate' || /Fake Out|Follow Me|Rage Powder|U-turn|Parting Shot|Flip Turn|Volt Switch|Electroweb|Icy Wind|Feint|Encore|Quick Guard/.test(all) };
};
const X = sets.map(wrap);
const thr = usage.pokemon.slice(0, 45).map(p => ({ t: dataset.getPokemon(p.id).types, w: p.usagePct }));
const W = thr.reduce((a, x) => a + x.w, 0);
const isTran = tm => tm.some(x => x.s.species === 'Heatran');
function cover(tm) {
  let holes = 0, stack = 0, off = 0;
  for (const t of T) {
    const weak = tm.filter(x => x.def[t] > 1).length, res = tm.filter(x => x.def[t] < 1).length;
    if (weak && !res) holes++;
    stack += Math.max(0, weak - res) + (weak >= 3 ? 1 : 0);
  }
  for (const o of thr) off += o.w * Math.min(3, tm.filter(x => x.atk.some(a => effectiveness(a, o.t, dataset.typechart) > 1)).length) / 3;
  const types = tm.flatMap(x => x.types);
  const dup = types.length - new Set(types).size - (isTran(tm) ? 1 : 0); // Heatran's Steel is allowed
  return { holes, stack, off: off / W, dup };
}
const legal = tm => {
  const v = cover(tm);
  return v.dup === 0 && v.holes === 0 && v.stack <= 3 && new Set(tm.map(x => x.s.item)).size === 6
    && tm.some(x => x.tw) && tm.slice(2).some(x => x.support) && !validateTeam(tm.map(x => x.s), dataset).length;
};

// ---------- checkpointed evaluation ----------
const CP = `${out}state.json`;
const state = fs.existsSync(CP) ? json(CP) : { res: {} };
const save = () => { fs.writeFileSync(CP + '.tmp', JSON.stringify(state)); fs.renameSync(CP + '.tmp', CP); };
const key = tm => tm.map(x => [x.s.species, x.s.item, x.s.nature, Object.values(x.s.evs).join('/'), x.s.moves.join('-')].join('|')).join(' + ');
const t0 = Date.now(); let played = 0;
const progress = (stage, done, total) => fs.writeFileSync(`${out}progress.json`, JSON.stringify(
  { stage, done, total, gamesThisRun: played, secondsThisRun: Math.round((Date.now() - t0) / 1000), at: new Date().toISOString() }));
async function play(stage, teams, opps, games, seed, detail = false, bo3 = false) {
  if (SMOKE) { games = 1; teams = teams.slice(0, 4).concat(teams.slice(-2)); }
  const SZ = detail ? 2 : 8;
  for (let i = 0; i < teams.length; i += SZ) {
    progress(stage, i, teams.length);
    const todo = teams.slice(i, i + SZ).filter(tm => !(state.res[key(tm)]?.[stage]));
    if (!todo.length) continue;
    const r = await P.evalTeams(todo.map(tm => tm.map(x => x.s)), opps, games, seed, detail, bo3);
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
// Group means for one team: per is aligned with groups (the opponent list the stage used).
const groupMeans = (per, groups, offset = 0) => { const g = {}; per.forEach((p, i) => { const k = groups[offset + i]; (g[k] ??= []).push(p); }); return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, mean(v)])); };
const robust = gm => { const v = Object.values(gm).sort((a, b) => a - b); return .5 * mean(v) + .5 * mean(v.slice(0, 4)); };
// Score of a team over stages that share one opponent list: average the per-opponent results first.
const score = (tm, stages, groups, offset = 0) => {
  const ps = stages.map(s => state.res[key(tm)]?.[s]?.per).filter(Boolean);
  if (!ps.length) return -1;
  const bo3 = p => (BO1 ? p : p * p * (3 - 2 * p)); // a game win rate as a Bo3 series win rate (Bo1: unchanged)
  return robust(groupMeans(ps[0].map((_, i) => bo3(mean(ps.map(p => p[i])))), groups, offset));
};
const rank = (teams, stages, groups, offset) => [...teams].sort((a, b) => score(b, stages, groups, offset) - score(a, stages, groups, offset));
const uniq = teams => [...new Map(teams.map(t => [key(t), t])).values()];

// ---------- 1: structure search ----------
const M = X.filter(x => x.s.species === 'Metagross'), RB = X.filter(x => x.s.species === 'Rillaboom');
const M0 = M[0], R0 = RB[0];
const rest = X.filter(x => !['Metagross', 'Rillaboom'].includes(x.s.species)
  && (x.s.species === 'Heatran' || !x.types.some(t => ['Steel', 'Psychic', 'Grass'].includes(t))));
const one = []; for (const x of rest) if (one.filter(y => y.s.species === x.s.species).length < 2) one.push(x);
const dj = (a, b) => !a.types.some(t => b.types.includes(t)) && a.s.item !== b.s.item;
let cands = [], total = 0;
for (let i = 0; i < one.length; i++) for (let j = i + 1; j < one.length; j++) { if (!dj(one[i], one[j])) continue;
  for (let k = j + 1; k < one.length; k++) { if (!dj(one[i], one[k]) || !dj(one[j], one[k])) continue;
    for (let l = k + 1; l < one.length; l++) { if (!dj(one[i], one[l]) || !dj(one[j], one[l]) || !dj(one[k], one[l])) continue;
      const tm = [M0, R0, one[i], one[j], one[k], one[l]];
      if (!tm.some(x => x.tw) || !tm.slice(2).some(x => x.support)) continue;
      if (tm.slice(2).some(x => x.s.item === M0.s.item || x.s.item === R0.s.item)) continue;
      const v = cover(tm); if (v.holes || v.stack > 3) continue;
      total++; cands.push({ tm, q: v.off * 10 - v.stack * .35 + Math.min(2, tm.slice(2).filter(x => x.support).length) * .15 });
      if (cands.length > 12000) { cands.sort((a, b) => b.q - a.q); cands.length = 6000; } } } }
cands.sort((a, b) => b.q - a.q);
const seen = {}, short = [];
for (const { tm } of cands) {
  const ks = tm.slice(2).map(x => x.s.species), id = '#' + [...ks].sort();
  if (seen[id] || ks.some(s => (seen[s] || 0) >= 60)) continue;
  seen[id] = 1; ks.forEach(s => { seen[s] = (seen[s] || 0) + 1; }); short.push(tm); if (short.length >= 360) break;
}
cands = null;
console.log('type-distinct teams', total, 'shortlist', short.length, 'with Heatran', short.filter(isTran).length);
const third = AS.filter((_, i) => i % 3 === 0), thirdG = ASn.filter((_, i) => i % 3 === 0);
const S1 = [...US.filter((_, i) => i % 4 === 0), ...third], S1G = [...US.filter((_, i) => i % 4 === 0).map(() => 'Usage'), ...thirdG];
await play('s1', short, S1, 1, 1101);
let L = rank(short, ['s1'], S1G).slice(0, 80);
// keep the best Heatran structures in the running
L = uniq([...L, ...rank(short.filter(isTran), ['s1'], S1G).slice(0, 10)]);
await play('s2', L, SEARCH, 1, 1201);
L = rank(L, ['s2'], SG);

// ---------- 2: swaps and set variants around the best structures ----------
const neighbours = (tm, swap) => { const o = [];
  for (let i = 0; i < 6; i++) for (const x of X) {
    const same = x.s.species === tm[i].s.species;
    if ((!same && (i < 2 || !swap)) || x === tm[i]) continue;
    const t = [...tm]; t[i] = x; if (legal(t)) o.push(t);
  } return o; };
const seeds = uniq([...L.slice(0, 4), ...rank(L.filter(isTran), ['s2'], SG).slice(0, 1)]);
let N = uniq(seeds.flatMap(t => neighbours(t, true))).filter(t => !state.res[key(t)]?.s2);
if (N.length > 170) N = N.sort((a, b) => cover(b).off - cover(a).off).slice(0, 170);
await play('s3', N, SEARCH, 1, 1301);
const pool3 = uniq([...L.slice(0, 20), ...N]);
const sc3 = t => score(t, state.res[key(t)]?.s3 ? ['s3'] : ['s2'], SG);
let best = [...pool3].sort((a, b) => sc3(b) - sc3(a)).slice(0, 12);
const bestTran = [...pool3].filter(isTran).sort((a, b) => sc3(b) - sc3(a)).slice(0, 2);
best = uniq([...best, ...bestTran]);
await play('s4', best, SEARCH, 4, 1401);
best = rank(best, ['s4'], SG);
// one more round of single set changes on the top two, then settle
const N2 = uniq(best.slice(0, 2).flatMap(t => neighbours(t, false))).filter(t => !best.some(b => key(b) === key(t)));
await play('s5', N2, SEARCH, 3, 1501);
const top2 = rank(N2, ['s5'], SG).slice(0, 4);
await play('s4', top2, SEARCH, 4, 1401);
best = rank(uniq([...best, ...top2]), ['s4'], SG);

// ---------- 3: validate on opponents the search never saw ----------
const fin = uniq([...best.slice(0, SMOKE ? 3 : 6), ...best.filter(isTran).slice(0, 1), ...best.filter(t => !isTran(t)).slice(0, 1)]);
const saved = ['metagross-whimsicott-tailwind', 'metagross-primarina', 'metagross-salamence-regmd', 'metagross-rillaboom-regmd'].map(f => {
  const tm = parseTeam(fs.readFileSync(`${root}web/src/teams/${f}.txt`, 'utf8')).map(wrap); tm.label = f; return tm; });
if (BO1) await play('bo1', [...fin, ...saved], VAL, SMOKE ? 1 : 4, 1701, true);
else await play('bo3', [...fin, ...saved], VAL, SMOKE ? 1 : 3, 1601, true, true);

// ---------- report ----------
const pct = x => (100 * x).toFixed(1);
const rows = [...fin, ...saved].filter(tm => state.res[key(tm)]?.[VS]).map(tm => {
  const e = state.res[key(tm)][VS], gm = groupMeans(e.per, VG), games = e.st.games || e.n;
  // Flexibility: selections of four used in at least 5% of games, and the share of games the least-brought Pokémon played.
  const fours = Object.entries(e.four).filter(([, v]) => v[0] >= .05 * games).sort((a, b) => b[1][0] - a[1][0]);
  const minBring = Math.min(...tm.map(x => (e.bring[x.s.species]?.[0] ?? 0) / games));
  const u = e.per.slice(0, UV.length), a = e.per.slice(UV.length);
  return { tm, e, gm, u, a, games, fours, minBring, rob: robust(gm), v: cover(tm), sel: tm.label ? null : score(tm, ['s4'], SG) };
}).sort((x, y) => y.rob - x.rob);
const name = r => r.tm.label ?? r.tm.slice(2).map(x => x.s.species).join(', ');
const groups = [...new Set(VG)];
let md = `# Reg M-D search, ${BO1 ? 'Bo1' : 'Bo3'} (Mega Metagross + Rillaboom)\n\nWritten ${new Date().toISOString()} by \`tools/doubles-sim/md.mjs\`.\n\n`
  + `Opponents are guesses: no M-D usage exists yet. Usage teams come from Nov 2026 M-C usage plus hand-written M-D entries (\`md-guess.mjs\`); `
  + `archetypes are 13 M-C styles plus Commander, Heatran Trick Room, Mega Latios/Latias and Regieleki + Choice. `
  + `${total} type-distinct teams; ${short.length} played. Validation: ${BO1 ? `single games (Bo1), 4 against each of` : `Bo3 series (open team sheets; after each game the loser counters the winner's last selection), 3 series against each of`} ${UV.length} usage teams and ${AV.length} archetype teams that the search never used. Win rates are ${BO1 ? 'game' : 'series'} win rates. `
  + `Robust = half the mean over groups, half the mean of the four worst groups. ± is the standard error across opponents.\n\n`
  + `| # | Team (Metagross, Rillaboom +) | Robust | Usage | Archetypes | Worst groups | Fours used ≥5% | Least brought | Heatran |\n|---|---|---|---|---|---|---|---|---|\n`
  + rows.map((r, i) => `| ${i + 1} | ${name(r)} | ${pct(r.rob)} | ${pct(mean(r.u))} ± ${pct(se(r.u))} | ${pct(mean(r.a))} ± ${pct(se(r.a))} | ${Object.entries(r.gm).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([k, v]) => `${k} ${pct(v)}`).join(', ')} | ${r.fours.length} | ${pct(r.minBring)}% | ${isTran(r.tm) ? 'yes' : ''} |`).join('\n')
  + `\n\n## By group\n\n| Group | ${rows.map((_, i) => i + 1).join(' | ')} |\n|---|${rows.map(() => '---').join('|')}|\n`
  + groups.map(g => `| ${g} | ${rows.map(r => pct(r.gm[g])).join(' | ')} |`).join('\n') + '\n';
rows.filter(r => !r.tm.label).slice(0, 4).forEach((r, i) => {
  const worst = r.e.per.map((p, k) => [p, k]).sort((a, b) => a[0] - b[0]).slice(0, 5);
  md += `\n## ${name(r)}\n\n\`\`\`\n${exportTeam(r.tm.map(x => x.s))}\`\`\`\n\n`
    + `Per game (${r.games} games): ` + Object.entries(r.e.bring).sort((a, b) => b[1][0] - a[1][0]).map(([k, v]) => `${k}: brought ${pct(v[0] / r.games)}%, led ${pct(v[1] / r.games)}%, won ${pct(v[2] / v[0])}%`).join('; ')
    + `\n\nSelections of four: ${r.fours.map(([k, v]) => `${k} (${pct(v[0] / r.games)}%, won ${pct(v[1] / v[0])}%)`).join('; ')}`
    + `\n\nBest leads: ${Object.entries(r.e.lead).filter(([, v]) => v[0] >= 20).sort((a, b) => b[1][1] / b[1][0] - a[1][1] / a[1][0]).slice(0, 5).map(([k, v]) => `${k} (${pct(v[1] / v[0])}% of ${v[0]})`).join(', ')}`
    + `\n\nMoves: ${Object.entries(r.e.mv).sort((a, b) => b[1] - a[1]).slice(0, 20).map(x => x.join(' ')).join(', ')}`
    + `\n\nHardest opponents:\n\n${worst.map(([p, k]) => `- ${pct(p)}% (${VG[k]}): ${VAL[k].map(s => `${s.species} @ ${s.item}`).join(', ')}`).join('\n')}\n`;
});
md += `\nErrors: ${JSON.stringify(rows.map(r => r.e.st)).replaceAll(root, '')}\n`; // no home paths in the report
fs.writeFileSync(`${here}results/${SMOKE ? 'smoke-' : ''}MD${BO1 ? '-BO1' : ''}.md`, md);
progress('complete', 1, 1);
console.log('DONE'); P.close(); process.exit(0);
