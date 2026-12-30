import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { matiere, MATIERES, NOMS, unite } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { useOuvrir } from '../lib/ouverture.js';
import { usePlan } from '../lib/monPlan.js';
import { aRefaire, joursAvant, semaine } from '../lib/revision.js';
import { Taches, useJour } from '../composants/Jour.jsx';
import Tissage, { Scene } from '../composants/Tissage.jsx';
import Icone from '../composants/Icone.jsx';
import { ESSAI, useDonnees } from '../lib/Donnees.jsx';
import { LIEUX, lieuDe, voyage } from '../lib/voyage.js';
import CarteFaso from '../composants/CarteFaso.jsx';

const s = (n) => (n > 1 ? 's' : '');
const enDate = (jour, options) => new Date(jour).toLocaleDateString('fr-FR', options);

// L'accueil de l'élève. Dans l'ordre : quoi faire maintenant, la suite du jour, les matières, puis où il en est.
export default function Matieres() {
  const { eleve, journal, memo, cahier, etatMatiere, chapitreOuvert, rafraichir } = useDonnees();
  const retour = useLocation().state?.ouverture, { reglages, plan } = usePlan();
  const restants = joursAvant(reglages?.date), aPlan = restants !== null && restants >= 0;
  const tour = useMemo(() => voyage(journal, memo), [journal, memo]);
  useEffect(() => { rafraichir(); }, [rafraichir]);
  return (
    <div className="s-large">
      <div className="db-tete">
        <div><h1>{eleve ? `Bonjour ${eleve.prenom}` : 'Bonjour'}</h1><p>{enDate(Date.now(), { weekday: 'long', day: 'numeric', month: 'long' })}</p></div>
        {aPlan && <Link className="db-rebours" to="/programme"><strong>{restants || 'Jour J'}</strong><span>{restants ? `jour${s(restants)} avant le BEPC` : 'Courage !'}</span></Link>}
      </div>
      <div className="db-grille">
        <div>
          <Aujourdhui key={eleve?.id} plan={plan} aPlan={aPlan} debut={!journal.length} />
          <h2>Tes matières</h2>
          {ESSAI ? <p className="db-note">Période d'essai : toutes les matières sont ouvertes.</p>
            : !MATIERES.every((m) => etatMatiere(m.id) === 'ouverte') && <p className="db-note">Un chapitre de chaque matière est gratuit. Le reste s'ouvre à {francs(PRIX)} par matière. <Link to="/code">J'ai un code</Link></p>}
          <Etagere chemins={tour.chemins} etatMatiere={etatMatiere} entree={!retour} />
        </div>
        <div className="db-cote">
          {aPlan ? plan && <Avenir plan={plan} /> : journal.length > 0 && <Invitation />}
          <Link className="db-tour" to="/tour"><CarteFaso cartes={tour.cartes} /><span><strong>Mon Tour du Faso</strong>{tour.gagnees ? `${tour.gagnees} carte${s(tour.gagnees)} postale${s(tour.gagnees)} sur ${tour.cartes.length}` : 'Gagne un défi, reçois une carte postale'}</span><Icone nom="avant" /></Link>
          <Link className="i-lien" to="/inviter"><Icone nom="amis" /><span><strong>Invite 5 amis</strong>Gagne une matière</span><Icone nom="avant" /></Link>
          <Semaine journal={journal} />
          <Cahier cahier={cahier} ouvert={chapitreOuvert} />
        </div>
      </div>
    </div>
  );
}

