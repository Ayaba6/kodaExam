// Les résultats au stylo rouge : une coche quand c'est juste, une croix quand c'est faux.
export default function Marques({ resultats, texte }) {
  return (
    <span className="s-marques">
      <span className="cache">{texte}</span>
      {resultats.map((r, i) => <i key={i} aria-hidden="true" className={r ? 'oui' : 'non'} style={{ '--i': i }} />)}
    </span>
  );
}
