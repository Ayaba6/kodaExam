import { useEffect, useRef, useState } from 'react';
import { ecrireNote } from '../lib/notes.js';
import { voixFrancaise } from '../lib/parler.js';

const voix = globalThis.speechSynthesis;
// Comme le maître : la ponctuation est dite. Pas pendant la première lecture.
export const direSignes = (t) => t.replace(/\s*[;:,]/g, (c) => ({ ';': ', point-virgule,', ':': ', deux points,', ',': ', virgule,' })[c.trim()])
  .replace(/\s*[.!?]$/, (c) => ({ '.': '. Point.', '!': ' ! Point d\'exclamation.', '?': ' ? Point d\'interrogation.' })[c.trim()]);

// Le téléphone lit : une fois en entier, puis morceau par morceau, puis encore en entier.
export default function Dictee({ morceaux }) {
  const [n, setN] = useState(0), [lit, setLit] = useState(''), [panne, setPanne] = useState(false), [texte, setTexte] = useState(false), tour = useRef(0);
  const taire = () => { tour.current++; voix?.cancel(); setLit(''); };
  useEffect(() => {
    const cacher = () => { if (document.hidden) taire(); };
    document.addEventListener('visibilitychange', cacher);
    return () => { document.removeEventListener('visibilitychange', cacher); tour.current++; voix?.cancel(); };
  }, []);
  async function lire(quoi, phrases, vitesse) {
    taire();
    if (!voix) return setPanne(true);
    const moi = tour.current; setLit(quoi); setPanne(false);
    // Un court délai : certains téléphones avalent une phrase lancée juste après un arrêt.
    await new Promise((r) => { setTimeout(r, 120); });
    for (const phrase of phrases) {
      if (moi !== tour.current) return undefined;
      const v = voixFrancaise();
      if (voix.getVoices().length && !v) { setPanne(true); break; }
      const ok = await new Promise((r) => {
        const p = new SpeechSynthesisUtterance(phrase); if (v) p.voice = v;
        p.lang = 'fr-FR'; p.rate = vitesse;
        // La voix ne démarre pas : on le dit à l'élève.
        const attente = setTimeout(() => r(false), 7000);
        p.onstart = () => clearTimeout(attente); p.onend = () => { clearTimeout(attente); r(true); }; p.onerror = () => { clearTimeout(attente); r(false); };
        voix.speak(p);
      });
      if (moi !== tour.current) return undefined;
      if (!ok) { voix.cancel(); setPanne(true); break; }
    }
    if (moi === tour.current) setLit('');
    return undefined;
  }
  const tout = () => (lit === 'tout' ? taire() : lire('tout', morceaux, 0.85));
  const morceau = (i) => { setN(i); lire('morceau', [direSignes(morceaux[i]), direSignes(morceaux[i])], 0.7); };
  return (
    <div className="s-dictee">
      <button type="button" onClick={tout}>{lit === 'tout' ? 'Arrêter' : 'Écouter tout le texte'}</button>
      <p role="status">Morceau {n + 1} sur {morceaux.length}{lit === 'morceau' ? ', écoute…' : ''}</p>
      <div className="rang">
        <button type="button" disabled={!n} onClick={() => morceau(n - 1)}>Avant</button>
        <button type="button" className="principal" onClick={() => (lit === 'morceau' ? taire() : morceau(n))}>{lit === 'morceau' ? 'Arrêter' : 'Écouter 2 fois'}</button>
        <button type="button" disabled={n === morceaux.length - 1} onClick={() => morceau(n + 1)}>Suivant</button>
      </div>
      <small>Écoute d'abord tout. Écris ensuite morceau par morceau. À la fin, réécoute tout et relis.</small>
      {panne && <p>Ton téléphone n'arrive pas à lire en français. Demande à quelqu'un de te lire le texte. <button type="button" onClick={() => setTexte(!texte)}>{texte ? 'Cacher le texte' : 'Montrer le texte au lecteur'}</button></p>}
      {texte && <p className="enonce">{morceaux.join(' ')}</p>}
    </div>
  );
}

// Les points perdus, comme au BEPC : accord ou verbe 2 points, mot mal écrit 1 point, accents et virgules 2 points en tout.
export const noteDictee = ({ accords = 0, mots = 0, accents = false }) => Math.max(0, 20 - 2 * accords - mots - (accents ? 2 : 0));
export function NoterDictee({ fautes = {}, donnee, choisir }) {
  const f = { accords: 0, mots: 0, accents: false, ...fautes }, note = noteDictee(f);
  const compteur = (cle, titre, aide) => (
    <div className="s-critere">
      <p><b>{titre}</b><br /><small>{aide}</small></p>
      <div className="rang"><button type="button" aria-label={`${titre} : une de moins`} disabled={!f[cle]} onClick={() => choisir({ ...f, [cle]: f[cle] - 1 })}>−</button><b role="status">{f[cle]}</b><button type="button" aria-label={`${titre} : une de plus`} onClick={() => choisir({ ...f, [cle]: f[cle] + 1 })}>+</button></div>
    </div>
  );
  return (
    <fieldset className="s-senoter">
      <legend>Compte tes fautes</legend>
      {compteur('accords', 'Fautes d\'accord ou de verbe', '2 points chacune')}
      {compteur('mots', 'Mots mal écrits', '1 point chacun')}
      <div className="s-critere"><p><b>Accents ou virgules oubliés</b><br /><small>2 points en tout</small></p><div className="rang">{[[false, 'Non'], [true, 'Oui']].map(([v, t]) => <button type="button" key={t} aria-pressed={f.accents === v} onClick={() => choisir({ ...f, accents: v })}>{t}</button>)}</div></div>
      <button type="button" className="principal" aria-pressed={donnee !== undefined} onClick={() => choisir(f, note)}>{donnee === undefined ? `Garder ma note : ${note} sur 20` : `Note gardée : ${ecrireNote(donnee)} sur 20`}</button>
    </fieldset>
  );
}
