import { Link, useParams } from 'react-router-dom';
import { gratuit, matiere, unite } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { useOuvrir } from '../lib/ouverture.js';
import Marques from '../composants/Marques.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Matiere() {
  const m = matiere(useParams().id);
  const { journal, etatMatiere, chapitreOuvert } = useDonnees();
  const ouvrir = useOuvrir();
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const etat = etatMatiere(m.id), mot = unite(m);
  const commences = m.chapitres.filter((c) => journal.some((r) => r.chapitre === c.id)).length;
  const ligne = (c, i, rang) => {
    const der = journal.filter((r) => r.chapitre === c.id).slice(0, 10).map((r) => r.reussi).reverse(), bons = der.filter(Boolean).length;
    const ouvert = chapitreOuvert(c.id);
    return (
      <li key={c.id} style={{ '--i': i }}>
        <Link to={`/chapitre/${c.id}`} className={ouvert ? '' : 'ferme'}>
          <span className="s-rang" aria-hidden="true">{rang}</span>
          <strong>{c.t}</strong>
          {!ouvert ? <span className="s-etat">À débloquer</span>
            : der.length ? <Marques resultats={der} texte={`Derniers résultats : ${bons} sur ${der.length}`} />
              : <span className="s-etat">{gratuit(c.id) && etat !== 'ouverte' ? <mark>Gratuit</mark> : 'Pas commencé'}</span>}
        </Link>
      </li>
    );
  };
  return (
    <>
      <p className="retour"><Link to="/matieres" onClick={ouvrir('/matieres', m.id)}>Matières</Link></p>
      <div className="s-couverture" data-cahier={m.id} style={{ '--c': m.couleur }}>
        <h1>{m.nom}</h1>
        <p>{commences ? `${commences} ${mot}${commences > 1 ? 's' : ''} ${mot === 'leçon' ? 'commencée' : 'commencé'}${commences > 1 ? 's' : ''} sur ${m.chapitres.length}` : `${m.chapitres.length} ${mot}s`}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * commences) / m.chapitres.length}%` }} /></i>
        {etat !== 'ouverte' && <Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>{etat === 'attente' ? 'Suivre mon paiement' : `Tout débloquer pour ${francs(PRIX)}`}</Link>}
      </div>
      <section className="s-epreuve">
        <div>
          <h2>{m.bepc ? 'Examens blancs' : 'Examen blanc'}</h2>
          <p>{m.bepc ? `40 sujets de ${m.bepc / 60} heures : d'après les années passées, mélangés, puis créés par Kodaexam.` : `10 questions en ${m.duree} minutes.`} Note et correction expliquée à la fin.</p>
        </div>
        <Link className={`bouton ${etat === 'ouverte' ? 'principal' : ''}`} to={`/matiere/${m.id}/examen`}>{etat === 'ouverte' ? (m.bepc ? 'Voir les 40 sujets' : 'Faire un examen blanc') : 'Voir l\'examen, à débloquer'}</Link>
      </section>
      {m.programme ? <Programme m={m} ligne={ligne} /> : <><h2>Chapitres</h2><ol className="s-sommaire">{m.chapitres.map((x, i) => ligne(x, i, i + 1))}</ol></>}
    </>
  );
}

// Le programme de l'année : trimestres, chapitres numérotés, puis leçons.
function Programme({ m, ligne }) {
  const tous = m.programme.flatMap((x) => x.chapitres);
  return m.programme.map((x) => (
    <section key={x.t}>
      <h2>{x.t}</h2>
      {x.chapitres.map((c) => {
        const n = tous.indexOf(c) + 1;
        return (
          <div className="s-chapitre" key={c.t}>
            <h3><span>{n}</span>{c.t}</h3>
            {c.lecons.length ? <ol className="s-sommaire">{c.lecons.map((l, i) => ligne(l, n + i, c.lecons.length > 1 ? i + 1 : ''))}</ol> : <p className="s-bientot">Leçons en préparation.</p>}
          </div>
        );
      })}
    </section>
  ));
}
