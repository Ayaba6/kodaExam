import { Suspense, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { creer, nouvelleGraine } from '../matieres/contenu.js';
import { matiereDe, NOMS } from '../matieres/liste.js';
import { BLANCS } from '../matieres/lots.js';
import Exercice from '../composants/Exercice.jsx';
import Marques from '../composants/Marques.jsx';
import Verrou from '../composants/Verrou.jsx';
import { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import { ecrire, lire } from '../lib/journal.js';
import { useLot } from '../lib/lot.js';
import { questionsDe, SERIE } from '../lib/plan.js';

// « Comme au BEPC » : trois questions tirées des examens, sur un seul chapitre.
export default function Entrainement() {
  const { id } = useParams(), m = matiereDe(id), { chapitreOuvert } = useDonnees();
  if (!m) return <><h1>Chapitre introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  return (
    <>
      <p className="retour"><Link to="/matieres">Accueil</Link></p>
      <Couverture m={m} mince><p>Comme au BEPC</p><h1>{NOMS[id]}</h1></Couverture>
      {chapitreOuvert(id) ? <Suspense fallback={<p>Chargement…</p>}><Serie key={id} id={id} m={m} /></Suspense> : <Verrou m={m} quoi="Ce chapitre" />}
    </>
  );
}

function Serie({ id, m }) {
  useLot(m.id);
  const { eleve, ajouter } = useDonnees(), cle = `kodaexam-epreuves-${eleve?.id ?? 'invite'}`;
  // Quand il n'y a pas trois questions d'examen, un exercice du chapitre complète la série.
  const tirer = () => {
    const l = questionsDe(id, BLANCS[m.id], (g) => creer(id, g), lire(cle, {})[id]), vus = new Set(l.map((q) => creer(id, q.graine).q));
    while (l.length < SERIE) l.push({ graine: nouvelleGraine(id, vus), t: 'Exercice du chapitre' });
    return l;
  };
  const [serie, setSerie] = useState(tirer), [i, setI] = useState(0), [faits, setFaits] = useState([]);
  const q = serie[i], bons = faits.filter(Boolean).length;
  const aller = (n) => { setI(n); scrollTo(0, 0); };
  function noter(reussi, aides, graine) {
    const vues = lire(cle, {});
    ecrire(cle, { ...vues, [id]: [...(vues[id] ?? []).filter((g) => g !== graine), graine].slice(-60) });
    setFaits((l) => [...l, reussi]); ajouter([{ chapitre: id, reussi, aides, graine, epreuve: true }]);
  }
  if (!q) return (
    <div className="s-fini">
      <h2>{bons} sur {serie.length}</h2>
      <p><Marques resultats={faits} texte="" /></p>
      <p className="intro">{bons === serie.length ? 'Tu es prêt sur ce chapitre.' : bons ? 'Les questions ratées reviendront demain dans tes erreurs.' : 'Relis le cours, puis recommence. Les questions ratées reviendront demain.'}</p>
      <div className="rang">
        <Link className="bouton principal" to="/matieres">Continuer mon programme</Link>
        <button onClick={() => { setSerie(tirer()); setFaits([]); aller(0); }}>3 autres questions</button>
        <Link className="bouton" to={`/chapitre/${id}`}>Relire le cours</Link>
      </div>
    </div>
  );
  return (
    <>
      <p className="s-rappel">Question {i + 1} sur {serie.length}. <b>{q.t}</b></p>
      <Exercice key={q.graine} id={id} graine={q.graine} noter={noter} suite={{ texte: i + 1 < serie.length ? 'Question suivante' : 'Terminer', action: () => aller(i + 1) }} />
    </>
  );
}
