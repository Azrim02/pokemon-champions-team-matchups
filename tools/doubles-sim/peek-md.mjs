// Ranks the teams md.mjs has played so far in one stage, by its robust score with Bo3 series rates.
// Usage: node peek-md.mjs [stage] [count]   (stages: s1 s2 s3 s4 s5 bo3 bo1; BO1=1 scores game win rates)
import fs from 'node:fs';
const here = new URL('./', import.meta.url).pathname;
const [stage = 's1', n = 10] = process.argv.slice(2);
const j = f => JSON.parse(fs.readFileSync(`${here}${f}`));
const st = j('results/md-state.json').res, US = j('data/oppMDS.json'), ASn = j('data/oppMDArchS-names.json');
const G = stage === 's1' ? [...US.filter((_, i) => i % 4 === 0).map(() => 'Usage'), ...ASn.filter((_, i) => i % 3 === 0)]
  : stage === 'bo3' || stage === 'bo1' ? [...j('data/oppMDV.json').map(() => 'Usage'), ...j('data/oppMDArchV-names.json')] : [...US.map(() => 'Usage'), ...ASn];
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const m3 = p => (stage === 'bo3' || stage === 'bo1' || process.env.BO1 ? p : p * p * (3 - 2 * p));
const rows = Object.entries(st).filter(([, e]) => e[stage]).map(([k, e]) => {
  const g = {}; e[stage].per.forEach((p, i) => (g[G[i]] ??= []).push(m3(p)));
  const gm = Object.entries(g).map(([a, v]) => [a, mean(v)]).sort((a, b) => a[1] - b[1]), v = gm.map(x => x[1]);
  return { team: k.split(' + ').map(p => { const [sp, it] = p.split('|'); return `${sp} @ ${it}`; }).slice(2).join(', '),
    rob: .5 * mean(v) + .5 * mean(v.slice(0, 4)), all: e[stage].w / e[stage].n, worst: gm.slice(0, 3).map(([a, b]) => `${a} ${(100 * b).toFixed(0)}`).join(', ') };
}).sort((a, b) => b.rob - a.rob);
console.log(`${stage}: ${rows.length} teams`);
for (const r of rows.slice(0, +n)) console.log(`${(100 * r.rob).toFixed(1)} robust | ${(100 * r.all).toFixed(1)} raw | ${r.team} | worst: ${r.worst}`);
