import { useState } from 'react';
import { matiere, NOMS } from '../matieres/liste.js';
import { chapitresDe } from '../prof/rangement.js';
import { adresses } from '../lib/photos.js';
import { erreurAdmin, s } from './commun.jsx';

export const GENRES = { cours: 'Cours', exercice: 'Exercices', examen: 'Sujet d\'examen' };
export const ouEst = (d) => (d.portee === 'lecon' ? NOMS[d.cle] ?? d.cle : d.portee === 'chapitre' ? `Chapitre : ${chapitresDe(matiere(d.matiere)).find((c) => c.lecons[0].id === d.cle)?.t ?? d.cle}` : 'Toute la matière');

// Les photos ne se chargent qu'à la demande : elles coûtent des mégas. Une photo s'ouvre en grand dans un autre onglet.
export default function Galerie({ d, telecharger }) {
  const [urls, setUrls] = useState(null), [etat, setEtat] = useState(''), [occupe, setOccupe] = useState(false), n = d.photos.length;
  async function voir() {
    if (urls) { setUrls(null); return; }
    setOccupe(true); setEtat('');
    const { data, error } = await adresses(d.photos);
    setOccupe(false);
    if (error) setEtat(erreurAdmin(error)); else setUrls(data);
  }
  async function prendre() {
    setOccupe(true); setEtat('Téléchargement…');
    try {
      const { data, error } = await adresses(d.photos);
      if (error) throw error;
      for (const [i, u] of data.entries()) {
        const r = await fetch(u);
        if (!r.ok) throw new Error('photo');
        const lien = document.createElement('a'), url = URL.createObjectURL(await r.blob());
        lien.href = url; lien.download = [d.matiere, d.portee === 'matiere' ? 'matiere' : `${d.portee}-${d.cle}`, d.genre, d.id.slice(0, 4), i + 1].join('_') + '.jpg'; lien.click();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        await new Promise((ok) => { setTimeout(ok, 300); }); // sinon le navigateur en saute
      }
      setEtat(`${n} photo${s(n)} dans vos téléchargements.`);
    } catch (e) { setEtat(e.message === 'photo' ? 'Une photo n\'est pas arrivée. Réessayez.' : erreurAdmin(e)); }
    setOccupe(false);
  }
  return (
    <div className="f-galerie">
      <div className="rang"><button type="button" disabled={occupe} aria-expanded={!!urls} onClick={voir}>{urls ? 'Cacher les photos' : `Voir ${n > 1 ? `les ${n} photos` : 'la photo'}`}</button>{telecharger && <button type="button" disabled={occupe} onClick={prendre}>Télécharger</button>}</div>
      <p role="status">{etat}</p>
      {urls && <ol className="f-photos">{urls.map((u, i) => <li key={d.photos[i]}>{u ? <a href={u} target="_blank" rel="noreferrer"><img src={u} alt={`Photo ${i + 1}, ouvrir en grand`} /></a> : <span>Photo effacée</span>}</li>)}</ol>}
    </div>
  );
}
