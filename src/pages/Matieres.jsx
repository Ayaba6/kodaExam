import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { matiere, matiereDe, MATIERES, NOMS, unite } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { ecrire, lire } from '../lib/journal.js';
import { useOuvrir } from '../lib/ouverture.js';
import { aRefaire, avancement, cleJour, joursAvant, programmeDuJour, semaine } from '../lib/revision.js';
import { useDonnees } from '../lib/Donnees.jsx';

const ETATS = { ouverte: 'Débloquée', attente: 'Paiement en vérification', fermee: '1 chapitre gratuit' };
const s = (n) => (n > 1 ? 's' : '');

// Ce que l'élève lit pour chaque tâche : titre, raison, lien.
const TEXTES = {
  erreurs: (t, but) => [`Refais ${but} erreur${s(but)}`, 'Les questions que tu avais ratées', '/erreurs'],
  revoir: (t) => [`Revois ${NOMS[t.chapitre]}`, `${t.bons} juste${s(t.bons)} sur tes ${t.sur} derniers essais`, `/chapitre/${t.chapitre}`],
  commencer: (t) => [`Commence ${NOMS[t.chapitre]}`, `${matiereDe(t.chapitre).nom}, ${unite(matiereDe(t.chapitre)) === 'leçon' ? 'nouvelle leçon' : 'nouveau chapitre'}`, `/chapitre/${t.chapitre}`],
  entretenir: (t) => [`Refais ${NOMS[t.chapitre]}`, `Pas travaillé depuis ${t.jours} jour${s(t.jours)}`, `/chapitre/${t.chapitre}`],
  examen: (t) => ['Passe un examen blanc', `${matiere(t.matiere).nom}, avec la correction`, `/matiere/${t.matiere}/examen`],
};

export default function Matieres() {
  const { eleve, journal, cahier, etatMatiere, chapitreOuvert, rafraichir } = useDonnees();
  const retour = useLocation().state?.ouverture;
  useEffect(() => { rafraichir(); }, [rafraichir]);
  return (
    <div className="s-large">
      <div className="s-accueil">
        <h1>{eleve ? `Bonjour ${eleve.prenom}` : 'Bonjour'}</h1>
        <Rebours />
      </div>
      <div className="s-bureau">
        <Programme key={eleve?.id} id={eleve?.id} journal={journal} cahier={cahier} ouvert={chapitreOuvert} />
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

function Programme({ id, journal, cahier, ouvert }) {
  const maintenant = Date.now(), etat = { journal, cahier, ouvert, maintenant }, cle = `kodaexam-jour-${id ?? 'invite'}`;
  const p = programmeDuJour(lire(cle, null), etat);
  const texte = JSON.stringify(p);
  useEffect(() => { ecrire(cle, JSON.parse(texte)); }, [cle, texte]);
  const taches = p.taches.map((t) => ({ ...t, ...avancement(t, etat) })), finies = taches.filter((t) => t.fait >= t.but).length;
  const prochaine = taches.findIndex((t) => t.fait < t.but);
  return (
    <section className="s-programme" aria-labelledby="programme">
      <p className="s-date">{new Date(maintenant).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h2 id="programme">{taches.length && finies === taches.length ? 'Programme terminé. À demain !' : 'Ton programme'}</h2>
      <ul>
        {taches.map((t, i) => {
          const [titre, raison, lien] = TEXTES[t.type](t, t.but), fini = t.fait >= t.but;
          return (
            <li key={t.chapitre ?? t.type + (t.matiere ?? '')} style={{ '--i': i }}>
              <Link to={fini && t.type === 'erreurs' ? '/matieres' : lien} state={{ exos: t.type !== 'commencer' }} className={fini ? 'fini' : i === prochaine ? 'ici' : ''}>
                <span className="s-case" aria-hidden="true" />
                <span><strong>{titre}</strong><small>{raison}</small></span>
                <span className="s-fait">{fini ? 'Fait' : t.type === 'examen' ? `${matiere(t.matiere).duree} min` : `${t.fait} sur ${t.but}`}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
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

// La date change chaque année : c'est l'élève qui la donne.
function Rebours() {
  const [date, setDate] = useState(() => lire('kodaexam-bepc', ''));
  const [ouvert, setOuvert] = useState(false);
  const n = joursAvant(date);
  const poser = (e) => { e.preventDefault(); const d = new FormData(e.target).get('date'); if (joursAvant(d) >= 0) { ecrire('kodaexam-bepc', d); setDate(d); setOuvert(false); } };
  if (ouvert) return (
    <form className="s-rebours" onSubmit={poser}>
      <label>Date de ton BEPC<input type="date" name="date" required defaultValue={n >= 0 ? date : ''} min={cleJour(Date.now())} autoFocus /></label>
      <button className="principal">Garder</button>
    </form>
  );
  return n === null || n < 0
    ? <button className="s-poser" onClick={() => setOuvert(true)}>Compter les jours avant le BEPC</button>
    : <button className="s-jours" onClick={() => setOuvert(true)}><strong>{n}</strong><span>{n ? `jour${s(n)} avant le BEPC` : 'C\'est aujourd\'hui. Courage !'}<small>Changer la date</small></span></button>;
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
