import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MATIERES, unite } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { useOuvrir } from '../lib/ouverture.js';
import { usePlan } from '../lib/monPlan.js';
import { aRefaire, joursAvant, semaine } from '../lib/revision.js';
import Jour from '../composants/Jour.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

const ETATS = { ouverte: 'Débloquée', attente: 'Paiement en vérification', fermee: '1 chapitre gratuit' };
const s = (n) => (n > 1 ? 's' : '');

export default function Matieres() {
  const { eleve, journal, cahier, etatMatiere, chapitreOuvert, rafraichir } = useDonnees();
  const retour = useLocation().state?.ouverture, { reglages, plan } = usePlan();
  useEffect(() => { rafraichir(); }, [rafraichir]);
  return (
    <div className="s-large">
      <div className="s-accueil">
        <h1>{eleve ? `Bonjour ${eleve.prenom}` : 'Bonjour'}</h1>
        <Rebours reglages={reglages} />
      </div>
      <div className="s-bureau">
        <Jour key={eleve?.id} plan={plan} heure={reglages?.heure} />
        <div className="s-cote">
          <Semaine journal={journal} />
          <Cahier cahier={cahier} ouvert={chapitreOuvert} />
        </div>
      </div>
      <h2 className="s-titre">Tes cahiers</h2>
      {!MATIERES.every((m) => etatMatiere(m.id) === 'ouverte') && <p className="intro">Un chapitre de chaque matière est gratuit. Le reste s'ouvre à {francs(PRIX)} par matière.</p>}
      <Etagere eleve={eleve} journal={journal} etatMatiere={etatMatiere} entree={!retour} />
    </div>
  );
}

function Semaine({ journal }) {
  const { jours, suite } = useMemo(() => semaine(journal), [journal]);
  const n = jours.filter((j) => j.fait).length;
  return (
    <section>
      <h2>Ta semaine</h2>
      <ol className="s-semaine" aria-label={`${n} jour${s(n)} de travail cette semaine`}>
        {jours.map((j, i) => <li key={i} aria-hidden="true" className={`${j.fait ? 'fait' : ''} ${j.aujourdhui ? 'jour' : ''}`} style={{ '--i': i }}><span>{'LMMJVSD'[i]}</span><i /></li>)}
      </ol>
      <p>{suite > 1 ? `${suite} jours de suite. Continue.` : suite ? '1 jour travaillé. Reviens demain pour en faire 2.' : 'Un exercice suffit pour cocher la journée.'}</p>
    </section>
  );
}

function Cahier({ cahier, ouvert }) {
  const dues = aRefaire(cahier, ouvert).length, plusTard = cahier.liste.length - dues;
  return (
    <section>
      <h2>Tes erreurs</h2>
      {cahier.liste.length || cahier.reglees ? <>
        <dl className="s-erreurs">
          <div><dt>À refaire</dt><dd className={dues ? 'rouge' : ''}>{dues}</dd></div>
          <div><dt>Plus tard</dt><dd>{plusTard}</dd></div>
          <div><dt>Réglées</dt><dd className="vert">{cahier.reglees}</dd></div>
        </dl>
        {dues > 0 && <Link className="bouton" to="/erreurs">Refaire mes erreurs</Link>}
      </> : <p>Chaque question ratée s'inscrit ici et revient le lendemain, jusqu'à ce que tu la réussisses.</p>}
    </section>
  );
}

// Les jours qui restent, et l'entrée vers le programme de révision.
function Rebours({ reglages }) {
  const n = joursAvant(reglages?.date);
  return n === null || n < 0
    ? <Link className="bouton s-jaune" to="/programme">Faire mon programme jusqu'au BEPC</Link>
    : <Link className="s-jours" to="/programme"><strong>{n}</strong><span>{n ? `jour${s(n)} avant le BEPC` : 'C\'est aujourd\'hui. Courage !'}<small>Voir mon programme</small></span></Link>;
}

function Etagere({ eleve, journal, etatMatiere, entree }) {
  const ouvrir = useOuvrir();
  const faits = useMemo(() => new Set(journal.map((r) => r.chapitre)), [journal]);
  return (
    <ul className={`s-etagere ${entree ? 's-entree' : ''}`}>
      {MATIERES.map((m, i) => {
        const n = m.chapitres.filter((c) => faits.has(c.id)).length;
        return (
          <li key={m.id} style={{ '--i': i }}>
            <Link className="s-cahier" data-cahier={m.id} style={{ '--c': m.couleur }} to={`/matiere/${m.id}`} onClick={ouvrir(`/matiere/${m.id}`, m.id)}>
              <span className="s-etiquette"><strong>{m.nom}</strong><b>{eleve?.prenom ?? '3e'}</b></span>
              <span className="s-bas">
                <span>{ETATS[etatMatiere(m.id)]}</span>
                <span>{n ? `${n} ${unite(m)}${n > 1 ? 's' : ''} sur ${m.chapitres.length}` : `${m.chapitres.length} ${unite(m)}s`}</span>
                <i className="s-jauge"><b style={{ width: `${(100 * n) / m.chapitres.length}%` }} /></i>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
