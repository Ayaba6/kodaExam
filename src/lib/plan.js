// Le programme de révision, de aujourd'hui jusqu'au BEPC. L'élève donne la date, le temps par jour et ses jours de travail.
// Rien n'est figé : chaque matin, le reste du programme est recalculé avec ce qui a vraiment été fait. Un jour manqué se répartit tout seul.
import { matiere, MATIERES } from '../matieres/liste.js';
import { POINTS, SANS_QUESTION, SUJETS } from '../matieres/bareme.js';
import { cleJour, joursAvant } from './revision.js';

export const TEMPS = [[1, '30 min'], [2, '1 heure'], [3, '1 h 30'], [4, '2 heures'], [5, '2 h 30'], [6, '3 heures']]; // une séance de 30 minutes = un chapitre
export const HEURES = Array.from({ length: 36 }, (_, i) => 300 + 30 * i); // de 5 h à 22 h 30, en minutes depuis minuit
export const enHeure = (min) => `${Math.floor(min / 60) % 24}\u00a0h${min % 60 ? `\u00a0${min % 60}` : ''}`;
export const SEMAINE = [1, 2, 3, 4, 5, 6, 0]; // du lundi au dimanche, comme Date.getDay()
export const DERNIERE_LIGNE = 21; // les 3 dernières semaines : surtout des examens blancs
export const SERIE = 3; // exercices, puis questions d'examen, par chapitre
export const REGLAGES = { heure: 1080, temps: 2, jours: [1, 2, 3, 4, 5, 6], matieres: MATIERES.map((m) => m.id) };

// Ce que l'élève a de libre un jour de la semaine : { temps, heure }. temps 0 : repos.
// « semaine », s'il l'a rempli, donne un horaire par jour ; sinon le même horaire vaut pour tous ses jours de travail.
export const horaire = ({ semaine, jours, temps, heure }, j) => semaine?.[j] ?? { temps: jours.includes(j) ? temps : 0, heure };

const minuit = (d, n = 0) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + n); return x; };
const points = (id) => POINTS[id] ?? 0;

// Ce que l'élève a déjà fait d'un chapitre : le cours et ses exercices, puis des questions d'examen.
export function acquis(journal) {
  const l = {};
  for (const r of journal) {
    if (r.type === 'examen') continue;
    const x = (l[r.chapitre] ??= { exercices: 0, epreuves: 0, derniers: [] });
    x[r.epreuve ? 'epreuves' : 'exercices']++;
    if (x.derniers.length < 5) x.derniers.push(r.reussi);
  }
  return (id) => {
    const x = l[id] ?? { exercices: 0, epreuves: 0, derniers: [] }, appris = x.exercices >= SERIE;
    return { appris, fini: appris && (SANS_QUESTION.has(id) || x.epreuves >= SERIE), reussite: x.derniers.length ? x.derniers.filter(Boolean).length / x.derniers.length : 0 };
  };
}

/* reglages : { date, heure, temps, jours, matieres, semaine }. L'heure est seulement affichée. ouvert(chapitre) : l'élève y a-t-il droit ? notes(matiere) : ses notes d'examens blancs.
   Rend les jours restants : { jour, reste, temps, heure, type: 'etude' | 'examen' | 'veille' | 'repos', seances, examen }. */
