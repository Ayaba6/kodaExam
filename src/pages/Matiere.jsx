import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { dureeBepc, gratuit, matiere, unite } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { charger } from '../matieres/lots.js';
import { useOuvrir } from '../lib/ouverture.js';
import Etoiles, { etoiles } from '../composants/Etoiles.jsx';
import { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Matiere() {
  const m = matiere(useParams().id);
  const { journal, etatMatiere, chapitreOuvert } = useDonnees();
  const ouvrir = useOuvrir();
  // On prépare le contenu pendant que l'élève choisit. Sans connexion, la page suivante réessaiera.
  useEffect(() => { if (m) charger(m.id).catch(() => {}); }, [m]);
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const etat = etatMatiere(m.id), mot = unite(m);
  const commences = m.chapitres.filter((c) => journal.some((r) => r.chapitre === c.id)).length;
  const der = (id) => journal.filter((r) => r.chapitre === id).slice(0, 5).map((r) => r.reussi), score = (id) => etoiles(der(id));
  // La leçon conseillée : la première, dans l'ordre de l'année, qui n'a pas encore ses 2 étoiles.
  const suivante = m.chapitres.find((c) => chapitreOuvert(c.id) && score(c.id) < 2), total = m.chapitres.reduce((t, c) => t + score(c.id), 0);
  const ligne = (c, i, rang) => {
    const ouvert = chapitreOuvert(c.id);
    return (
      <li key={c.id} style={{ '--i': i }}>
        <Link to={`/chapitre/${c.id}`} className={ouvert ? '' : 'ferme'}>
          <span className="s-rang" aria-hidden="true">{rang}</span>
          <strong>{c.t}</strong>
          {!ouvert ? <span className="s-etat">À débloquer</span>
            : gratuit(c.id) && etat !== 'ouverte' && !der(c.id).length ? <span className="s-etat"><mark>Gratuit</mark></span> : <Etoiles n={score(c.id)} />}
        </Link>
      </li>
    );
  };
  return (
    <div style={{ '--c': m.couleur }}>
      <p className="retour"><Link to="/matieres" onClick={ouvrir('/matieres', m.id)}>Accueil</Link></p>
      <Couverture m={m} data-cahier={m.id}>
        <h1>{m.nom}</h1>
        <p>{commences ? `${commences} ${mot}${commences > 1 ? 's' : ''} ${mot === 'leçon' ? 'commencée' : 'commencé'}${commences > 1 ? 's' : ''} sur ${m.chapitres.length}` : `${m.chapitres.length} ${mot}s`}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * total) / (3 * m.chapitres.length)}%` }} /></i>
        <p className="s-total">{total} étoile{total > 1 ? 's' : ''} sur {3 * m.chapitres.length}</p>
        {suivante && etat === 'ouverte' && <Link className="bouton s-jaune" to={`/chapitre/${suivante.id}`}>{commences ? 'Continuer' : 'Commencer'} : {suivante.t}</Link>}
        {etat !== 'ouverte' && <Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>{etat === 'attente' ? 'Suivre mon paiement' : `Tout débloquer pour ${francs(PRIX)}`}</Link>}
      </Couverture>
      <section className="s-epreuve">
        <div>
          <h2>{m.bepc ? 'Examens blancs' : 'Examen blanc'}</h2>
          <p>{m.bepc ? `${m.sujets} sujets de ${dureeBepc(m)} : d'après les années passées${m.sujets === 40 ? ', mélangés, puis créés par KodaExam' : ''}.` : `10 questions en ${m.duree} minutes.`} Note et correction expliquée à la fin.</p>
        </div>
        <Link className={`bouton ${etat === 'ouverte' ? 'principal' : ''}`} to={`/matiere/${m.id}/examen`}>{etat === 'ouverte' ? (m.bepc ? `Voir les ${m.sujets} sujets` : 'Faire un examen blanc') : 'Voir l\'examen, à débloquer'}</Link>
      </section>
      {m.programme ? <Programme m={m} ligne={ligne} score={score} ici={suivante?.id} /> : <><h2>Chapitres</h2><ol className="s-sommaire">{m.chapitres.map((x, i) => ligne(x, i, i + 1))}</ol></>}
    </div>
  );
}

// Le programme de l'année : trimestres, chapitres numérotés, puis leçons.
function Programme({ m, ligne, score, ici }) {
  const tous = m.programme.flatMap((x) => x.chapitres);
  return m.programme.map((x, t) => (
    <section key={x.t} data-trimestre={t + 1}>
      <h2>{x.t}</h2>
      {x.chapitres.map((c) => {
        const n = tous.indexOf(c) + 1;
        return (
          <details className="s-chapitre" key={c.t} open={c.lecons.some((l) => l.id === ici)}>
            <summary><span className="s-num">{n}</span><h3>{c.t}</h3><span className="s-compte">{c.lecons.reduce((k, l) => k + score(l.id), 0)}/{3 * c.lecons.length}<b aria-hidden="true">★</b><span className="cache"> étoiles</span></span></summary>
            {c.lecons.length ? <ol className="s-sommaire">{c.lecons.map((l, i) => ligne(l, i, c.lecons.length > 1 ? i + 1 : ''))}</ol> : <p className="s-bientot">Leçons en préparation.</p>}
          </details>
        );
      })}
    </section>
  ));
}
