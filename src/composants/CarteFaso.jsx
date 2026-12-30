import { CARTE, CONTOUR, LIEUX, situer, TRAJETS } from '../lib/voyage.js';

const [L, H] = CARTE, route = (l) => l.map((id, i) => { const [x, y] = situer(id); return `${i ? 'L' : 'M'}${x} ${y}`; }).join('');
// La carte du pays, avec un losange par lieu : en couleur quand sa carte postale est gagnée.
// Avec « choisir », chaque lieu est un bouton ; « trajet » montre la route d'une matière.
export default function CarteFaso({ cartes, choisi, choisir, trajet }) {
  return (
    <svg className="v-carte" viewBox={`-6 -6 ${L + 12} ${H + 12}`} {...(choisir ? { role: 'group', 'aria-label': 'Carte du Burkina' } : { 'aria-hidden': true })}>
      <path className="v-pays" d={CONTOUR} />
      <path className="v-route" d={route([...(trajet ?? TRAJETS.maths), 'ouaga'])} />
      {cartes.map(({ id, gagnes }) => {
        const [x, y] = situer(id), bouton = choisir && { role: 'button', tabIndex: 0, 'aria-pressed': choisi === id, 'aria-label': `${LIEUX[id][0]}, ${gagnes.length ? 'carte gagnée' : 'carte à gagner'}`, onClick: () => choisir(id), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(id); } } };
        return <g key={id} className={`v-lieu ${gagnes.length ? 'v-gagne' : ''} ${choisi === id ? 'v-choisi' : ''}`} transform={`translate(${x} ${y})`} {...bouton}>{choisir && <circle r="17" fill="transparent" />}<path d={id === 'ouaga' ? 'M0 -14L14 0L0 14L-14 0Z' : 'M0 -9L9 0L0 9L-9 0Z'} /></g>;
      })}
    </svg>
  );
}
