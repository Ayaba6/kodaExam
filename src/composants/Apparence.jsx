import { useEffect, useState } from 'react';
import { choisirTheme, estSombre, lireTheme, suivreNuit } from '../lib/theme.js';
import Icone from './Icone.jsx';

// Un seul bouton à activer : le soleil pour le clair, la lune pour le sombre. Sans choix, l'appli suit le téléphone.
export default function Apparence() {
  const [theme, setTheme] = useState(lireTheme), [, revoir] = useState(0), sombre = estSombre(theme);
  useEffect(() => suivreNuit(() => revoir((n) => n + 1)), []);
  const choisir = (t) => { choisirTheme(t); setTheme(t); };
  return (
    <section className="s-apparence">
      <h2>Apparence</h2>
      <div>
        <button type="button" role="switch" aria-checked={sombre} aria-label="Mode sombre" title={sombre ? 'Passer en clair' : 'Passer en sombre'} className="s-soleil" onClick={() => choisir(sombre ? 'clair' : 'sombre')}><i aria-hidden="true" /><Icone nom="soleil" /><Icone nom="lune" /></button>
        {theme !== 'auto' && <button type="button" className="s-auto" title="Suivre le téléphone" aria-label="Suivre le réglage du téléphone" onClick={() => choisir('auto')}><Icone nom="telephone" /></button>}
      </div>
    </section>
  );
}
