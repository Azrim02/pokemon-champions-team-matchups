// Shapes of the data the shared modules in src/ produce and consume (see src/README.md).

export type StatId = 'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe';
export type Stats = Record<StatId, number>;

export interface SetState {
  boosts?: Partial<Stats>;
  status?: string;
  curHPPct?: number;
  abilityOn?: boolean;
  mega?: boolean;
  /** Overrides the side's alliesFainted for this set */
  alliesFainted?: number;
}

export interface SetUsage {
  seenAs: string;
  usagePct: number;
  itemPct: number | null;
  abilityPct: number | null;
  /** The ability it battles with (a Mega's own ability), which may differ from `ability` */
  battleAbility: string;
  battleAbilityPct: number | null;
  spreadPct: number | null;
  movePcts: number[];
}

export interface PokemonSet {
  name: string;
  species: string;
  item: string;
  ability: string;
  nature: string;
  gender: string;
  evs: Stats;
  moves: string[];
  state?: SetState;
  usage?: SetUsage;
}

export interface SideConditions {
  isTailwind?: boolean;
  isReflect?: boolean;
  isLightScreen?: boolean;
  isAuroraVeil?: boolean;
  isHelpingHand?: boolean;
  isFriendGuard?: boolean;
  /** Fainted Pokémon on this side: powers up Last Respects and Supreme Overlord */
  alliesFainted?: number;
}

export interface Conditions {
  gameType?: 'Doubles' | 'Singles';
  weather?: string;
  terrain?: string;
  isGravity?: boolean;
  /** Pairings involving a weather setter use the setter's weather (src/weather.js) instead of `weather` */
  autoWeather?: boolean;
  mySide?: SideConditions;
  oppSide?: SideConditions;
}

export interface MoveCalc {
  move: string;
  type: string;
  category: 'Physical' | 'Special' | 'Status';
  basePower: number;
  damage: [number, number] | null;
  percent: [number, number] | null;
  rolls: number[];
  koChance: string;
  desc: string;
  /** Only for moves that scale with fainted allies: the count used for this calc */
  alliesFainted?: number;
  /** Only for moves that scale with fainted allies: the damage at 0 to 3 of them */
  byFaints?: { alliesFainted: number; percent: [number, number] | null; koChance: string }[];
}

export interface Species {
  id: string;
  name: string;
  num: number;
  baseSpecies: string;
  forme: string | null;
  types: string[];
  baseStats: Stats;
  abilities: Record<string, string>;
  isMega: boolean;
  battleOnly: string | string[] | null;
}

export interface Item { id: string; name: string; category?: string }
export interface Move { id: string; name: string; type: string; category: string }

export type TypeChart = Record<string, Record<string, number>>;

export interface DexJson {
  pokemon: Species[];
  items: Item[];
  moves: Move[];
  abilities: { name: string }[];
  learnsets: Record<string, string[]>;
  typechart: TypeChart;
}

export interface Meta {
  regulation: { id: string; format: string; start: string; end: string };
  showdownFormat: string;
  showdownCommit: string;
}

export interface Dataset {
  raw: DexJson;
  typechart: TypeChart;
  types: string[];
  getPokemon(name: string): Species | null;
  getItem(name: string): Item | null;
  getMove(name: string): Move | null;
  getAbility(name: string): { name: string } | null;
  canLearn(species: string, move: string): boolean;
  megaFormeFor(species: string, item: string): string | null;
}

export interface Pct { id: string; pct: number }
export interface UsageEntry {
  id: string;
  name: string;
  usagePct: number;
  rawCount: number;
  abilities: Pct[];
  items: Pct[];
  moves: Pct[];
  spreads: { spread: string; pct: number }[];
  teammates: string[];
  checksAndCounters: { id: string; score: number; sd: number; n: number }[];
}

export interface UsageSummary {
  source: string;
  month: string;
  format: string;
  cutoff: number;
  battles: number;
  pokemon: UsageEntry[];
}

export interface Threat { species: string; usagePct: number; sets: PokemonSet[] }

export interface DefenseMatrix {
  members: string[];
  rows: { type: string; multipliers: number[]; weak: number; resist: number; immune: number }[];
}

/** Members are indexes into DefenseMatrix.members. */
export interface DefensiveCore { members: number[]; holes: { member: number; type: string }[] }
export interface DefensiveCores {
  weaknesses: string[][];
  links: { of: number; by: number; types: string[] }[];
  cores: DefensiveCore[];
}

export interface CoverageCell { attacker: string; defender: string; best: number | null; move: string | null }

/** Written by tools/doubles-sim/guide.mjs. Rates are 0 to 1. */
export interface PlayGuide {
  id: string;
  /** Regulation the games were played in; missing means M-C (the guides written before M-D). */
  regulation?: string;
  /** Bo1: win rates are per game. Bo3: overall and archetype win rates are series win rates. */
  format?: 'Bo1' | 'Bo3';
  species: string[];
  games: number;
  opponents: number;
  overall: Record<'usage' | 'archetypes', { win: number; se: number }>;
  sets: { species: string; item: string; moves: string[] }[];
  plan: string[];
  cautions: string[];
  mons: { species: string; role: string; brought: number; led: number; won: number; moves: { move: string; share: number }[] }[];
  leads: { pair: string[]; games: number; win: number }[];
  fours: { lead: string[]; back: string[]; games: number; win: number }[];
  turn1: { mon: string; move: string; games: number }[];
  archetypes: { name: string; win: number; games: number; leads: { pair: string[]; games: number; win: number }[]; note: string }[];
  hardest: { win: number; team: string[] }[];
  sample: { kind: string; opponent: string[]; turns: { turn: number; steps: string[] }[] } | null;
  /** Tournament cheat sheet, added by tools/doubles-sim/cheat.mjs. */
  cheat?: CheatSheet;
}

export interface CheatHit { move: string; percent: [number, number]; ko: string }
export interface CheatSheet {
  note: string;
  team: { species: string; forme: string; item: string; ability: string; speed: number; tailwind: number; moves: string[]; job: string }[];
  leads: { name: string; signs: string; win: number; lead: string[]; leadWin: number | null; leadGames: number }[];
  threats: { species: string; item: string; speed: number; ourBest: (CheatHit & { mon: string }) | null; theirBest: (CheatHit & { target: string }) | null }[];
}

// Worker protocol

export interface CalcRequest {
  type: 'calc';
  id: number;
  myTeam: PokemonSet[];
  opponents: PokemonSet[];
  conditions: Conditions;
}

export interface Pairing {
  myMoves: MoveCalc[];
  theirMoves: MoveCalc[];
  /** Set when "weather from setters" gave this pairing a weather other than the field's */
  setterWeather?: string;
  error?: string;
}

export interface CalcResult {
  /** grid[i][j]: my team member i against opponent j */
  grid: Pairing[][];
  /** Final Speed of each set, or null if it couldn't be calc'd */
  mySpeeds: (number | null)[];
  oppSpeeds: (number | null)[];
}

export type WorkerRequest = { type: 'init'; dex: DexJson } | CalcRequest;
export type WorkerResponse =
  | { type: 'ready' }
  | ({ type: 'result'; id: number } & CalcResult)
  | { type: 'error'; id: number; message: string };
