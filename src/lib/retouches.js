// Les cours corrigés par les professeurs : lus au départ sur le téléphone, puis complétés quand il y a du réseau.
import { retoucher } from '../matieres/lots.js';
import { titrer } from '../matieres/liste.js';
import { ecrire, lire } from './journal.js';
import { adresse, comptesActifs } from './supabase.js';

const CLE = 'kodaexam-retouches', DELAI = 10 * 60000;
let garde = { le: '', l: {} }, vuA = 0;
const objet = (x) => !!x && typeof x === 'object' && !Array.isArray(x);

function poser(lignes, le = garde.le) {
  const l = { ...garde.l };
  for (const { cle, donnees } of lignes) if (objet(donnees) && Object.keys(donnees).length) l[cle] = donnees; else delete l[cle];
  garde = { le, l };
  ecrire(CLE, garde); titrer(l); retoucher(l);
  dispatchEvent(new Event('kodaexam-cours'));
}
// Une lecture simple, sans télécharger le module Supabase : un visiteur en profite aussi.
async function relire() {
  if (!navigator.onLine || Date.now() - vuA < DELAI) return;
  vuA = Date.now();
  try {
    const r = await fetch(`${adresse.url}/rest/v1/contenus?select=cle,donnees,maj_le&order=maj_le.asc${garde.le ? `&maj_le=gte.${encodeURIComponent(garde.le)}` : ''}`, { headers: { apikey: adresse.cle } });
    if (!r.ok) return;
    const lignes = await r.json();
    if (Array.isArray(lignes) && lignes.length) poser(lignes, lignes.at(-1).maj_le);
  } catch { vuA = 0; } // on réessaiera au retour du réseau
}
export function suivreRetouches() {
  const x = lire(CLE, null);
  if (objet(x?.l)) { garde = { le: x.le ?? '', l: x.l }; titrer(garde.l); retoucher(garde.l); }
  if (!comptesActifs) return;
  relire();
  addEventListener('online', relire);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) relire(); });
}
// Le professeur vient de publier : son téléphone n'attend pas la prochaine lecture.
export const poserIci = (cle, donnees) => poser([{ cle, donnees }]);