export function composerPlan(reglages, { journal, ouvert, notes = () => ({}), maintenant = Date.now() }) {
  const { date, matieres } = reglages, total = joursAvant(date, maintenant);
  if (total === null || total < 0) return null;
  // Le travail d'aujourd'hui ne change pas le programme d'aujourd'hui.
  const matin = minuit(maintenant), etat = acquis(journal.filter((r) => new Date(r.fait_le) < matin));
  const parMatiere = matieres.map(matiere).filter(Boolean).map((m) => {
    const l = m.chapitres.filter((c) => ouvert(c.id)).map((c, rang) => ({ id: c.id, matiere: m.id, rang, ...etat(c.id) }));
    const faits = notes(m.id), examens = l.length === m.chapitres.length ? SUJETS[m.id].filter(([id]) => !faits[id]?.some((x) => x.debut < +matin)) : [];
    return { m, l, finis: l.filter((c) => c.fini), aFaire: l.filter((c) => !c.fini), examens, passes: Object.values(faits).flat().length };
  }).filter((x) => x.l.length);
  if (!parMatiere.length) return null;

  // Le jour de l'examen blanc de la semaine : celui où il a le plus de temps. À égalité le samedi, sinon le dernier jour travaillé.
  const libre = (j) => horaire(reglages, j).temps, jourExamen = [6, 0, 5, 4, 3, 2, 1].sort((a, b) => libre(b) - libre(a))[0];
  const calendrier = Array.from({ length: total }, (_, i) => {
    const d = minuit(maintenant, i), reste = total - i, { temps, heure } = horaire(reglages, d.getDay()), travail = temps > 0;
    // À la fin, un jour sur deux est un examen. Compté depuis le BEPC, pour ne pas bouger d'un jour à l'autre.
    const examen = travail && reste > 1 && (d.getDay() === jourExamen || (temps > 1 && reste <= DERNIERE_LIGNE && reste % 2 === 0));
    return { jour: cleJour(d), reste, temps, heure, type: reste === 1 ? 'veille' : !travail ? 'repos' : examen ? 'examen' : 'etude', seances: [], examen: null };
  });

  // Tout ne tient pas toujours : on garde d'abord ce qui rapporte le plus, en avançant les matières ensemble.
  const places = calendrier.filter((j) => j.type === 'etude').reduce((t, j) => t + j.temps, 0), reserve = parMatiere.map((x) => ({
    x, pts: x.finis.reduce((t, c) => t + points(c.id), 0), n: x.finis.length, file: [...x.aFaire].sort((a, b) => b.appris - a.appris || points(b.id) - points(a.id) || a.rang - b.rang),
  }));
  const choisis = new Set();
  while (choisis.size < places) {
    const p = reserve.filter((r) => r.file.length).sort((a, b) => a.pts - b.pts || a.n / a.x.l.length - b.n / b.x.l.length)[0];
    if (!p) break;
    const c = p.file.shift(); choisis.add(c); p.pts += points(c.id); p.n++;
  }
  // Une fois choisis, les chapitres se suivent dans l'ordre du cours. Un chapitre commencé se finit d'abord.
  const files = parMatiere.map((x) => {
    const file = x.aFaire.filter((c) => choisis.has(c)).sort((a, b) => b.appris - a.appris || a.rang - b.rang);
    const revoir = [...x.l].filter((c) => !SANS_QUESTION.has(c.id)).sort((a, b) => a.reussite - b.reussite || points(b.id) - points(a.id));
    return { ...x, file, but: x.finis.length + file.length, vus: x.finis.length, revoir, tour: 0, revus: 0 };
  });

  for (const j of calendrier) {
    if (j.type === 'examen') {
      // La matière la moins examinée, dès qu'un quart de ses chapitres prévus est vu, ou dans les dernières semaines.
      const f = files.filter((x) => x.examens.length && (j.reste <= DERNIERE_LIGNE || x.vus >= x.but / 4)).sort((a, b) => a.passes - b.passes || b.vus / b.but - a.vus / a.but)[0];
      if (f) { const [id, t] = f.examens.shift(); f.passes++; j.examen = { matiere: f.m.id, sujet: id, t }; } else j.type = 'etude';
    }
    if (j.type !== 'etude' && j.type !== 'veille') continue;
    const prises = new Set();
    for (let k = 0; k < (j.type === 'veille' ? 1 : j.temps); k++) {
      const libres = (l) => { const neuves = l.filter((x) => !prises.has(x.m.id)); return neuves.length ? neuves : l; };
      const f = j.type === 'veille' ? null : libres(files.filter((x) => x.file.length)).sort((a, b) => a.vus / a.but - b.vus / b.but)[0];
      if (f) { const c = f.file.shift(); f.vus++; prises.add(f.m.id); j.seances.push({ chapitre: c.id, appris: c.appris }); continue; }
      // Tout est vu : on revient sur les chapitres les moins réussis, puis sur ceux qui rapportent le plus.
      const r = libres(files.filter((x) => x.revoir.length)).sort((a, b) => a.revus - b.revus)[0];
      if (!r) break;
      const pris = new Set(j.seances.map((s) => s.chapitre));
      for (let n = 0; n < r.revoir.length && pris.has(r.revoir[r.tour % r.revoir.length].id); n++) r.tour++;
      const c = r.revoir[r.tour++ % r.revoir.length];
      if (pris.has(c.id)) break;
      r.revus++; prises.add(r.m.id); j.seances.push({ chapitre: c.id, appris: true, revoir: true });
    }
  }
  const tous = parMatiere.flatMap((x) => x.l), laisses = files.reduce((t, x) => t + x.aFaire.length, 0) - calendrier.flatMap((j) => j.seances).filter((s) => !s.revoir).length;
  return { total, jours: calendrier, chapitres: tous.length, finis: tous.filter((c) => c.fini).length, laisses, examens: calendrier.filter((j) => j.examen).length };
}

// Les tâches du jour, dans la forme attendue par revision.js.
export const tachesDe = (j) => (!j ? [] : j.examen ? [{ type: 'blanc', ...j.examen }]
  : j.seances.flatMap((s) => [...(s.appris ? [] : [{ type: 'commencer', chapitre: s.chapitre }]), ...(SANS_QUESTION.has(s.chapitre) ? [] : [{ type: 'epreuve', chapitre: s.chapitre, revoir: s.revoir }])]));

// Les semaines du calendrier, du lundi au dimanche.
export const enSemaines = (jours) => jours.reduce((l, j) => { if (!l.length || new Date(`${j.jour}T12:00`).getDay() === 1) l.push([]); l.at(-1).push(j); return l; }, []);

/* Trois questions d'examen sur un chapitre. « blancs » : les examens de la matière, une fois chargés. vues : les graines déjà faites.
   Les années passées d'abord, et si possible trois sujets différents. */
export function questionsDe(chapitre, blancs, relire, vues = []) {
  const toutes = blancs.EXAMENS.flatMap((e) => blancs.composerSujet(e.id).filter((q) => q.id === chapitre).map((q) => ({ graine: q.graine, sujet: e.id, t: e.t, vrai: e.type === 'annales' })))
    .filter((q) => !relire(q.graine).trace);
  const neuves = toutes.filter((q) => !vues.includes(q.graine)), l = neuves.length >= Math.min(SERIE, toutes.length) ? neuves : [...neuves, ...toutes.filter((q) => vues.includes(q.graine))];
  const choix = [];
  for (const q of l) if (choix.length < SERIE && !choix.some((x) => x.sujet === q.sujet)) choix.push(q);
  for (const q of l) if (choix.length < SERIE && !choix.includes(q)) choix.push(q);
  return choix;
}
