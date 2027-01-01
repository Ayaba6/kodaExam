import { useMemo, useRef, useState } from 'react';
import { creer, nouvelleGraine } from '../matieres/contenu.js';
import { verifier } from '../maths/verifier.js';
import { Champs, Etapes, Html, Redaction } from './Maths.jsx';
import { AppelerProf, avecProf } from './Prof.jsx';
import Marques from './Marques.jsx';
import Signaler from './Signaler.jsx';
import Icone from './Icone.jsx';
import { ASTUCES } from '../matieres/lots.js';
import { matiereDe } from '../matieres/liste.js';
import { origine } from '../matieres/lieux.js';
import { useLot } from '../lib/lot.js';

// Un exercice avec ses étapes. noter(reussi, aides, graine) est appelé une fois, à la fin.
// Avec « graine », c'est une question précise ; « suite » est alors le bouton de la fin : { texte, action }.
// Après deux erreurs, l'étape suivante s'ouvre toute seule : l'élève ne reste jamais bloqué.
export default function Exercice({ id, noter = () => {}, graine, suite }) {
  useLot(matiereDe(id).id);
  const vus = useRef(new Set());
  const neuf = () => ({ graine: graine ?? nouvelleGraine(id, vus.current), vues: 0, fini: false, valeurs: [], message: '', ton: '', essai: 0, rates: 0, astuce: false });
  const [serie, setSerie] = useState([]);
  const finir = (reussi, aides) => { setSerie((l) => [...l, reussi].slice(-10)); noter(reussi, aides, e.graine); };
  const [e, setE] = useState(neuf);
  // L'astuce de la leçon est le premier indice : elle ne donne pas la réponse et ne compte pas comme une aide.
  const astuce = ASTUCES[id];
  const suiteJuste = serie.length - 1 - serie.lastIndexOf(false);
  const ex = useMemo(() => creer(id, e.graine), [id, e.graine]);

  function valider(evt) {
    evt.preventDefault();
    if (e.fini) return;
    const r = verifier(ex, e.valeurs);
    if (r.etat === 'juste') {
      finir(true, e.vues);
      setE({ ...e, fini: true, vues: ex.s.length, message: suiteJuste >= 2 ? `Juste ! ${suiteJuste + 1} de suite.` : e.vues ? 'Juste !' : 'Juste, et sans aide !', ton: 'oui' });
    } else if (ex.qcm && r.etat === 'faux') {
      // Avec des choix, réessayer reviendrait à deviner : on explique tout de suite.
      finir(false, e.vues);
      setE({ ...e, fini: true, vues: ex.s.length, message: 'Ce n\'est pas ça. Lis bien l\'explication.', ton: 'non' });
    } else {
      const rates = e.rates + (r.etat === 'faux' ? 1 : 0), aide = r.etat === 'faux' && rates % 2 === 0 && e.vues < ex.s.length - 1;
      setE({ ...e, rates, astuce: e.astuce || rates > 0, vues: e.vues + (aide ? 1 : 0), message: aide ? 'Pas encore. Lis cette étape, puis essaie de nouveau.' : r.message, ton: 'non', essai: e.essai + 1 });
    }
  }
  function etape() {
    if (astuce && !e.astuce && !e.vues) return setE({ ...e, astuce: true });
    const vues = e.vues + 1;
    if (vues < ex.s.length) return setE({ ...e, vues });
    finir(false, vues);
    setE({ ...e, vues, fini: true, message: suite ? 'Voici la correction complète. Cette question reviendra demain.' : 'Voici la correction complète. Refais-en un semblable.', ton: '' });
  }
  // L'élève préfère regarder : la correction est donnée, donc l'exercice compte comme non réussi.
  function regarder() {
    finir(false, ex.s.length);
    setE({ ...e, vues: ex.s.length, fini: true, prof: true, message: suite ? 'Regarde bien. Cette question reviendra demain.' : 'Regarde bien. Ensuite, refais-en un semblable.', ton: '' });
  }
  const ou = origine(id, e.graine);
  return (
    <>
    <form className="feuille" onSubmit={valider}>
      {!suite && serie.length > 0 && <p className="s-serie">Cette séance <Marques resultats={serie} texte={`${serie.filter(Boolean).length} sur ${serie.length}`} /></p>}
      <div className="s-page" key={e.graine}>
        <Html de="div" className="enonce" texte={ex.q} />
        <Champs ex={ex} valeurs={e.valeurs} bloque={e.fini} changer={(valeurs) => setE({ ...e, valeurs, message: '' })} />
      </div>
      {e.astuce && !e.fini && <p className="l-indice"><Icone nom="astuce" /><Html texte={astuce} /></p>}
      <div className="rang s-actions">
        {!e.fini && <button className="principal">Vérifier</button>}
        {!e.fini && <button type="button" onClick={etape}>{e.vues ? `Étape suivante (${e.vues} sur ${ex.s.length})` : astuce && !e.astuce ? 'Un indice' : 'Aide-moi, étape par étape'}</button>}
        {!e.fini && avecProf(id) && <button type="button" onClick={regarder}>Voir le prof</button>}
        {!suite && <button type="button" className={e.fini ? 'principal' : ''} onClick={() => setE(neuf())}>{e.fini ? 'Exercice suivant' : 'Passer'}</button>}
        {suite && e.fini && <button type="button" className="principal" onClick={suite.action}>{suite.texte}</button>}
      </div>
      <p className={`message ${e.ton}`} role="status">{e.message && <span key={`${e.graine}-${e.essai}-${e.fini}`}>{e.message}</span>}</p>
      {e.fini && <AppelerProf key={`p${e.graine}`} id={id} ex={ex} direct={e.prof} />}
      <Etapes key={`e${e.graine}`} etapes={ex.s.slice(0, e.vues)} complet={e.vues === ex.s.length} />
      {e.fini && <Redaction ex={ex} />}
    </form>
    <Signaler key={`g${e.graine}`} lieu={ou.lieu} graine={ou.graine} titre={ou.question ? `Question ${ou.question}` : 'Exercice'} enonce={ex.q} />
    </>
  );
}
