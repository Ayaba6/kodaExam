// Inviter ses amis : 5 amis actifs donnent une matière. Le code de l'invité est gardé jusqu'à son inscription.
import { ecrireCode, nettoyer } from './codes.js';
import { ecrire, lire } from './journal.js';

export const AMIS = 5, EXERCICES = 10; // comme dans supabase/migrations/0004_invitations.sql
const CLE = 'kodaexam-invitation';
export const lireInvitation = () => ecrireCode(lire(CLE, ''));
export const garderInvitation = (code) => ecrire(CLE, nettoyer(code) || null);

export const lienInvitation = (site, code) => `${site}/invitation#${ecrireCode(code)}`;
export const messageInvitation = ({ site, code }) => `Je prépare le BEPC avec KodaExam : des cours animés, des exercices corrigés et de vrais sujets. Inscris-toi avec mon lien : ${lienInvitation(site, code)}\nOu tape mon code d'invitation : ${ecrireCode(code)}`;

// Où en est l'élève : matières à prendre maintenant, amis comptés pour la prochaine, et ce qui manque.
export function progres({ actifs = 0, prises = 0 } = {}) {
  const cadeaux = Math.max(0, Math.floor(actifs / AMIS) - prises), pas = cadeaux ? AMIS : actifs % AMIS;
  return { cadeaux, pas, reste: AMIS - pas };
}
