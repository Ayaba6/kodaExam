import { useEffect, useRef } from 'react';
import Icone from './Icone.jsx';
import { calme } from '../lib/mouvement.js';
import '../pages/parcours.css';

// Le chemin : des losanges du pagne, reliés par un fil. Il sert aux matières et à la révision jusqu'au BEPC.
const HAUT = 124, ZIGZAG = [22, 31, 36, 31]; // la hauteur d'un pas, et sa place en largeur (%)
const ETATS = { fini: 'fini', ici: 'à faire maintenant', ouvert: 'ouvert', ferme: 'fermé', venir: 'à venir' };

/* pas : [{ id, etat, nom, dessous, icone ou texte, tour: [gauche, droite] de 0 à 1, grand, couleur }].
   ici : l'id du prochain pas, refIci : où poser sa référence, neuf : il vient de s'ouvrir. */
export default function Chemin({ pas, miroir, choisi, choisir, ici, refIci, neuf }) {
  const place = (i) => (miroir ? 100 - ZIGZAG[i % 4] : ZIGZAG[i % 4]), atteint = pas.findIndex((y) => y.etat === 'ferme' || y.etat === 'venir');
  // Le fil passe d'un losange à l'autre ; il est en couleur jusqu'où l'élève est arrivé.
  const fil = (n) => pas.slice(0, n).map((_, i) => { const y = HAUT * (i + 0.5); return i ? `C${place(i - 1)} ${y - HAUT / 2} ${place(i)} ${y - HAUT / 2} ${place(i)} ${y}` : `M${place(0)} ${y}`; }).join('');
  return (
    <div className="c-fil">
      <svg viewBox={`0 0 100 ${HAUT * pas.length}`} preserveAspectRatio="none" aria-hidden="true" style={{ height: HAUT * pas.length }}><path d={fil(pas.length)} /><path className="c-fait" d={fil(atteint < 0 ? pas.length : atteint)} /></svg>
      <ol>{pas.map((y, i) => (
        <li key={y.id} style={{ '--x': `${place(i)}%`, height: HAUT, ...(y.couleur && { '--c': y.couleur }) }} className={miroir ? 'c-droite' : ''}>
          <button type="button" id={`pas-${y.id}`} ref={y.id === ici ? refIci : undefined} className={`c-pas c-${y.etat} ${y.grand ? 'c-defi' : ''} ${y.id === ici && neuf ? 'c-neuf' : ''}`} aria-pressed={choisi === y.id} onClick={() => choisir(y.id)}>
            <Losange y={y} />
            <span className="c-nom"><strong>{y.nom}</strong>{y.dessous}<span className="cache">{ETATS[y.etat]}</span></span>
          </button>
        </li>))}</ol>
    </div>
  );
}

// Un losange du pagne. Son tour a deux moitiés, qui se remplissent l'une après l'autre.
function Losange({ y }) {
  const [g, d] = y.tour ?? [0, 0], plein = (n, trace) => n > 0 && <path className="c-tour plein" pathLength="1" strokeDasharray={n < 1 ? `${n} 1` : undefined} d={trace} />;
  return (
    <svg className="c-losange" viewBox="0 0 100 100" aria-hidden="true">
      <path className="c-tour" d="M46 7L7 46Q3 50 7 54L46 93" /><path className="c-tour" d="M54 93L93 54Q97 50 93 46L54 7" />
      {plein(g, 'M46 7L7 46Q3 50 7 54L46 93')}{plein(d, 'M54 93L93 54Q97 50 93 46L54 7')}
      <rect className="c-dessous" x="24" y="27" width="52" height="52" rx="11" transform="rotate(45 50 53)" /><rect className="c-coeur" x="24" y="24" width="52" height="52" rx="11" transform="rotate(45 50 50)" />
      {y.texte ? <text className="c-date" x="50" y="51" textAnchor="middle" dominantBaseline="central">{y.texte}</text> : <svg x="34" y="34" width="32" height="32" viewBox="0 0 24 24"><Icone nom={y.icone} /></svg>}
    </svg>
  );
}

// Le pas choisi : ce qu'il contient, et le bouton pour y aller. Sur ordinateur, elle est toujours là ; sur téléphone, elle s'ouvre en bas.
export function Fiche({ choisie, fermer, children }) {
  const boite = useRef(null);
  useEffect(() => { if (choisie) boite.current?.focus({ preventScroll: true }); }, [choisie]);
  return (
    <section className={`c-fiche ${choisie ? 'c-choisie' : ''}`} ref={boite} tabIndex={-1} aria-label="L'étape choisie" onKeyDown={(e) => e.key === 'Escape' && fermer()}>
      <button type="button" className="c-fermer" aria-label="Fermer" onClick={fermer}><Icone nom="fermer" /></button>
      {children}
    </section>
  );
}
export const rendreLaMain = (id) => document.getElementById(`pas-${id}`)?.focus({ preventScroll: true });

// On amène l'élève là où il en est, une fois la page posée.
export function useAmener(ref, cle, attente = 60) {
  useEffect(() => {
    const t = setTimeout(() => { const el = ref.current; if (el && el.getBoundingClientRect().bottom > innerHeight - 90) el.scrollIntoView({ block: 'center', behavior: calme() ? 'auto' : 'smooth' }); }, attente);
    return () => clearTimeout(t);
  }, [cle]);
}
