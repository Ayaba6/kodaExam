import { Link } from 'react-router-dom';
import { Html } from './Maths.jsx';
import { NOMS } from '../matieres/liste.js';
import { ecrireNote } from '../lib/notes.js';

// La rédaction corrigée : le plan, un exemple, puis la grille que l'élève remplit. etat : { sujet, notes }.
export default function Grille({ ex, etat = {}, choisir }) {
  const seul = ex.sujets.length === 1, n = seul ? 0 : etat.sujet, x = ex.sujets[n], notes = etat.notes ?? {};
  const total = Object.values(notes).reduce((t, p) => t + p, 0), reste = x ? x.grille.filter((_, k) => notes[k] === undefined).length : 0;
  const noter = (k, p) => { const suite = { ...notes, [k]: p }; choisir({ sujet: n, notes: suite }, x.grille.every((_, i) => suite[i] !== undefined) ? Object.values(suite).reduce((t, v) => t + v, 0) : undefined); };
  return (
    <>
      {!seul && <fieldset className="s-senoter"><legend>Quel sujet as-tu traité ?</legend><div className="rang">{ex.sujets.map((s, i) => <button type="button" key={s.titre} aria-pressed={n === i} onClick={() => n !== i && choisir({ sujet: i, notes: {} }, undefined)}>Sujet {i + 1} : {s.titre}</button>)}</div></fieldset>}
      {x && <>
        <div className="e-redaction"><strong>Le plan</strong><ol>{x.plan.map((t) => <Html de="li" key={t} texte={t} />)}</ol><p>Pour t'aider : <Link to={`/chapitre/${x.chapitre}`}>{NOMS[x.chapitre]}</Link></p></div>
        <details className="e-redaction"><summary>Lire un exemple de copie</summary>{x.modele.map((t) => <Html de="p" key={t} texte={t} />)}</details>
        <fieldset className="s-senoter">
          <legend>Relis ta copie et donne-toi tes points</legend>
          {x.grille.map(([nom, max, aide], k) => (
            <div className="s-critere" key={nom}>
              <p><b>{nom}</b><br /><small>{aide}</small></p>
              <div className="rang">{[[max, 'Oui'], [max / 2, 'En partie'], [0, 'Non']].map(([p, t]) => <button type="button" key={t} aria-pressed={notes[k] === p} aria-label={`${nom} : ${t}, ${ecrireNote(p)} sur ${max}`} onClick={() => noter(k, p)}>{t} : {ecrireNote(p)}</button>)}</div>
            </div>
          ))}
          <p role="status"><b>{reste ? `Encore ${reste} ligne${reste > 1 ? 's' : ''} à noter.` : `Ta note : ${ecrireNote(total)} sur ${ex.points}`}</b></p>
        </fieldset>
      </>}
    </>
  );
}
