import { useEffect, useLayoutEffect, useRef } from 'react';
import Icone from './Icone.jsx';
import Velo from './Velo.jsx';
import { calme } from '../lib/mouvement.js';
import '../pages/parcours.css';

// Le chemin : des losanges du pagne, reliés par un fil. Il sert aux matières et à la révision jusqu'au BEPC.
const HAUT = 124, VELO = 106, ZIGZAG = [22, 31, 36, 31]; // la hauteur d'un pas, la place du vélo au-dessus, et la place du pas en largeur (%)
const ETATS = { fini: 'fini', ici: 'à faire maintenant', ouvert: 'ouvert', ferme: 'fermé', venir: 'à venir' };

/* pas : [{ id, etat, nom, dessous, icone ou texte, tour: [gauche, droite] de 0 à 1, grand, couleur }].
   ici : l'id du prochain pas, refIci : où poser sa référence, neuf : il vient de s'ouvrir. */
export default function Chemin({ pas, miroir, choisi, choisir, ici, refIci, neuf }) {
  const place = (i) => (miroir ? 100 - ZIGZAG[i % 4] : ZIGZAG[i % 4]), atteint = pas.findIndex((y) => y.etat === 'ferme' || y.etat === 'venir');
  // Le fil passe d'un losange à l'autre ; il est en couleur jusqu'où l'élève est arrivé.
  const rang = pas.findIndex((y) => y.id === ici), y = (i) => HAUT * (i + 0.5) + (rang >= 0 && i >= rang ? VELO : 0), haut = y(pas.length - 1) + HAUT / 2;
  const fil = (n) => pas.slice(0, n).map((_, i) => { const m = i && (y(i - 1) + y(i)) / 2; return i ? `C${place(i - 1)} ${m} ${place(i)} ${m} ${place(i)} ${y(i)}` : `M${place(0)} ${rang ? y(0) : 0}V${y(0)}`; }).join('');
  const velo = useRef(null), fait = useRef(null);
  // Un pas vient d'être fini : Awa roule du pas d'avant jusqu'au nouveau, et le fil se colore derrière elle.
  useLayoutEffect(() => {
    const el = velo.current;
    if (!neuf || !el || calme()) return undefined;
    const large = el.parentElement.clientWidth / 100, x0 = place(rang ? rang - 1 : 0), x1 = place(rang), y0 = rang ? y(rang - 1) : 0, y1 = y(rang), reglage = { duration: 1700, delay: 900, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'backwards' };
    const sur = (t) => [x0 + (x1 - x0) * t * t * (3 - 2 * t), y0 + (y1 - y0) * (1.5 * t * (1 - t) ** 2 + 1.5 * t * t * (1 - t) + t ** 3)];
    const roule = el.animate(Array.from({ length: 13 }, (_, k) => { const [a, b] = sur(k / 12); return { transform: `translate(${(a - x1) * large}px,${b - y1}px) rotate(${k % 12 ? (k % 2 ? 3 : -2) : 0}deg)` }; }), reglage);
    const teinte = fait.current?.animate([{ clipPath: `inset(0 -20px ${haut - y0}px)` }, { clipPath: `inset(0 -20px ${haut - y1}px)` }], reglage);
    el.classList.add('v-roule');
    roule.onfinish = () => el.classList.remove('v-roule');
    return () => { roule.cancel(); teinte?.cancel(); el.classList.remove('v-roule'); };
  }, [neuf, ici]);
  const dessin = { viewBox: `0 0 100 ${haut}`, preserveAspectRatio: 'none', 'aria-hidden': true, style: { height: haut } };
  return (
    <div className="c-fil">
      <svg {...dessin}><path d={fil(pas.length)} /></svg>
      <svg {...dessin} ref={fait}><path className="c-fait" d={fil(atteint < 0 ? pas.length : atteint)} /></svg>
      {rang >= 0 && <span className="v-awa" ref={velo} style={{ left: `${place(rang)}%`, top: y(rang) - 48 }}><Velo humeur={neuf ? 'rit' : 'content'} /></span>}
      <ol>{pas.map((y, i) => (
        <li key={y.id} style={{ '--x': `${place(i)}%`, height: HAUT, marginTop: i === rang ? VELO : 0, ...(y.couleur && { '--c': y.couleur }) }} className={miroir ? 'c-droite' : ''}>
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
