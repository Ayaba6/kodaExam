import { ecrire, lire } from './journal.js';

// Clair, sombre, ou comme le téléphone. Le choix reste sur ce téléphone.
// index.html le pose avant le premier affichage ; la feuille de style fait le reste.
const CLE = 'kodaexam-theme', nuit = matchMedia('(prefers-color-scheme: dark)');
export const lireTheme = () => { const t = lire(CLE, 'auto'); return ['clair', 'sombre'].includes(t) ? t : 'auto'; };

export const estSombre = (t = lireTheme()) => t === 'sombre' || (t === 'auto' && nuit.matches);
export const suivreNuit = (f) => { nuit.addEventListener('change', f); return () => nuit.removeEventListener('change', f); };

export function poserTheme(t = lireTheme()) {
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  // La barre du téléphone prend la couleur de l'en-tête.
  document.querySelector('meta[name=theme-color]').content = estSombre(t) ? '#120a2a' : '#1d1147';
}
export function choisirTheme(t) { ecrire(CLE, t === 'auto' ? null : t); poserTheme(t); }
nuit.addEventListener('change', () => poserTheme());
