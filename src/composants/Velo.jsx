import { GENS, Visage } from './Perso.jsx';

// Awa sur son vélo, avec le drapeau du Burkina. Elle roule vers la droite ; les roues touchent le sol en y = 0.
const Roue = ({ x }) => <g transform={`translate(${x} -24)`}><g className="v-roue"><circle r="21" /><path d="M0 -21V21M-18 -10.500L18 10.500M-18 10.500L18 -10.500" /></g></g>;
export default function Velo({ humeur = 'content', ...x }) {
  const { peau, ombre, haut, bas } = GENS.awa;
  return (
    <svg className="v-velo" viewBox="-66 -160 132 164" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" {...x}>
      <ellipse cx="0" cy="-1" rx="58" ry="4" fill="#0003" />
      <path d="M-46 -44V-112" stroke="#6b4a2b" strokeWidth="3" /><path d="M-46 -112H-16V-101H-46Z" fill="#e0301e" /><path d="M-46 -101H-16V-90H-46Z" fill="#0a8f4f" /><path d="M-31 -107l1.800 3.800l4.200 .5l-3.100 2.900l.8 4.100l-3.700 -2l-3.700 2l.8 -4.100l-3.100 -2.900l4.200 -.5Z" fill="#ffd21f" />
      <path d="M-14 -66L-2 -44L-8 -24" fill="none" stroke={ombre} strokeWidth="9" /><path d="M-13 -22H-1" stroke="#33251c" strokeWidth="6" />
      <Roue x={-37} /><Roue x={37} />
      <g fill="none" stroke="#7430cf" strokeWidth="5.500"><path d="M-37 -24L-5 -24L-17 -56L-37 -24M-5 -24L27 -58M-17 -54L27 -58M37 -24L25 -68" /></g>
      <path d="M-27 -60H-8" stroke="#1d1147" strokeWidth="7" /><path d="M25 -68L34 -73" stroke="#1d1147" strokeWidth="5" /><circle cx="-5" cy="-24" r="6" fill="#ffb81f" />
      <path d="M-58 -50H-28" stroke="#1d1147" strokeWidth="4" /><rect x="-58" y="-64" width="24" height="6" rx="1.500" fill="#ffb81f" /><rect x="-56" y="-58" width="22" height="6" rx="1.500" fill="#cf3a12" />
      <path d="M-14 -68L14 -52L6 -20" fill="none" stroke={peau} strokeWidth="9" /><path d="M2 -17H15" stroke="#33251c" strokeWidth="6.500" />
      <path d="M-26 -62Q-24 -76 -10 -76L6 -66Q16 -58 10 -50Q-2 -56 -18 -56Z" fill={bas} />
      <path d="M-24 -66L-9 -101Q4 -106 13 -97L4 -62Z" fill={haut} />
      <path d="M4 -94L18 -76L33 -74" fill="none" stroke={peau} strokeWidth="8" /><path d="M4 -94L13 -82" stroke={haut} strokeWidth="11" />
      <g className="v-tete">
        <path d="M0 -104H9V-94H0Z" fill={ombre} /><circle cx="-14" cy="-143" r="10" fill="#241812" /><circle cx="25" cy="-143" r="10" fill="#241812" /><circle cx="-10" cy="-136" r="3" fill="#ff5b7f" /><circle cx="21" cy="-136" r="3" fill="#ff5b7f" />
        <circle cx="-14" cy="-122" r="4" fill={ombre} /><ellipse cx="6" cy="-124" rx="20" ry="21" fill={peau} />
        <path d="M-14 -127C-14 -153 26 -153 26 -127C18 -139 -6 -139 -14 -127Z" fill="#241812" /><circle cx="-14" cy="-116" r="2.200" fill="#ffd95a" />
        <g transform="translate(9 -120)"><Visage humeur={humeur} /></g>
      </g>
    </svg>
  );
}
