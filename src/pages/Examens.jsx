import { Link, NavLink } from 'react-router-dom';
import { BLANCS } from '../matieres/examens.js';
import { dureeBepc, MATIERES } from '../matieres/liste.js';
import { lire } from '../lib/journal.js';
import { ecrireNote, lireNotes, meilleure } from '../lib/notes.js';

// La liste des examens blancs, avec la meilleure note de l'élève.
export default function Examens({ m, eleve, cle }) {
  const { EXAMENS, FAMILLES, SUJETS } = BLANCS[m.id], prets = EXAMENS.filter((x) => SUJETS[x.id]).length;
  const notes = lireNotes(eleve?.id, m.id), faits = EXAMENS.filter((x) => notes[x.id]?.length).length;
  const etat = (x) => {
    const e = notes[x.id], cours = lire(`${cle}-${x.id}`, null);
    if (cours && !cours.fini) return <span className="s-etat"><mark>En cours</mark></span>;
    if (e?.length) return <span className="s-etat"><b>{ecrireNote(meilleure(e))} / 20</b>{e.length > 1 && `, ${e.length} essais`}</span>;
    return <span className="s-etat">{SUJETS[x.id] ? 'À faire' : 'En préparation'}</span>;
  };
  return (
    <div style={{ '--c': m.couleur }}>
      <h1>Examens blancs</h1>
      <nav className="s-bascule" aria-label="Matière des examens">{MATIERES.filter((x) => x.bepc).map((x) => <NavLink key={x.id} to={`/matiere/${x.id}/examen`}>{x.nom}</NavLink>)}</nav>
      <p>{prets} sujets de {dureeBepc(m)}, notés sur 20 et corrigés pas à pas. {prets < EXAMENS.length && 'Les autres arrivent bientôt. '}{faits ? `Tu en as fait ${faits}.` : 'Tu peux refaire un sujet autant de fois que tu veux.'}</p>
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
        <div><h2>Entraînement libre</h2><p>{m.auHasard ? `Un sujet au hasard, toujours différent, ou un examen rapide de ${m.duree} minutes.` : `Un examen rapide de ${m.duree} minutes, toujours différent.`}</p></div>
        <Link className="bouton" to={`/matiere/${m.id}/examen/libre`}>S'entraîner</Link>
      </section>
    </div>
  );
}
