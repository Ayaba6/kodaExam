import { Link } from 'react-router-dom';
import { francs, PRIX } from '../lib/paiement.js';
import { unite } from '../matieres/liste.js';
import Icone from './Icone.jsx';
import Tissage from './Tissage.jsx';

// Affiché à la place d'un contenu payant : le tissu de la matière, avec un cadenas.
export default function Verrou({ m, quoi }) {
  return (
    <div className="s-verrou">
      <div className="s-ferme" style={{ '--c': m.couleur }} aria-hidden="true"><Tissage theme={m.id} /><Icone nom="cadenas" /></div>
      <div>
        <h2>{quoi} fait partie de la matière complète</h2>
        <p>Pour {francs(PRIX)}, tu ouvres les {m.chapitres.length} {unite(m)}s de {m.nom} et les examens blancs corrigés.</p>
        <Link className="bouton principal" to={`/debloquer/${m.id}`}>Débloquer la matière</Link>
      </div>
    </div>
  );
}
