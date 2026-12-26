import { Link } from 'react-router-dom';
import { francs, PRIX } from '../lib/paiement.js';
import { unite } from '../matieres/liste.js';
import { useDonnees } from '../lib/Donnees.jsx';

// Affiché à la place d'un contenu payant : le cahier est fermé par son élastique.
export default function Verrou({ m, quoi }) {
  const attente = useDonnees().etatMatiere(m.id) === 'attente';
  return (
    <div className="s-verrou">
      <div className="s-ferme" style={{ '--c': m.couleur }} aria-hidden="true"><span>{m.nom}</span></div>
      <div>
        <h2>{attente ? 'Paiement en vérification' : `${quoi} fait partie de la matière complète`}</h2>
        <p>{attente ? `Dès que ton paiement est confirmé, tout s'ouvre en ${m.nom}.` : `Pour ${francs(PRIX)}, tu ouvres les ${m.chapitres.length} ${unite(m)}s de ${m.nom} et les examens blancs corrigés.`}</p>
        <Link className="bouton principal" to={`/debloquer/${m.id}`}>{attente ? 'Suivre mon paiement' : 'Débloquer la matière'}</Link>
      </div>
    </div>
  );
}