// Une seule chose à faire, en grand. Le reste de la journée vient dessous, en liste.
function Aujourdhui({ plan, aPlan, debut }) {
  const { aujourdhui, taches, finies, prochaine: t, heure } = useJour(plan);
  if (!aPlan && debut) return (
    <>
      <section className="db-main"><div>
        <p>Pour bien commencer</p>
        <h2>Quand <span className="db-uni">passes-tu</span> le BEPC ?</h2>
        <p>Donne la date. KodaExam te dit quoi réviser chaque jour, jusqu'à l'examen.</p>
        <Link className="bouton s-jaune" to="/programme">Tracer ma route</Link></div><Scene pose="explique" qui="prof" />
      </section>
      <h2>Ou commence tout de suite</h2>
      <Taches taches={taches} />
    </>
  );
  const suite = taches.filter((x) => x !== t && !x.fini), faites = taches.filter((x) => x.fini);
  return (
    <>
      <section className="db-main"><div>
        {taches.length > 0 && <div className="db-pas"><span>{finies} fait{s(finies)} sur {taches.length} aujourd'hui</span><i aria-hidden="true">{taches.map((x, i) => <b key={x.id} className={i < finies ? 'oui' : ''} />)}</i></div>}
        {t ? <>
          <p>{[t.m?.nom, t.action].filter(Boolean).join(' · ')}</p>
          <h2>{t.titre}</h2>
          <p>{t.detail}{t.duree ? ` Durée : ${t.duree}.` : t.enCours ? ` Tu en as déjà fait ${t.enCours}.` : ''}</p>
          <Link className="bouton s-jaune" to={t.lien} state={t.etat}>{t.fait ? 'Continuer' : finies || !heure ? 'Commencer' : `Commencer, prévu à ${heure}`}</Link>
        </> : taches.length ? <>
          <h2>C'est fini pour aujourd'hui</h2>
          <p>{aujourdhui?.type === 'veille' ? 'Demain, c\'est le BEPC. Prépare tes affaires et couche-toi tôt.' : 'Bravo. Repose-toi, la suite t\'attend demain.'}</p>
          <Link className="bouton s-jaune" to="/bilan">Voir mon bilan</Link>
        </> : <>
          <h2>{aujourdhui?.type === 'repos' ? 'Aujourd\'hui, repos' : 'Rien de prévu aujourd\'hui'}</h2>
          <p>Si tu as envie de travailler, ouvre une matière.</p>
        </>}</div>
        <Scene theme={t?.m?.id} qui={t?.type === 'blanc' ? 'issa' : 'awa'} pose={t ? 'montre' : taches.length ? 'bravo' : 'repos'} humeur={t || !taches.length ? 'content' : 'rit'} />
      </section>
      {(suite.length > 0 || (t && faites.length > 0)) && <><h2>{suite.length ? 'Ensuite' : 'Déjà fait'}</h2><Taches taches={[...suite, ...faites]} /></>}
    </>
  );
}

const Invitation = () => (
  <section className="db-invite">
    <h2>Ma route vers la réussite</h2>
    <p>Donne la date de l'examen. L'appli te dit quoi réviser chaque jour.</p>
    <Link className="bouton principal" to="/programme">Tracer ma route</Link>
  </section>
);

const contenu = (j) => (j.type === 'repos' ? 'Repos' : j.examen ? `Examen blanc de ${matiere(j.examen.matiere).nom.toLowerCase()}`
  : j.seances.slice(0, 2).map((x) => NOMS[x.chapitre]).join(', ') + (j.seances.length > 2 ? ` et ${j.seances.length - 2} autre${s(j.seances.length - 2)}` : ''));

function Avenir({ plan }) {
  const demain = plan.jours[1], examen = plan.jours.slice(1).find((j) => j.examen), part = Math.round((100 * plan.finis) / plan.chapitres);
  return (
    <section>
      <h2>Vers le BEPC</h2>
      <div className="db-avance"><span><b>{plan.finis}</b> chapitre{s(plan.finis)} fini{s(plan.finis)} sur {plan.chapitres}</span><i><b style={{ width: `${part}%` }} /></i></div>
      <dl className="db-dates">
        {demain && <div><dt>Demain</dt><dd>{contenu(demain)}</dd></div>}
        {examen && examen !== demain && <div><dt>{enDate(`${examen.jour}T12:00`, { weekday: 'long', day: 'numeric', month: 'long' })}</dt><dd>{contenu(examen)}</dd></div>}
      </dl>
      <Link className="db-lien" to="/programme">Voir ma route</Link>
    </section>
  );
}

function Semaine({ journal }) {
  const { jours, suite } = useMemo(() => semaine(journal), [journal]);
  const n = jours.filter((j) => j.fait).length;
  return (
    <section>
      <h2>Ta semaine</h2>
      <ol className="db-semaine" aria-label={`${n} jour${s(n)} de travail cette semaine`}>
        {jours.map((j, i) => <li key={i} aria-hidden="true" className={`${j.fait ? 'fait' : ''} ${j.aujourdhui ? 'jour' : ''}`}><i />{'LMMJVSD'[i]}</li>)}
      </ol>
      <p>{suite > 1 ? `${suite} jours de suite. Continue.` : suite ? '1 jour travaillé. Reviens demain pour en faire 2.' : 'Un exercice suffit pour cocher la journée.'}</p>
    </section>
  );
}

function Cahier({ cahier, ouvert }) {
  const dues = aRefaire(cahier, ouvert).length, plusTard = cahier.liste.length - dues;
  if (!cahier.liste.length && !cahier.reglees) return null;
  return (
    <section>
      <h2>Tes erreurs</h2>
      <p>{dues ? <b>{dues} à refaire aujourd'hui</b> : 'Rien à refaire aujourd\'hui'}. {plusTard > 0 && `${plusTard} plus tard. `}{cahier.reglees > 0 && `${cahier.reglees} réglée${s(cahier.reglees)}.`}</p>
      {dues > 0 && <Link className="db-lien" to="/erreurs">Refaire mes erreurs</Link>}
    </section>
  );
}

function Etagere({ chemins, etatMatiere, entree }) {
  const ouvrir = useOuvrir();
  return (
    <ul className={`s-etagere ${entree ? 's-entree' : ''}`}>
      {MATIERES.map((m, i) => {
        const p = chemins[m.id], n = p.finis, etat = etatMatiere(m.id);
        return (
          <li key={m.id} style={{ '--i': i }}>
            <Link className="s-cahier" data-cahier={m.id} style={{ '--c': m.couleur }} to={`/matiere/${m.id}`} onClick={ouvrir(`/matiere/${m.id}`, m.id)}>
              <Tissage theme={m.id} echelle={0.8} />
              <strong>{m.nom}</strong>
              <span>{etat === 'fermee' ? '1 chapitre gratuit' : n ? `${n} étape${s(n)} sur ${p.pas.length}, à ${LIEUX[p.ici ? lieuDe(m, p.ici.partie) : 'ouaga'][0]}` : `${m.chapitres.length} ${unite(m)}s`}<Icone nom="avant" /></span>
              <i className="s-jauge"><b style={{ width: `${(100 * n) / p.pas.length}%` }} /></i>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
