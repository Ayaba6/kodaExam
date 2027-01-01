// Où se trouve une question : une leçon (« svt-os »), ou un examen blanc (« examen-svt-svt-2024 »). Comme dans supabase/migrations/0009_relecture.sql.
import { matiere, matiereDe, NOMS } from './liste.js';

export const EXAMENS_PAR_MATIERE = 40;
const EXAMEN = /^examen-([a-z]+)-(.+)$/;
export const lieuExamen = (m, sujet) => `examen-${m}-${sujet}`;
export const estExamen = (lieu) => EXAMEN.test(lieu);
export const matiereDuLieu = (lieu) => { const x = lieu.match(EXAMEN); return x ? matiere(x[1]) : matiereDe(lieu); };
// La page du professeur pour ce lieu.
export const versLieu = (lieu) => { const x = lieu.match(EXAMEN); return x ? `/professeur/examens/${x[1]}/${x[2]}` : `/professeur/cours/${lieu}`; };

// Le nom d'un examen se lit dans son identifiant : pas besoin de charger la matière.
export function nomDuLieu(lieu) {
  const x = lieu.match(EXAMEN);
  if (!x) return NOMS[lieu] ?? lieu;
  const [, genre, n, tour] = x[2].match(/(melange|kodaexam|\d{4})(?:-(\d+))?(?:-(\d))?$/) ?? [];
  return !genre ? x[2] : genre === 'melange' ? `Sujet mélangé ${n}` : genre === 'kodaexam' ? `Sujet KodaExam ${n}` : `BEPC ${genre}${n ?? tour ? `, ${(n ?? tour) === '1' ? '1er' : '2nd'} tour` : ''}`;
}
// Une question tirée d'un examen garde son examen dans sa graine : « a:svt-2024:3 ».
export function origine(lecon, graine) {
  const x = typeof graine === 'string' && graine.match(/^a:([^:]+):(\d+)$/), m = matiereDe(lecon)?.id;
  return x && m ? { lieu: lieuExamen(m, x[1]), graine: 0, question: +x[2] + 1 } : { lieu: lecon, graine: Number.isSafeInteger(graine) ? graine : 0 };
}
