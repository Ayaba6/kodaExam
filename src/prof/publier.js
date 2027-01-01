import { demander } from '../lib/supabase.js';
import { poserIci } from '../lib/retouches.js';

// Lit la fiche, la change et la publie. Rend l'erreur, ou null.
export async function ranger(m, changer) {
  const cle = `titres-${m.id}`, avant = await demander((b) => b.rpc('prof_lecon', { p_cle: cle }));
  if (avant.error) return avant.error;
  const d = changer(avant.data.donnees), { error } = await demander((b) => b.rpc('prof_enregistrer', { p_cle: cle, p_donnees: d, p_version: avant.data.version }));
  if (!error) poserIci(cle, d);
  return error ?? null;
}
