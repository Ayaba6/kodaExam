import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dureeBepc, matiere, matiereDe, NOMS, unite } from '../matieres/liste.js';
import { ecrire, lire } from '../lib/journal.js';
import { enHeure, tachesDe } from '../lib/plan.js';
import { cleDuJour } from '../lib/reglages.js';
import { avancement, OBJECTIF, programmeDuJour } from '../lib/revision.js';
import { parcours } from '../lib/parcours.js';
import { useDonnees } from '../lib/Donnees.jsx';

const s = (n) => (n > 1 ? 's' : '');

// Ce que l'élève lit pour chaque tâche : ce qu'il fait, sur quoi, comment, et où aller.
const TEXTES = {
  erreurs: (t) => ({ action: 'À corriger', titre: `Refais ${t.but} erreur${s(t.but)}`, detail: 'Les questions que tu avais ratées.', lien: '/erreurs' }),
  revoir: (t) => ({ action: 'À revoir', titre: NOMS[t.chapitre], detail: `${t.bons} juste${s(t.bons)} sur tes ${t.sur} derniers essais.`, lien: `/chapitre/${t.chapitre}` }),
  commencer: (t) => ({ action: unite(matiereDe(t.chapitre)) === 'leçon' ? 'Nouvelle leçon' : 'Nouveau chapitre', titre: NOMS[t.chapitre], detail: `Le cours, puis ${OBJECTIF} exercices.`, lien: `/chapitre/${t.chapitre}` }),
  entretenir: (t) => ({ action: 'À ne pas oublier', titre: NOMS[t.chapitre], detail: `Pas travaillé depuis ${t.jours} jour${s(t.jours)}.`, lien: `/chapitre/${t.chapitre}` }),
  epreuve: (t) => ({ action: t.revoir ? 'À revoir' : 'Comme au BEPC', titre: NOMS[t.chapitre], detail: `${OBJECTIF} questions d'examen.`, lien: `/entrainement/${t.chapitre}` }),
  blanc: (t) => ({ action: 'Examen blanc', titre: t.t, detail: 'Installe-toi au calme, avec une feuille.', lien: `/matiere/${t.matiere}/examen/${t.sujet}`, duree: dureeBepc(matiere(t.matiere)) }),
  examen: (t) => ({ action: 'Examen blanc', titre: 'Passe un examen blanc', detail: 'Avec la correction.', lien: `/matiere/${t.matiere}/examen`, duree: `${matiere(t.matiere).duree} min` }),
};

// Le programme d'aujourd'hui : les tâches, celles qui sont finies, et la prochaine à faire.
export function useJour(plan) {
  const { eleve, journal, memo, cahier, chapitreOuvert: ouvert } = useDonnees();
  const aujourdhui = plan?.jours[0], maintenant = Date.now(), cle = cleDuJour(eleve?.id);
  // Les leçons d'avant la partie où il a choisi de commencer ne lui sont pas proposées comme nouvelles.
  const saute = (id) => { const m = matiereDe(id); return !!memo.sauts[m.id] && parcours(m, journal, memo).pas.some((x) => x.id === id && x.etat === 'ouvert'); };
  const etat = { journal, cahier, ouvert, saute, maintenant, prevues: aujourdhui && tachesDe(aujourdhui) };
  const p = programmeDuJour(lire(cle, null), etat);
  const texte = JSON.stringify(p);
  useEffect(() => { ecrire(cle, JSON.parse(texte)); }, [cle, texte]);
  const pas = p.taches.map((brute) => {
    const t = { ...brute, ...avancement(brute, etat) }, m = t.chapitre ? matiereDe(t.chapitre) : t.matiere ? matiere(t.matiere) : null;
    return { ...t, ...TEXTES[t.type](t), m, id: `${t.type}-${t.chapitre ?? t.matiere}`, fini: t.fait >= t.but, enCours: t.fait, etat: { exos: t.type !== 'commencer' } };
  });
  // Le cours d'un chapitre et ses questions d'examen ne font qu'une ligne : elle montre l'étape où il en est.
  const taches = [];
  for (const t of pas) {
    const avant = taches.at(-1);
    if (t.type !== 'epreuve' || avant?.type !== 'commencer' || avant.chapitre !== t.chapitre) { taches.push(t); continue; }
    taches[taches.length - 1] = { ...(avant.fini ? t : avant), id: avant.id, fait: avant.fait + t.fait, but: avant.but + t.but, fini: avant.fini && t.fini, resume: 'Cours, puis examen' };
  }
  return { aujourdhui, taches, finies: taches.filter((t) => t.fini).length, prochaine: taches.find((t) => !t.fini), heure: aujourdhui?.temps > 0 && aujourdhui.heure ? enHeure(aujourdhui.heure) : null };
}

export const Taches = ({ taches, prochaine }) => (
  <ul className="j-taches">
    {taches.map((t) => {
      const dedans = <>
        <span className="j-case" aria-hidden="true" />
        <span><strong>{t.titre}</strong><small>{t.m && <b>{t.m.nom}</b>}{t.resume ?? t.action}</small></span>
        <span className="j-fait">{t.fini ? 'Fait' : t.duree ?? `${t.fait} sur ${t.but}`}</span>
      </>, classe = t.fini ? 'fini' : t === prochaine ? 'ici' : '';
      return <li key={t.id} style={{ '--c': t.m?.couleur ?? 'var(--red)' }}>{t.fini && t.type === 'erreurs' ? <div className={classe}>{dedans}</div> : <Link to={t.lien} state={t.etat} className={classe}>{dedans}</Link>}</li>;
    })}
  </ul>
);

// Toutes les tâches du jour, sur la page du programme.
export default function Jour({ plan }) {
  const { aujourdhui, taches, finies, prochaine, heure } = useJour(plan);
  return (
    <section aria-labelledby="programme">
      <h2 id="programme">{!taches.length ? 'Aujourd\'hui, repos' : finies === taches.length ? 'Aujourd\'hui, tout est fait' : heure ? `Aujourd'hui, à ${heure}` : 'Aujourd\'hui'}</h2>
      {aujourdhui?.type === 'veille' && <p>Demain, c'est le BEPC. Prépare tes affaires et couche-toi tôt.</p>}
      {taches.length > 0 && <Taches taches={taches} prochaine={prochaine} />}
    </section>
  );
}
