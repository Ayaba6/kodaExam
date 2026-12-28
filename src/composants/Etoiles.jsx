// Trois étoiles par leçon, d'après les 5 derniers exercices : 1 juste, 3 justes, puis 5 sur 5.
export const etoiles = (resultats) => { const b = resultats.slice(0, 5).filter(Boolean).length; return b >= 5 ? 3 : b >= 3 ? 2 : b ? 1 : 0; };
const CHEMIN = 'M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17.600 6 20.900l1.300-6.700-5-4.700 6.800-.8z';
export default function Etoiles({ n }) {
  return (
    <span className="s-etoiles">
      <span className="cache">{n} étoile{n > 1 ? 's' : ''} sur 3</span>
      {[1, 2, 3].map((k) => <svg key={k} viewBox="0 0 24 24" aria-hidden="true" className={k <= n ? 'pleine' : ''} style={{ '--i': k }}><path d={CHEMIN} /></svg>)}
    </span>
  );
}
