import { useState } from 'react';
import { Html } from './Maths.jsx';

// Le début de la règle, pour aider la mémoire. On ne coupe jamais au milieu d'une balise.
export function debut(regle) {
  for (const coupe of [' = ', ', alors ', ' : ', ', ', ' est ', ' sont ']) {
    const i = regle.indexOf(coupe), avant = regle.slice(0, i);
    if (i > 3 && (avant.match(/<(?=\w)/g) ?? []).length === (avant.match(/<\//g) ?? []).length) return avant + coupe.trimEnd().replace(/^,$/, '');
  }
  return /</.test(regle) ? '' : regle.split(' ').slice(0, 3).join(' ');
}

// Pour apprendre par cœur : on lit, on cache, on récite, puis on touche pour vérifier.
export default function Regles({ regles }) {
  const [cachees, setCachees] = useState([]);
  const actif = cachees.length > 0;
  return (
    <>
      <ul className="l-regles">{regles.map((x, i) => (
        <li key={x}>{cachees.includes(i)
          ? <button className="l-cachee" onClick={() => setCachees(cachees.filter((k) => k !== i))}><Html texte={`${debut(x) || `Règle ${i + 1}`} …`} /><small>Récite la suite, puis touche</small></button>
          : <Html texte={x} />}</li>
      ))}</ul>
      <button className="l-tester" onClick={() => setCachees(actif ? [] : regles.map((_, i) => i))}>{actif ? 'Tout montrer' : 'Cacher pour me tester'}</button>
    </>
  );
}
