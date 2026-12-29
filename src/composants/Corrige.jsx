import { Html } from './Maths.jsx';
import { lireCorrige } from '../matieres/corrige.js';
import { ecrireNote } from '../lib/notes.js';

// Le corrigé de la vraie feuille, avec ses numéros : l'élève qui a l'épreuve sous les yeux vérifie ses réponses.
export default function Corrige({ texte }) {
  const { remarques, parties } = lireCorrige(texte);
  return (
    <details className="s-corrige">
      <summary>Tu as la vraie feuille ? Vérifie tes réponses</summary>
      <p>Les numéros sont ceux de la feuille du BEPC. Fais d'abord le sujet, puis compare.</p>
      {remarques.map((r) => <Html de="p" key={r} texte={r} />)}
      {parties.map((p) => (
        <section key={p.titre}>
          <h3>{p.titre} <small>{ecrireNote(p.points)} points</small></h3>
          <dl>{p.lignes.map(([n, r]) => <div key={n}><dt>{n}</dt><Html de="dd" texte={r} /></div>)}</dl>
        </section>
      ))}
    </details>
  );
}
