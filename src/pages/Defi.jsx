import { Suspense, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { matiere, NOMS } from '../matieres/liste.js';
import Serie from '../composants/Serie.jsx';
import Verrou from '../composants/Verrou.jsx';
import { Couverture, Scene } from '../composants/Tissage.jsx';
import { CartePostale, Paysage } from '../composants/Lieu.jsx';
import { LIEUX, lieuDe } from '../lib/voyage.js';
import { DEFI, parcours, repartir, SAUT } from '../lib/parcours.js';
import { useDonnees } from '../lib/Donnees.jsx';

// Le défi qui finit une partie, ou, avec « saut », le test pour commencer directement à cette partie.
export default function Defi({ saut }) {
  const { id, n } = useParams(), m = matiere(id), { journal, memo, etatMatiere, marquer } = useDonnees();
  const [parti, setParti] = useState(false);
  const p = m && parcours(m, journal, memo), partie = p?.parties[n - 1];
  if (!partie || (saut && n < 2)) return <><h1>Défi introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const { questions, justes } = saut ? SAUT : DEFI, retour = `/matiere/${m.id}`, lieu = lieuDe(m, partie.n);
  const lecons = saut ? p.parties.slice(0, n - 1).flatMap((x) => x.lecons) : partie.lecons;
  const compter = (faits) => faits.filter((x) => x.reussi && !(saut && x.aides)).length;
  const finir = (faits) => { if (compter(faits) >= justes) marquer((x) => (saut ? { ...x, sauts: { ...x.sauts, [m.id]: partie.premiere } } : { ...x, defis: [...new Set([...x.defis, partie.defi.cle])] })); };
  const fin = ({ faits, recommencer }) => {
    const bons = compter(faits), gagne = bons >= justes, rates = [...new Set(faits.filter((x) => !x.reussi).map((x) => x.chapitre))], suite = p.parties[n];
    return (
      <section className={`c-bilan ${gagne && !saut ? 'c-carte' : ''}`}>
        {gagne && <Pluie />}
        {gagne && !saut ? <CartePostale id={lieu} matieres={[m]} neuve /> : <Scene theme={m.id} qui={gagne ? 'awa' : 'issa'} pose={gagne ? 'bravo' : 'pense'} humeur={gagne ? 'rit' : 'pense'} />}
        <div>
          <p>{bons} sur {faits.length}{saut ? ' sans aide' : ''}</p>
          <h2>{gagne ? (saut ? 'Tu peux commencer ici' : 'Défi réussi, carte gagnée') : 'Pas encore'}</h2>
          <p>{gagne ? (saut ? `« ${partie.t} » est ouvert, et tout ce qui vient avant aussi.` : suite ? `La partie suivante est ouverte : ${suite.t}.` : `Tu as fini le parcours de ${m.nom}.`)
            : saut ? `Il faut ${justes} réponses justes sans aide. Continue ton parcours, ou réessaie plus tard.` : `Il faut ${justes} réponses justes. Revois ce que tu as raté, puis recommence.`}</p>
          <div className="rang">
            {gagne ? <><Link className="bouton s-jaune" to={retour} state={{ gagne: true }}>Continuer le parcours</Link>{!saut && <Link className="bouton c-clair" to="/tour">Mes cartes</Link>}</> : <><button className="s-jaune" onClick={recommencer}>Recommencer</button><Link className="bouton c-clair" to={retour}>Retour au parcours</Link></>}
          </div>
          {!gagne && !saut && rates.length > 0 && <ul>{rates.map((c) => <li key={c}><Link to={`/chapitre/${c}`}>Revoir : {NOMS[c]}</Link></li>)}</ul>}
        </div>
      </section>
    );
  };
  return (
    <>
      <p className="retour"><Link to={retour}>{m.nom}</Link></p>
      <Couverture m={m} mince><p>{saut ? 'Test pour commencer plus loin' : 'Défi'}</p><h1>{partie.t}</h1></Couverture>
      {etatMatiere(m.id) !== 'ouverte' ? <Verrou m={m} quoi="Le défi" />
        : !saut && partie.defi.etat === 'ferme' ? <><p className="intro">Finis d'abord les leçons de cette partie.</p><Link className="bouton principal" to={retour}>Voir le parcours</Link></>
          : !parti ? (
            <div className="c-regle">
              {!saut && <div className="c-prix"><Paysage id={lieu} /><p>À gagner : la carte postale de <b>{LIEUX[lieu][0]}</b>.</p></div>}
              <h2>{questions} questions, {justes} justes pour passer</h2>
              <p>{saut ? `Les questions viennent de tout ce qui est avant « ${partie.t} ». Une réponse trouvée avec une aide ne compte pas.` : 'Les questions viennent des leçons de cette partie, et souvent des examens du BEPC.'} Prends une feuille et un stylo.</p>
              <button className="principal" onClick={() => { setParti(true); scrollTo(0, 0); }}>Commencer</button>
            </div>
          ) : <Suspense fallback={<p>Chargement…</p>}><Serie m={m} choisir={() => repartir(lecons.map((l) => l.id), questions)} finir={finir} fin={fin} /></Suspense>}
    </>
  );
}

// Une pluie de losanges du pagne, une seule fois.
const Pluie = () => <div className="v-pluie" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, '--d': `${(i * 7) % 10 / 14}s`, '--t': `${1.8 + ((i * 3) % 7) / 6}s`, '--n': `${10 + ((i * 5) % 4) * 4}px`, background: ['#ffb81f', '#cc1a66', '#0a8f4f', '#e2401c', '#4656ff'][i % 5] }} />)}</div>;
