// La troupe des cours animés. Un personnage est posé sur ses pieds, en (0, 0), et mesure 126 de haut.
export const GENS = {
  awa: { nom: 'Awa', ton: 1.3, peau: '#8d5a3b', ombre: '#6f4329', haut: '#ffc933', bas: '#e8622c' },
  issa: { nom: 'Issa', ton: 0.9, peau: '#6f4328', ombre: '#54301b', haut: '#e2c078', bas: '#2b479f' },
  prof: { nom: 'Madame Zongo', ton: 1.08, peau: '#7d4b2f', ombre: '#5f361f', haut: '#7a35c9', bas: '#5b22a0' },
};
// Chaque bras : le coude, puis la main. Le bras gauche est écrit comme le droit, en miroir.
const POSES = {
  repos: [[25, -60, 24, -41], [25, -60, 24, -41]],
  explique: [[29, -62, 42, -74], [28, -60, 34, -46]],
  montre: [[31, -78, 48, -92], [25, -60, 24, -41]],
  bravo: [[31, -92, 33, -118], [31, -92, 33, -118]],
  pense: [[30, -58, 11, -82], [25, -58, 6, -56]],
  oups: [[33, -82, 20, -100], [33, -82, 20, -100]],
};

const SOURCILS = { surpris: 'M-12 -13Q-8 -17 -4 -14M4 -14Q8 -17 12 -13', triste: 'M-12 -9L-4 -13M4 -13L12 -9', pense: 'M-12 -12H-4M4 -14Q8 -17 12 -13' };
const BOUCHES = { content: 'M-7 8Q0 15 7 8', triste: 'M-6 13Q0 7 6 13', pense: 'M-5 10H5' };
// Un visage, pour une personne comme pour un objet qui parle.
export function Visage({ humeur = 'content', parle }) {
  return (
    <g className="a-visage">
      {humeur === 'rit' ? <path d="M-12 -2Q-8 -8 -4 -2M4 -2Q8 -8 12 -2" className="a-trait" />
        : <g className="a-yeux">{[-8, 8].map((x) => <g key={x}><ellipse cx={x} cy="-3" rx="4.6" ry={humeur === 'surpris' ? 6.4 : 5.4} fill="#fff" /><circle cx={x + (humeur === 'pense' ? 1.6 : 0)} cy={humeur === 'pense' ? -5.6 : -2.4} r="2.7" fill="#1c1430" /></g>)}</g>}
      {SOURCILS[humeur] && <path d={SOURCILS[humeur]} className="a-trait" />}
      {parle ? <ellipse className="a-bouche" cx="0" cy="10" rx="5.5" ry="4.6" fill="#5b1220" />
        : humeur === 'surpris' ? <ellipse cx="0" cy="11" rx="3.4" ry="4.4" fill="#5b1220" />
          : humeur === 'rit' ? <path d="M-8 6H8Q6 16 0 16Q-6 16 -8 6Z" fill="#5b1220" /> : <path d={BOUCHES[humeur] ?? BOUCHES.content} className="a-trait" />}
    </g>
  );
}

export default function Perso({ qui, humeur, pose = 'repos', parle }) {
  const { peau, ombre, haut, bas } = GENS[qui], bras = POSES[pose] ?? POSES.repos, robe = qui !== 'issa';
  return (
    <g className="a-perso" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="0" cy="0" rx="28" ry="4.5" fill="#0003" />
      <path d="M-8 -38V-6M8 -38V-6" stroke={peau} strokeWidth="9" />
      <path d="M-14 -2H-6M6 -2H14" stroke="#33251c" strokeWidth="7" />
      {robe ? <path d={qui === 'prof' ? 'M-15 -46L-22 -7H22L15 -46Z' : 'M-15 -46L-24 -20H24L15 -46Z'} fill={bas} /> : <path d="M-15 -46H15L16 -20H2L0 -32L-2 -20H-16Z" fill={bas} />}
      {/* Le pagne tissé de Madame Zongo. */}
      {qui === 'prof' && <path d="M-18 -30H18M-20 -20H20M-21 -12H21" stroke="#ffc933" strokeWidth="2.2" />}
      <path d="M-5 -92H5V-74H-5Z" fill={ombre} />
      <path d="M-17 -76Q0 -83 17 -76L15 -42Q0 -38 -15 -42Z" fill={haut} />
      {qui === 'issa' && <path d="M-6 -79L0 -71L6 -79M0 -70V-44" stroke="#a98338" strokeWidth="1.8" fill="none" />}
      {qui === 'prof' && <path d="M-9 -79Q0 -66 9 -79" stroke="#ffc933" strokeWidth="2.6" fill="none" />}
      <g className="a-tete">
        {qui === 'awa' && <><circle cx="-19" cy="-122" r="10.5" fill="#241812" /><circle cx="19" cy="-122" r="10.5" fill="#241812" /><circle cx="-14" cy="-115" r="3" fill="#ff5b7f" /><circle cx="14" cy="-115" r="3" fill="#ff5b7f" /></>}
        <circle cx="-20" cy="-101" r="4" fill={ombre} /><circle cx="20" cy="-101" r="4" fill={ombre} />
        <ellipse cx="0" cy="-103" rx="20" ry="21" fill={peau} />
        {qui === 'awa' && <><path d="M-20 -106C-20 -132 20 -132 20 -106C12 -118 -12 -118 -20 -106Z" fill="#241812" /><circle cx="-20" cy="-95" r="2.2" fill="#ffd95a" /><circle cx="20" cy="-95" r="2.2" fill="#ffd95a" /></>}
        {qui === 'issa' && <path d="M-20 -105C-22 -132 22 -132 20 -105C17 -113 14 -116 10 -116H-10C-14 -116 -17 -113 -20 -105Z" fill="#1c130e" />}
        {qui === 'prof' && <><path d="M-21 -107C-25 -139 25 -139 21 -107C10 -119 -10 -119 -21 -107Z" fill="#ff8a1f" /><path d="M-19 -115Q0 -127 19 -115M-15 -123Q0 -133 15 -123" stroke="#ffd95a" strokeWidth="2.4" fill="none" /><circle cx="15" cy="-129" r="7" fill="#ff8a1f" /><circle cx="22" cy="-123" r="5" fill="#e8622c" /></>}
        <g transform="translate(0 -99)"><Visage humeur={humeur} parle={parle} />
          {qui === 'prof' && <path d="M-14.5 -3a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M1.5 -3a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M-1.5 -3H1.5" stroke="#ffe9a8" strokeWidth="1.5" fill="none" />}</g>
      </g>
      <g className="a-bras" key={pose} fill="none">
        {bras.map(([a, b, c, d], i) => { const s = i ? -1 : 1; return <g key={i}><path d={`M${16 * s} -70L${a * s} ${b}L${c * s} ${d}`} stroke={peau} strokeWidth="8.5" /><path d={`M${16 * s} -70L${(16 + (a - 16) * 0.75) * s} ${-70 + (b + 70) * 0.75}`} stroke={haut} strokeWidth="12" /></g>; })}
      </g>
    </g>
  );
}
