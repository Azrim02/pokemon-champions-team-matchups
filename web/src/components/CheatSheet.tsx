import type { CheatSheet as Sheet, Dataset, PlayGuide } from '../types';
import { Sprite } from './Sprite';

const pct = (x: number) => `${Math.round(x * 100)}%`;
const range = (p: [number, number]) => `${Math.round(p[0])}–${Math.round(p[1])}%`;
// A hit that KOs even on its lowest roll, one that can KO, and one that can't.
const hitClass = (p: [number, number]) => (p[0] >= 100 ? 'cheat-ok' : p[1] >= 100 ? '' : 'muted');
const threatClass = (p: [number, number]) => (p[0] >= 100 ? 'warn' : p[1] >= 100 ? '' : 'muted');

// Standard Doubles rules worth having in front of you mid-game, picked for the team on the sheet.
function rules(team: Sheet['team']): string[] {
  const holds = (re: RegExp) => team.filter(t => re.test(t.item));
  const has = (ability: string) => team.some(t => t.ability === ability);
  const mega = team.find(t => t.forme !== t.species);
  const r = ['Tailwind doubles your side’s Speed for 4 turns, counting the turn it is used.',
    'Trick Room lasts 5 turns, counting the turn it is used. Using it again ends it early.'];
  if (has('Prankster')) r.push('Prankster gives status moves +1 priority, but a status move aimed at a Dark type fails (Tailwind still works). Fake Out (+3) moves before a Prankster Tailwind.');
  if (has('Grassy Surge')) r.push('Grassy Terrain lasts 5 turns: grounded Pokémon heal 1/16 each turn, Grassy Glide gets +1 priority, and Earthquake does half damage to grounded targets.');
  r.push('Fake Out works only on a Pokémon’s first turn after it comes in. Switching out and back in makes it work again.');
  for (const t of holds(/^Choice /)) r.push(`${t.item} locks ${t.species} into its first move until it switches out.`);
  if (has('Intimidate')) r.push('Intimidate works each time the Pokémon comes in: switch out and back in to use it again.');
  if (mega) r.push(`Only one Mega Evolution per battle: keep it for ${mega.species}.`);
  if (holds(/^Focus Sash$/).length) r.push(`Focus Sash (${holds(/^Focus Sash$/).map(t => t.species).join(', ')}) survives one hit only from full HP.`);
  r.push('Psychic Terrain blocks priority moves (Fake Out, Grassy Glide) against grounded targets.');
  return r;
}

interface Props { guide: PlayGuide; sheet: Sheet; dataset: Dataset }

export function CheatSheet({ guide, sheet, dataset }: Props) {
  const mon = (name: string, size = 26) => <Sprite species={name} dataset={dataset} size={size} />;
  const formeOf = (species: string) => sheet.team.find(t => t.species === species)?.forme ?? species;
  const fastest = sheet.team.map(t => t.speed);
  const print = () => {
    document.body.classList.add('print-cheat');
    window.print();
    document.body.classList.remove('print-cheat');
  };
  return (
    <section className="cheat panel">
      <div className="cheat-head">
        <h2>Tournament cheat sheet</h2>
        <span className="muted small">Reg {guide.regulation ?? 'M-C'}{guide.format ? ` · ${guide.format}` : ''} · open team sheets</span>
        <button type="button" onClick={print}>Print cheat sheet</button>
      </div>

      <div className="scroll">
        <table className="matrix cheat-table">
          <thead><tr><th scope="col">Pokémon</th><th scope="col">Item · ability</th><th scope="col">Speed</th><th scope="col">Tailwind</th><th scope="col">Moves</th><th scope="col">Job</th></tr></thead>
          <tbody>
            {sheet.team.map(t => (
              <tr key={t.species}>
                <th scope="row"><span className="who">{mon(t.forme)}{t.forme}</span></th>
                <td>{t.item} · {t.ability}</td>
                <td className="num">{t.speed}</td>
                <td className="num">{t.tailwind}</td>
                <td className="small">{t.moves.join(' · ')}</td>
                <td className="small">{t.job}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="play-cols">
        <section>
          <h3>At team preview: if you see…</h3>
          <div className="scroll"><table className="matrix cheat-table">
            <thead><tr><th scope="col">Archetype and signs</th><th scope="col">Lead</th><th scope="col">Won</th></tr></thead>
            <tbody>
              {sheet.leads.map(l => (
                <tr key={l.name}>
                  <th scope="row"><strong>{l.name}</strong><div className="muted small">{l.signs}</div></th>
                  <td><span className="play-pair">{l.lead.map(x => <span key={x} className="who">{mon(formeOf(x), 22)}{x}</span>)}</span></td>
                  <td className="num">
                    <span className={l.win >= 0.6 ? 'cheat-ok' : l.win < 0.55 ? 'warn' : ''}>{pct(l.win)}</span>
                    {l.leadWin != null && <div className="muted small">lead {pct(l.leadWin)}/{l.leadGames}</div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
          <p className="muted small">Won: games won against that archetype. Lead: the AI's best lead there, as games won / games played (small samples).</p>
        </section>

        <section>
          <h3>Likely threats</h3>
          <div className="scroll"><table className="matrix cheat-table">
            <thead><tr><th scope="col">Threat</th><th scope="col">Speed</th><th scope="col">Your best hit</th><th scope="col">Its best hit on you</th></tr></thead>
            <tbody>
              {sheet.threats.map(t => {
                const faster = fastest.filter(s => s > t.speed).length;
                return (
                  <tr key={t.species + t.item}>
                    <th scope="row"><span className="who">{mon(t.species, 22)}{t.species}</span><div className="muted small">{t.item}</div></th>
                    <td className="num">{t.speed}<div className="muted small">{faster}/6 faster</div></td>
                    <td>{t.ourBest && <><span className={hitClass(t.ourBest.percent)}>{range(t.ourBest.percent)}</span><div className="muted small">{t.ourBest.mon} {t.ourBest.move}</div></>}</td>
                    <td>{t.theirBest && <><span className={threatClass(t.theirBest.percent)}>{range(t.theirBest.percent)}</span><div className="muted small">{t.theirBest.move} → {t.theirBest.target}</div></>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
          <p className="muted small">{sheet.note} “n/6 faster”: how many of your Pokémon outspeed it without Tailwind.</p>
        </section>
      </div>

      <div className="play-cols">
        <section>
          <h3>Turn 1 and the plan</h3>
          <ol className="play-text">{guide.plan.map(x => <li key={x}>{x}</li>)}</ol>
        </section>
        <section>
          <h3>Watch out for</h3>
          <ul className="play-text">{guide.cautions.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Rules to remember</h3>
          <ul className="play-text small">{rules(sheet.team).map(x => <li key={x}>{x}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}
