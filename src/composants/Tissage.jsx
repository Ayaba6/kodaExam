import { useId } from 'react';
import Perso from './Perso.jsx';

// L'image de Kodaexam : le Faso Dan Fani, le pagne tissé du Burkina. Chaque matière a son tissu, avec ses deux motifs.
// Une bande : [largeur, couleur] ou [largeur, fond, motif, couleur du motif].
const MOTIFS = {
  losange: 'M20 3L37 20L20 37L3 20ZM20 13L13 20L20 27L27 20Z', sablier: 'M3 3H37L23 20L37 37H3L17 20Z', triangle: 'M20 5L37 35H3Z',
  eclair: 'M0 26L20 6L40 26V38L20 18L0 38Z', croix: 'M14 3H26V14H37V26H26V37H14V26H3V14H14Z', feuille: 'M20 2C35 12 35 28 20 38C5 28 5 12 20 2ZM18.500 10V32H21.500V10Z',
  escalier: 'M0 40V30H10V20H20V10H30V0H40V10H30V20H20V30H10V40Z', guillemet: 'M5 7H17V21L10 33H4L9 21H5ZM23 7H35V21L28 33H22L27 21H23Z', case: 'M4 34V20L20 5L36 20V34H25V24H15V34Z', peigne: 'M3 6H37V12H33V34H28V12H22.500V34H17.500V12H12V34H7V12H3Z',
};
const bandes = (fond, fonce, vif, clair, un, deux) => [
  [30, fond], [5, vif], [7, fond], [5, vif], [22, fond], [58, fonce, un, clair], [22, fond], [4, clair], [5, fond], [4, clair], [5, fond], [4, clair], [26, fond], [10, vif], [40, vif, deux, fonce], [10, vif],
];
const TISSUS = {
  kodaexam: bandes('#2a1a66', '#160b38', '#ffb81f', '#ff6a3d', 'losange', 'sablier'),
  maths: bandes('#2f3ee6', '#161d85', '#ffb81f', '#a9d4ff', 'losange', 'escalier'),
  pc: bandes('#cf3a12', '#6e1804', '#ffb81f', '#ffd9a0', 'eclair', 'sablier'),
  svt: bandes('#0a7d50', '#043d2b', '#b9e34f', '#d9f7c0', 'feuille', 'losange'),
  francais: bandes('#cc1a66', '#690832', '#ffc24a', '#ffc4dd', 'guillemet', 'triangle'),
  hg: bandes('#9c5200', '#482300', '#ffb81f', '#ffe0ad', 'case', 'triangle'),
  anglais: bandes('#7430cf', '#371069', '#ff8a4a', '#dcc6ff', 'croix', 'peigne'),
};
const REPETE = 11;

export default function Tissage({ theme = 'kodaexam', echelle = 1 }) {
  const id = useId().replace(/\W/g, ''), l = TISSUS[theme] ?? TISSUS.kodaexam, large = l.reduce((t, b) => t + b[0], 0);
  let x = 0;
  const lame = l.map(([w, fond, motif, couleur], i) => { const gauche = x; x += w; return { w, fond, motif, couleur, gauche, i }; });
  return (
    <svg className="tissage" aria-hidden="true" width="100%" height="100%">
      <defs>
        {lame.filter((b) => b.motif).map((b) => <pattern key={b.i} id={`${id}m${b.i}`} x={b.gauche} width={b.w} height={b.w * 0.86} patternUnits="userSpaceOnUse"><path d={MOTIFS[b.motif]} fill={b.couleur} fillRule="evenodd" transform={`scale(${b.w / 40} ${(b.w * 0.86) / 40})`} /></pattern>)}
        <pattern id={`${id}f`} width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 0H6V1.200H0Z" fill="#000" opacity=".13" /></pattern>
      </defs>
      <g transform={`scale(${echelle})`}>
        {Array.from({ length: REPETE }, (_, n) => <g key={n} transform={`translate(${n * large})`}>{lame.map((b) => <g key={b.i}><rect x={b.gauche} width={b.w + 0.6} height="2000" fill={b.fond} />{b.motif && <rect x={b.gauche} width={b.w} height="2000" fill={`url(#${id}m${b.i})`} />}</g>)}</g>)}
      </g>
      <rect width="100%" height="100%" fill={`url(#${id}f)`} />
    </svg>
  );
}

// Un personnage debout devant le tissu.
export const Scene = ({ theme, qui = 'awa', pose = 'repos', humeur = 'content' }) => (
  <div className="t-scene" aria-hidden="true"><Tissage theme={theme} /><svg className="t-perso" viewBox="-44 -140 88 146"><Perso qui={qui} pose={pose} humeur={humeur} /></svg></div>
);

// Le haut d'une page de matière : le titre sur la couleur, le tissu à côté.
export const Couverture = ({ m, mince, children, ...p }) => (
  <div className={`s-couverture ${mince ? 's-mince' : ''}`} style={{ '--c': m.couleur }} {...p}><div>{children}</div><Tissage theme={m.id} echelle={mince ? 0.8 : 1.15} /></div>
);

export const Logo = () => <svg className="logo" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#ffb81f" /><path d="M9 8H16V32H9ZM18 20L27 8H35L26 20L35 32H27Z" fill="#1d1147" /></svg>;
