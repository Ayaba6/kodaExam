import { useEffect, useRef, useState } from 'react';
import { Html } from './Maths.jsx';
import Icone from './Icone.jsx';
import Idee from './Idee.jsx';
import Regles from './Regles.jsx';
import { IDEES } from '../maths/idees/index.js';

// Le cours en cartes : une seule chose à la fois. La couleur dit toujours de quoi il s'agit.
export default function Lecon({ id, p, astuce, ensemble, continuer, toutVoir }) {
  const [n, setN] = useState(0), haut = useRef(null), avant = useRef(0);
  const cartes = [
    { type: 'idee', titre: 'L\'idée', anime: !!IDEES[id], corps: IDEES[id] ? <Idee id={id} texte={p.idee} /> : <Html de="p" className="l-grand" texte={p.idee} /> },
    { type: 'retenir', titre: 'À savoir par cœur', corps: <Regles regles={p.regles} /> },
    ...p.methodes.map((m) => ({ type: 'methode', titre: m.quand, corps: <><p>Toujours ces étapes, dans cet ordre.</p><ol className="l-etapes">{m.etapes.map((x, i) => <li key={x}><b aria-hidden="true">{i + 1}</b><Html texte={x} /></li>)}</ol></> })),
    ...(astuce ? [{ type: 'astuce', titre: 'L\'astuce', corps: <Html de="p" className="l-grand" texte={astuce} /> }] : []),
    { type: 'ensemble', nu: true, corps: ensemble },
    ...(p.pieges.length ? [{ type: 'piege', titre: p.pieges.length > 1 ? 'Les pièges' : 'Le piège', corps: <ul className="l-pieges">{p.pieges.map((x) => <Html de="li" key={x} texte={x} />)}</ul> }] : []),
    { type: 'fin', titre: 'À toi de jouer', corps: <p className="l-grand">Tu as vu l'essentiel. Réussis 3 exercices et la suite s'ouvre. Avec 5 de suite, tu gagnes 3 étoiles.</p> },
  ];
  const c = cartes[n], dernier = n === cartes.length - 1;
  useEffect(() => {
    if (avant.current === n) return;
    avant.current = n; haut.current.focus({ preventScroll: true }); haut.current.scrollIntoView({ block: 'start' });
  }, [n]);
  return (
    <div className="l-lecon">
      <div className="l-haut" ref={haut} tabIndex={-1} aria-label={`Carte ${n + 1} sur ${cartes.length}`}>
        <span className="l-pas" aria-hidden="true">{cartes.map((x, i) => <i key={i} data-type={x.type} className={i <= n ? 'vu' : ''} />)}</span>
        <span>{n + 1} sur {cartes.length}</span>
      </div>
      <section className={`l-carte ${c.nu ? 'l-nue' : c.anime ? 'l-animee' : ''}`} data-type={c.type} key={n}>
        {!c.nu && <h2><Icone nom={c.type} />{c.titre}</h2>}
        {c.corps}
      </section>
      <div className="l-boutons">
        {n > 0 && <button onClick={() => setN(n - 1)}>Retour</button>}
        <button className="principal" onClick={() => (dernier ? continuer() : setN(n + 1))}>{dernier ? 'Commencer les exercices' : 'Suivant'}</button>
      </div>
      <button className="l-lien" onClick={toutVoir}>Voir tout le cours sur une page</button>
    </div>
  );
}
