// Ce que la voix dit pour un texte, selon la matière : « √49 = 7 » devient « racine de 49 égale 7 ».
const VOIX = {
  maths: () => import('../maths/voix.js').then((m) => m.dire), pc: () => import('../pc/voix.js').then((m) => m.direPc), svt: () => import('../svt/voix.js').then((m) => m.direSvt),
  hg: () => import('../hg/voix.js').then((m) => m.direHg), francais: () => import('../fr/voix.js').then((m) => m.direFr), anglais: () => import('../en/voix.js').then((m) => (t) => m.direEn(t, true)),
};
export const voixDe = async (matiere) => { const f = await VOIX[matiere]?.(); return f && ((t) => { const l = f(t.replace(/</g, '&lt;')); return typeof l === 'string' ? l.replace(/ ?÷ ?/g, ' divisé par ') : l; }); };

const voix = globalThis.speechSynthesis;
const choisir = (langue, pays) => {
  const l = voix?.getVoices().filter((v) => langue.test(v.lang)) || [];
  // Une voix déjà dans le téléphone marche sans connexion.
  return l.find((v) => v.localService && pays.test(v.lang)) || l.find((v) => v.localService) || l.find((v) => pays.test(v.lang)) || l[0];
};
export const voixFrancaise = () => choisir(/^fr/i, /^fr.FR/i);
export const voixAnglaise = () => choisir(/^en/i, /^en.GB/i);
export const lectureDe = (texte) => 1 + texte.length * 0.07; // secondes pour dire ou lire une phrase

// Dit une phrase, ou des morceaux { en, t } en deux langues, puis appelle « fini ».
// Sans voix, ou sans son, on attend le temps de la lire. Rend de quoi l'arrêter.
export function parler(phrase, { ton = 1, lent, son, fini, muet }) {
  const morceaux = Array.isArray(phrase) ? phrase : [{ t: phrase }];
  let clos = false, minuteur, attente, parole;
  const dire = (i) => {
    if (clos) return;
    if (i === morceaux.length) { clos = true; fini(); return; }
    const { t, en } = morceaux[i], duree = lectureDe(t) / (lent ? 0.75 : 1);
    let passe = false, t0;
    const suite = () => { if (!clos && !passe) { passe = true; clearTimeout(minuteur); dire(i + 1); } };
    const lireSeul = (dit) => { if (clos || passe) return; clearTimeout(minuteur); minuteur = setTimeout(suite, duree * 1000); if (dit) muet(true); };
    if (!son || !voix) { lireSeul(son); return; }
    const v = en ? voixAnglaise() : voixFrancaise();
    if (voix.getVoices().length && !v) { lireSeul(true); return; }
    parole = new SpeechSynthesisUtterance(t);
    if (v) parole.voice = v;
    parole.lang = en ? 'en-GB' : 'fr-FR'; parole.pitch = ton; parole.rate = lent ? 0.75 : en ? 0.9 : 1;
    parole.onstart = () => { t0 = performance.now(); muet(false); clearTimeout(minuteur); minuteur = setTimeout(suite, (duree * 2.5 + 3) * 1000); };
    // Une phrase finie bien trop vite n'a pas été dite.
    parole.onend = () => { if (t0 && performance.now() - t0 > Math.min(duree * 300, t.length * 25)) suite(); else lireSeul(true); };
    parole.onerror = () => lireSeul(true);
    minuteur = setTimeout(() => lireSeul(true), 4000);
    voix.speak(parole);
  };
  voix?.cancel();
  // Un court délai : certains téléphones avalent une phrase lancée juste après un arrêt.
  attente = setTimeout(() => dire(0), 80);
  return () => { clos = true; clearTimeout(minuteur); clearTimeout(attente); if (parole) parole.onstart = parole.onend = parole.onerror = null; voix?.cancel(); };
}
