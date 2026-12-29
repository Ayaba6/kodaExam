import { Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { matiereDe, NOMS } from '../matieres/liste.js';
import Marques from '../composants/Marques.jsx';
import Serie from '../composants/Serie.jsx';
import Verrou from '../composants/Verrou.jsx';
import { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import { SERIE } from '../lib/plan.js';

// « Comme au BEPC » : trois questions tirées des examens, sur un seul chapitre.
export default function Entrainement() {
  const { id } = useParams(), m = matiereDe(id), { chapitreOuvert } = useDonnees();
  if (!m) return <><h1>Chapitre introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const fin = ({ faits, recommencer }) => {
    const bons = faits.filter((x) => x.reussi).length;
    return (
      <div className="s-fini">
        <h2>{bons} sur {faits.length}</h2>
        <p><Marques resultats={faits.map((x) => x.reussi)} texte="" /></p>
        <p className="intro">{bons === faits.length ? 'Tu es prêt sur ce chapitre.' : bons ? 'Les questions ratées reviendront demain dans tes erreurs.' : 'Relis le cours, puis recommence. Les questions ratées reviendront demain.'}</p>
        <div className="rang">
          <Link className="bouton principal" to="/matieres">Continuer mon programme</Link>
          <button onClick={recommencer}>3 autres questions</button>
          <Link className="bouton" to={`/chapitre/${id}`}>Relire le cours</Link>
        </div>
      </div>
    );
  };
  return (
    <>
      <p className="retour"><Link to={`/matiere/${m.id}`}>{m.nom}</Link></p>
      <Couverture m={m} mince><p>Comme au BEPC</p><h1>{NOMS[id]}</h1></Couverture>
      {chapitreOuvert(id) ? <Suspense fallback={<p>Chargement…</p>}><Serie key={id} m={m} choisir={() => Array(SERIE).fill(id)} fin={fin} /></Suspense> : <Verrou m={m} quoi="Ce chapitre" />}
    </>
  );
}
