import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Showdown is pinned to a fixed commit. Its `champions` mod always tracks the *current*
 * regulation, and older regulations move into their own mods (e.g. `championsregmb`), so
 * update this pin on purpose when a new regulation starts.
 */
export const SHOWDOWN = {
  repo: 'https://github.com/smogon/pokemon-showdown.git',
  commit: '3d2b7c4d040a68d4c7790ba594699fa02ccbf070', // master @ 2026-12-02
  dir: path.join(ROOT, 'vendor', 'pokemon-showdown'),
};

export const REGULATION = {
  id: 'M-D',
  // Showdown format ID; the validator uses its ruleset (Flat Rules) to decide legality.
  format: 'gen9championsvgc2026regmd',
  start: '2026-12-02',
  end: '2027-03-03',
};

export const USAGE = {
  baseUrl: 'https://www.smogon.com/stats',
  // Formats that publish M-D stats: gen9championsvgc2026regmd, gen9championsvgc2026regmdbo3
  // (the first M-D month is 2026-12; M-C stats stay under gen9championsvgc2026regmc)
  format: 'gen9championsvgc2026regmd',
  // Rating cutoffs that are published: 0, 1500, 1630, 1760
  cutoff: 1760,
};

export const PATHS = {
  data: path.join(ROOT, 'data'),
  usage: path.join(ROOT, 'data', 'usage'),
  reference: path.join(ROOT, 'data', 'reference'),
};
