import { Link, useParams } from 'react-router-dom';
import { gratuit, matiere } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { useOuvrir } from '../lib/ouverture.js';
import Marques from '../composants/Marques.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Matiere() {
  const m = matiere(useParams().id);
  const { journal, etatMatiere, chapitreOuvert } = useDonnees();
  const ouvrir = useOuvrir();
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const etat = etatMatiere(m.id);
  const commences = m.chapitres.filter((c) => journal.some((r) => r.chapitre === c.id)).length;
  return (
    <>
      <p className="retour"><Link to="/matieres" onClick={ouvrir('/matieres', m.id)}>Matières</Link></p>
      <div className="s-couverture" data-cahier={m.id} style={{ '--c': m.couleur }}>
        <h1>{m.nom}</h1>
        <p>{commences ? `${commences} chapitre${commences > 1 ? 's' : ''} commencé${commences > 1 ? 's' : ''} sur ${m.chapitres.length}` : `${m.chapitres.length} chapitres`}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * commences) / m.chapitres.length}%` }} /></i>
        {etat !== 'ouverte' && <Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>{etat === 'attente' ? 'Suivre mon paiement' : `Tout débloquer pour ${francs(PRIX)}`}</Link>}
      </div>
      <section className="s-epreuve">
        <div>
          <h2>Examen blanc</h2>
          <p>{m.bepc ? `Un sujet de ${m.bepc / 60} heures comme au BEPC, ou un examen rapide de ${m.duree} minutes.` : `10 questions en ${m.duree} minutes.`} Note et correction expliquée à la fin.</p>
        </div>
        <Link className={`bouton ${etat === 'ouverte' ? 'principal' : ''}`} to={`/matiere/${m.id}/examen`}>{etat === 'ouverte' ? 'Faire un examen blanc' : 'Voir l\'examen, à débloquer'}</Link>
      </section>
      <h2>Chapitres</h2>
      <ol className="s-sommaire">
        {m.chapitres.map((c, i) => {
          const der = journal.filter((r) => r.chapitre === c.id).slice(0, 10).map((r) => r.reussi).reverse(), bons = der.filter(Boolean).length;
          const ouvert = chapitreOuvert(c.id);
          return (
            <li key={c.id} style={{ '--i': i }}>
              <Link to={`/chapitre/${c.id}`} className={ouvert ? '' : 'ferme'}>
                <span className="s-rang" aria-hidden="true">{i + 1}</span>
                <strong>{c.t}</strong>
                {!ouvert ? <span className="s-etat">À débloquer</span>
                  : der.length ? <Marques resultats={der} texte={`Derniers résultats : ${bons} sur ${der.length}`} />
                    : <span className="s-etat">{gratuit(c.id) && etat !== 'ouverte' ? <mark>Gratuit</mark> : 'Pas commencé'}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
