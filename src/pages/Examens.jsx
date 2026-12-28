import { Link } from 'react-router-dom';
import { EXAMENS, FAMILLES, SUJETS } from '../maths/sujets.js';
import { lire } from '../lib/journal.js';
import { ecrireNote, lireNotes, meilleure } from '../lib/notes.js';

// La liste des 40 examens blancs, avec la meilleure note de l'élève.
export default function Examens({ m, eleve, cle }) {
  const notes = lireNotes(eleve?.id, m.id), faits = EXAMENS.filter((x) => notes[x.id]?.length).length;
  const etat = (x) => {
    const e = notes[x.id], cours = lire(`${cle}-${x.id}`, null);
    if (cours && !cours.fini) return <span className="s-etat"><mark>En cours</mark></span>;
    if (e?.length) return <span className="s-etat"><b>{ecrireNote(meilleure(e))} / 20</b>{e.length > 1 && `, ${e.length} essais`}</span>;
    return <span className="s-etat">{SUJETS[x.id] ? 'À faire' : 'En préparation'}</span>;
  };
  return (
    <>
      <h1>Examens blancs</h1>
      <p>{EXAMENS.length} sujets de {m.bepc / 60} heures, notés sur 20 et corrigés pas à pas. {faits ? `Tu en as fait ${faits}.` : 'Tu peux refaire un sujet autant de fois que tu veux.'}</p>
      {FAMILLES.map(([type, titre, texte]) => (
        <section className="s-examens" key={type}>
          <h2>{titre}</h2><p>{texte}</p>
          <ol className="s-sommaire">{EXAMENS.filter((x) => x.type === type).map((x, i) => {
            const dedans = <><span className="s-rang" aria-hidden="true">{x.numero}</span><strong>{x.t}</strong>{etat(x)}</>;
            return <li key={x.id} style={{ '--i': i }}>{SUJETS[x.id] ? <Link to={`/matiere/${m.id}/examen/${x.id}`}>{dedans}</Link> : <div className="s-attente">{dedans}</div>}</li>;
          })}</ol>
        </section>
      ))}
      <section className="s-epreuve">
        <div><h2>Entraînement libre</h2><p>Un sujet au hasard, toujours différent, ou un examen rapide de {m.duree} minutes.</p></div>
        <Link className="bouton" to={`/matiere/${m.id}/examen/libre`}>S'entraîner</Link>
      </section>
    </>
  );
}
