import { useState } from 'react';
import { creer, nouvelleGraine } from '../matieres/contenu.js';
import { BLANCS } from '../matieres/lots.js';
import Exercice from './Exercice.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import { ecrire, lire } from '../lib/journal.js';
import { useLot } from '../lib/lot.js';
import { questionsDe } from '../lib/plan.js';

// Une série de questions d'examen, l'une après l'autre. choisir() rend la liste des leçons, une par question.
// Quand une leçon n'a plus de question d'examen, un exercice du chapitre complète la série.
// finir(faits) est appelé une fois, puis fin({ faits, recommencer }) dessine la dernière page.
export default function Serie({ m, choisir, fin, finir = () => {} }) {
  useLot(m.id);
  const { eleve, ajouter } = useDonnees(), cle = `kodaexam-epreuves-${eleve?.id ?? 'invite'}`;
  const tirer = () => {
    const vues = lire(cle, {}), reserve = {}, vus = {};
    return choisir().map((id) => {
      reserve[id] ??= questionsDe(id, BLANCS[m.id], (g) => creer(id, g), vues[id]);
      vus[id] ??= new Set(reserve[id].map((q) => creer(id, q.graine).q));
      return { id, ...(reserve[id].shift() ?? { graine: nouvelleGraine(id, vus[id]), t: 'Exercice du chapitre' }) };
    });
  };
  const [serie, setSerie] = useState(tirer), [i, setI] = useState(0), [faits, setFaits] = useState([]);
  const q = serie[i];
  const aller = (n) => { setI(n); scrollTo(0, 0); };
  function noter(reussi, aides, graine) {
    const vues = lire(cle, {});
    ecrire(cle, { ...vues, [q.id]: [...(vues[q.id] ?? []).filter((g) => g !== graine), graine].slice(-60) });
    setFaits((l) => [...l, { chapitre: q.id, reussi, aides }]); ajouter([{ chapitre: q.id, reussi, aides, graine, epreuve: true }]);
  }
  if (!q) return fin({ faits, recommencer: () => { setSerie(tirer()); setFaits([]); aller(0); } });
  return (
    <>
      <div className="c-avance" role="img" aria-label={`Question ${i + 1} sur ${serie.length}`}>{serie.map((x, k) => <i key={k} className={faits[k] ? (faits[k].reussi ? 'oui' : 'non') : k === i ? 'ici' : ''} />)}</div>
      <p className="s-rappel">Question {i + 1} sur {serie.length}. <b>{q.t}</b></p>
      <Exercice key={`${i}-${q.graine}`} id={q.id} graine={q.graine} noter={noter} suite={{ texte: i + 1 < serie.length ? 'Question suivante' : 'Terminer', action: () => { if (i + 1 === serie.length) finir(faits); aller(i + 1); } }} />
    </>
  );
}
