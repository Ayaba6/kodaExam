// Le programme du jour et le cahier d'erreurs. Tout est calculé sur le téléphone, sans réseau.
import { matiereDe, MATIERES } from '../matieres/liste.js';

export const OBJECTIF = 3; // exercices par chapitre du programme
export const PAR_SEANCE = 5; // erreurs refaites d'affilée

export const cleJour = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const dansJours = (d, n) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + n); return x.getTime(); };
const joursEntre = (a, b) => Math.round((dansJours(b, 0) - dansJours(a, 0)) / 864e5);

/* Cahier d'erreurs. Une question ratée revient le lendemain. Réussie, elle revient 3 jours après.
   Réussie encore, elle est réglée. Ratée, elle repart au début. */
export const CAHIER_VIDE = { liste: [], reglees: 0 };
export function noterErreurs(cahier, resultats, maintenant = Date.now()) {
  let { liste, reglees } = cahier;
  for (const { chapitre, graine, reussi } of resultats) {
    if (graine === undefined) continue;
    const x = liste.find((e) => e.chapitre === chapitre && e.graine === graine);
    if (reussi && !x) continue;
    const autres = liste.filter((e) => e !== x);
    if (reussi && x.niveau) { liste = autres; reglees++; }
    else liste = [{ chapitre, graine, niveau: reussi ? 1 : 0, le: dansJours(maintenant, reussi ? 3 : 1) }, ...autres];
  }
  return { liste: liste.slice(0, 200), reglees };
}
export const aRefaire = (cahier, ouvert, maintenant = Date.now()) => cahier.liste.filter((e) => e.le <= maintenant && matiereDe(e.chapitre) && ouvert(e.chapitre)).sort((a, b) => a.le - b.le);

/* Programme du jour. Avec un programme jusqu'au BEPC (plan.js), « prevues » est la liste du jour, et les erreurs passent devant.
   Sans date : trois tâches au plus, les plus utiles d'abord. */
export function composerProgramme({ journal, cahier, ouvert, prevues, saute = () => false, maintenant = Date.now() }) {
  if (prevues) { const dues = aRefaire(cahier, ouvert, maintenant).length; return [...(dues ? [{ type: 'erreurs', dues }] : []), ...prevues]; }
  const taches = [], pris = new Set();
  const ajouter = (t) => { if (taches.length < 3 && !pris.has(t.chapitre ?? t.type)) { pris.add(t.chapitre ?? t.type); taches.push(t); } };
  const parChapitre = new Map();
  journal.forEach((r) => { if (matiereDe(r.chapitre) && ouvert(r.chapitre)) parChapitre.set(r.chapitre, [...(parChapitre.get(r.chapitre) ?? []), r]); });

  const dues = aRefaire(cahier, ouvert, maintenant).length;
  if (dues) ajouter({ type: 'erreurs', dues });

  // Le chapitre le plus fragile, sur les 5 derniers essais.
  const faibles = [...parChapitre].map(([chapitre, l]) => { const d = l.slice(0, 5); return { chapitre, sur: d.length, bons: d.filter((r) => r.reussi).length }; })
    .filter((x) => x.sur >= 2 && x.bons / x.sur < 0.6).sort((a, b) => a.bons / a.sur - b.bons / b.sur);
  if (faibles[0]) ajouter({ type: 'revoir', ...faibles[0] });

  // Un nouveau chapitre par matière, en partant de la dernière matière travaillée.
  const derniere = matiereDe(journal.find((r) => parChapitre.has(r.chapitre))?.chapitre);
  const matieres = [...MATIERES].sort((a, b) => (b === derniere) - (a === derniere));
  matieres.forEach((m) => { const c = m.chapitres.find((x) => ouvert(x.id) && !parChapitre.has(x.id) && !saute(x.id)); if (c) ajouter({ type: 'commencer', chapitre: c.id }); });

  // Un examen quand toute la matière est commencée, une fois par semaine.
  matieres.forEach((m) => {
    const faits = m.chapitres.every((c) => parChapitre.has(c.id));
    const recent = journal.some((r) => r.type === 'examen' && matiereDe(r.chapitre) === m && joursEntre(r.fait_le, maintenant) < 7);
    if (faits && !recent) ajouter({ type: 'examen', matiere: m.id });
  });

  // S'il reste de la place : ce qui n'a pas été travaillé depuis le plus longtemps.
  [...parChapitre].map(([chapitre, l]) => ({ chapitre, jours: joursEntre(l[0].fait_le, maintenant) })).filter((x) => x.jours > 0)
    .sort((a, b) => b.jours - a.jours).forEach((x) => ajouter({ type: 'entretenir', ...x }));
  return taches;
}

// Où en est une tâche aujourd'hui.
export function avancement(t, { journal, cahier, ouvert, maintenant = Date.now() }) {
  const jour = cleJour(maintenant), faits = journal.filter((r) => cleJour(r.fait_le) === jour);
  if (t.type === 'erreurs') { const but = Math.min(t.dues, PAR_SEANCE); return { fait: Math.max(0, Math.min(but, t.dues - aRefaire(cahier, ouvert, maintenant).length)), but }; }
  if (t.type === 'examen' || t.type === 'blanc') return { fait: faits.some((r) => r.type === 'examen' && matiereDe(r.chapitre)?.id === t.matiere) ? 1 : 0, but: 1 };
  return { fait: Math.min(OBJECTIF, faits.filter((r) => r.type !== 'examen' && !r.epreuve === (t.type !== 'epreuve') && r.chapitre === t.chapitre).length), but: OBJECTIF };
}

// Le programme enregistré est gardé toute la journée dès qu'une tâche est entamée.
export function programmeDuJour(garde, etat) {
  const jour = cleJour(etat.maintenant ?? Date.now());
  const valable = garde?.jour === jour && garde.taches.every((t) => !t.chapitre || etat.ouvert(t.chapitre)) && garde.taches.some((t) => avancement(t, etat).fait);
  return valable ? garde : { jour, taches: composerProgramme(etat) };
}

// La semaine en cours, du lundi au dimanche, et le nombre de jours travaillés d'affilée.
export function semaine(journal, maintenant = Date.now()) {
  const faits = new Set(journal.map((r) => cleJour(r.fait_le))), lundi = -((new Date(maintenant).getDay() + 6) % 7);
  const jours = Array.from({ length: 7 }, (_, i) => ({ fait: faits.has(cleJour(dansJours(maintenant, lundi + i))), passe: lundi + i < 0, aujourdhui: lundi + i === 0 }));
  let suite = 0;
  for (let i = faits.has(cleJour(maintenant)) ? 0 : -1; faits.has(cleJour(dansJours(maintenant, i))); i--) suite++;
  return { jours, suite };
}

export const joursAvant = (date, maintenant = Date.now()) => (/^\d{4}-\d\d-\d\d$/.test(date ?? '') ? joursEntre(maintenant, `${date}T00:00`) : null);
