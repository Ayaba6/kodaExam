import { Link } from 'react-router-dom';
import { francs, PRIX } from '../lib/paiement.js';
import { unite } from '../matieres/liste.js';
import Icone from './Icone.jsx';
import Tissage from './Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

// Affiché à la place d'un contenu payant : le tissu de la matière, avec un cadenas.
export default function Verrou({ m, quoi }) {
  const attente = useDonnees().etatMatiere(m.id) === 'attente';
  return (
    <div className="s-verrou">
      <div className="s-ferme" style={{ '--c': m.couleur }} aria-hidden="true"><Tissage theme={m.id} /><Icone nom="cadenas" /></div>
      <div>
        <h2>{attente ? 'Paiement en vérification' : `${quoi} fait partie de la matière complète`}</h2>
        <p>{attente ? `Dès que ton paiement est confirmé, tout s'ouvre en ${m.nom}.` : `Pour ${francs(PRIX)}, tu ouvres les ${m.chapitres.length} ${unite(m)}s de ${m.nom} et les examens blancs corrigés.`}</p>
        <Link className="bouton principal" to={`/debloquer/${m.id}`}>{attente ? 'Suivre mon paiement' : 'Débloquer la matière'}</Link>
      </div>
    </div>
  );
}
