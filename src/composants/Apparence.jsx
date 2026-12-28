import { useState } from 'react';
import { choisirTheme, lireTheme, THEMES } from '../lib/theme.js';
import Icone from './Icone.jsx';

export default function Apparence() {
  const [theme, setTheme] = useState(lireTheme);
  return (
    <section className="s-apparence">
      <h2 id="apparence">Apparence</h2>
      <div role="group" aria-labelledby="apparence">
        {THEMES.map(([k, nom, icone]) => <button key={k} type="button" aria-pressed={theme === k} onClick={() => { choisirTheme(k); setTheme(k); }}><Icone nom={icone} />{nom}</button>)}
      </div>
      <p>{theme === 'auto' ? 'L\'appli suit le réglage de ton téléphone.' : theme === 'sombre' ? 'Fond sombre : plus doux pour les yeux le soir.' : 'Fond clair : plus lisible en plein jour.'}</p>
    </section>
  );
}
