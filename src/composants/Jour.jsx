import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dureeBepc, matiere, matiereDe, NOMS, unite } from '../matieres/liste.js';
import { ecrire, lire } from '../lib/journal.js';
import { enHeure, tachesDe } from '../lib/plan.js';
import { cleDuJour } from '../lib/reglages.js';
import { avancement, OBJECTIF, programmeDuJour } from '../lib/revision.js';
import { useDonnees } from '../lib/Donnees.jsx';

const s = (n) => (n > 1 ? 's' : '');

// Ce que l'élève lit pour chaque tâche : titre, raison, lien.
const TEXTES = {
  erreurs: (t, but) => [`Refais ${but} erreur${s(but)}`, 'Les questions que tu avais ratées', '/erreurs'],
  revoir: (t) => [`Revois ${NOMS[t.chapitre]}`, `${t.bons} juste${s(t.bons)} sur tes ${t.sur} derniers essais`, `/chapitre/${t.chapitre}`],
  commencer: (t) => [`Commence ${NOMS[t.chapitre]}`, `${matiereDe(t.chapitre).nom}, ${unite(matiereDe(t.chapitre)) === 'leçon' ? 'nouvelle leçon' : 'nouveau chapitre'}`, `/chapitre/${t.chapitre}`],
  entretenir: (t) => [`Refais ${NOMS[t.chapitre]}`, `Pas travaillé depuis ${t.jours} jour${s(t.jours)}`, `/chapitre/${t.chapitre}`],
  epreuve: (t) => [`${t.revoir ? 'Revois' : 'Comme au BEPC'} : ${NOMS[t.chapitre]}`, `${matiereDe(t.chapitre).nom}, ${OBJECTIF} questions d'examen`, `/entrainement/${t.chapitre}`],
  blanc: (t) => [`Examen blanc : ${t.t}`, `${matiere(t.matiere).nom}. Installe-toi au calme, avec une feuille`, `/matiere/${t.matiere}/examen/${t.sujet}`],
  examen: (t) => ['Passe un examen blanc', `${matiere(t.matiere).nom}, avec la correction`, `/matiere/${t.matiere}/examen`],
};

// Le programme d'aujourd'hui, écrit comme sur une page de cahier.
export default function Jour({ plan }) {
  const { eleve, journal, cahier, chapitreOuvert: ouvert } = useDonnees();
  const aujourdhui = plan?.jours[0], maintenant = Date.now(), cle = cleDuJour(eleve?.id);
  const etat = { journal, cahier, ouvert, maintenant, prevues: aujourdhui && tachesDe(aujourdhui) };
  const p = programmeDuJour(lire(cle, null), etat);
  const texte = JSON.stringify(p);
  useEffect(() => { ecrire(cle, JSON.parse(texte)); }, [cle, texte]);
  const taches = p.taches.map((t) => ({ ...t, ...avancement(t, etat) })), finies = taches.filter((t) => t.fait >= t.but).length;
  const prochaine = taches.findIndex((t) => t.fait < t.but);
  return (
    <section className="s-programme" aria-labelledby="programme">
      <p className="s-date">{new Date(maintenant).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h2 id="programme">{!taches.length ? 'Pas de travail prévu' : finies === taches.length ? 'Programme terminé. À demain !' : 'Ton programme'}</h2>
      {aujourdhui?.heure && aujourdhui.temps > 0 && finies < taches.length && <p>Aujourd'hui, on commence à <b>{enHeure(aujourdhui.heure)}</b>.</p>}
      {!taches.length && <p>C'est ton jour de repos. Tu peux quand même ouvrir un cahier.</p>}
      {aujourdhui?.type === 'veille' && <p>Demain, c'est le BEPC. Prépare tes affaires et couche-toi tôt.</p>}
      <ul>
        {taches.map((t, i) => {
          const [titre, raison, lien] = TEXTES[t.type](t, t.but), fini = t.fait >= t.but;
          return (
            <li key={`${t.type}-${t.chapitre ?? t.matiere}`} style={{ '--i': i }}>
              <Link to={fini && t.type === 'erreurs' ? '/matieres' : lien} state={{ exos: t.type !== 'commencer' }} className={fini ? 'fini' : i === prochaine ? 'ici' : ''}>
                <span className="s-case" aria-hidden="true" />
                <span><strong>{titre}</strong><small>{raison}</small></span>
                <span className="s-fait">{fini ? 'Fait' : t.type === 'examen' ? `${matiere(t.matiere).duree} min` : t.type === 'blanc' ? dureeBepc(matiere(t.matiere)) : `${t.fait} sur ${t.but}`}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
