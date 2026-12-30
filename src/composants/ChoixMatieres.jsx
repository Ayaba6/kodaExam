import Icone from './Icone.jsx';

// Plusieurs matières à choisir, chacune dans sa couleur.
export default function ChoixMatieres({ liste, choix, changer }) {
  return (
    <div className="k-choix" role="group" aria-label="Matières">
      {liste.map((m) => { const pris = choix.includes(m.id); return <button type="button" key={m.id} aria-pressed={pris} style={{ '--c': m.couleur }} onClick={() => changer(pris ? choix.filter((x) => x !== m.id) : [...choix, m.id])}><i aria-hidden="true">{pris && <Icone nom="coche" />}</i>{m.nom}</button>; })}
    </div>
  );
}
