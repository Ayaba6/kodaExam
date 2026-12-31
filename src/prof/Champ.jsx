import { useId, useRef } from 'react';
import { Html } from '../composants/Maths.jsx';
import Icone from '../composants/Icone.jsx';
import { rendre } from '../matieres/retouches.js';

const BOUTONS = [['gras', 'Gras'], ['souligné', 'Souligné'], ['indice', 'Indice'], ['racine', '√'], ['vecteur', 'Vecteur']];
const SIGNES = /\[(?:gras|souligné|italique|indice|racine|vecteur): |\[dessin \d/;

// Un texte à corriger. Les signes s'ajoutent avec les boutons, et l'aperçu montre ce que verra l'élève.
export function Champ({ label, nom = label, valeur, changer, id, tables, change, origine }) {
  const zone = useRef(null), cle = useId();
  const poser = (x) => {
    const z = zone.current, [a, b] = [z.selectionStart, z.selectionEnd], dedans = valeur.slice(a, b);
    changer(`${valeur.slice(0, a)}[${x}: ${dedans}]${valeur.slice(b)}`);
    requestAnimationFrame(() => { z.focus(); const p = a + x.length + 3; z.setSelectionRange(p, p + dedans.length); });
  };
  return (
    <div className="p-champ">
      {label && <label htmlFor={cle}>{label}{change && <em>Modifié</em>}</label>}
      <textarea ref={zone} id={cle} aria-label={label ? undefined : nom} rows={1} value={valeur} onChange={(e) => changer(e.target.value)} />
      <div className="p-signes" role="group" aria-label="Mettre en forme">{BOUTONS.map(([x, t]) => <button type="button" key={x} onMouseDown={(e) => e.preventDefault()} onClick={() => poser(x)}>{t}</button>)}{change && origine !== undefined && <button type="button" onClick={() => changer(origine)}><Icone nom="revoir" />Texte d'origine</button>}</div>
      {SIGNES.test(valeur) && <div className="p-vu"><small>L'élève verra</small><Html de="div" texte={rendre(id, valeur, tables)} /></div>}
    </div>
  );
}

// Une liste de textes : on ajoute, on enlève, on change l'ordre.
export function Liste({ titre, aide, valeurs, changer, mot, ajouter, min = 1, max = 20, change, origine, ...reste }) {
  const mettre = (i, t) => changer(valeurs.map((x, k) => (k === i ? t : x)));
  const monter = (i) => changer(valeurs.map((x, k) => (k === i - 1 ? valeurs[i] : k === i ? valeurs[i - 1] : x)));
  return (
    <fieldset className="p-liste">
      <legend>{titre}{change && <em>Modifié</em>}</legend>
      {aide && <p>{aide}</p>}
      <ol>{valeurs.map((x, i) => (
        <li key={i}><Champ {...reste} nom={`${mot} ${i + 1}`} valeur={x} changer={(t) => mettre(i, t)} />
          <div className="p-outils">{i > 0 && <button type="button" aria-label={`Monter : ${mot} ${i + 1}`} onClick={() => monter(i)}><Icone nom="monter" /></button>}{valeurs.length > min && <button type="button" aria-label={`Enlever : ${mot} ${i + 1}`} onClick={() => changer(valeurs.filter((_, k) => k !== i))}><Icone nom="fermer" /></button>}</div></li>))}</ol>
      <div className="rang">{valeurs.length < max && <button type="button" onClick={() => changer([...valeurs, ''])}>{ajouter}</button>}{change && origine && <button type="button" onClick={() => changer(origine)}>Texte d'origine</button>}</div>
    </fieldset>
  );
}
