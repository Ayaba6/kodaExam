import { useState } from 'react';
import { Link } from 'react-router-dom';
import { titreOrigine, unite } from '../matieres/liste.js';
import { retoucheDe } from '../matieres/lots.js';
import { demander } from '../lib/supabase.js';
import { poserIci } from '../lib/retouches.js';
import { erreurAdmin } from '../admin/commun.jsx';
import Icone from '../composants/Icone.jsx';

const chapitresDe = (m) => {
  if (m.programme) return m.programme.flatMap((x) => x.chapitres.filter((c) => c.lecons.length).map((c) => ({ t: c.t, periode: x.t, lecons: c.lecons })));
  let i = 0;
  return m.parties.map(([t, n]) => { i += n; return { t, lecons: m.chapitres.slice(i - n, i) }; });
};
const sans = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Tous les chapitres de la matière, avec leurs leçons.
export default function Cours({ m, choix }) {
  const [mot, setMot] = useState(''), [, refaire] = useState(0), l = chapitresDe(m), cherche = sans(mot.trim());
  const vus = l.map((c, n) => ({ ...c, n, lecons: !cherche || sans(c.t).includes(cherche) ? c.lecons : c.lecons.filter((x) => sans(x.t).includes(cherche)) })).filter((c) => c.lecons.length);
  const changees = m.chapitres.filter((c) => retoucheDe(c.id)).length;
  return (
    <>
      <div className="a-haut"><div><h1>Cours de {m.nom}</h1><p>{l.length} chapitres, {m.chapitres.length} leçons{changees > 0 && `, ${changees} déjà modifiée${changees > 1 ? 's' : ''}`}</p></div>{choix}</div>
      <input className="k-cherche" type="search" aria-label="Chercher une leçon" placeholder="Chercher un chapitre ou une leçon" value={mot} onChange={(e) => setMot(e.target.value)} />
      {!vus.length && <p className="a-vide">Aucune leçon trouvée.</p>}
      <div className="p-chapitres">{vus.map((c) => (
        <section className="a-carte" key={c.n}>
          <Titre m={m} genre="chapitres" cle={l[c.n].lecons[0].id} t={c.t} sur={`Chapitre ${c.n + 1}${c.periode ? `, ${c.periode}` : ''}`} fait={() => refaire((x) => x + 1)} />
          <ul>{c.lecons.map((x) => <li key={x.id}><Link to={`/professeur/cours/${x.id}`}><span>{x.t}</span>{retoucheDe(x.id) && <em>Modifiée</em>}<Icone nom="avant" /></Link></li>)}</ul>
        </section>))}</div>
      <p className="p-info">Les examens blancs ne se modifient pas ici. Pour une erreur dans un examen, écrivez à l'administrateur.</p>
    </>
  );
}

// Un titre qui se change sur place. Vide, il redevient le titre d'origine.
export function Titre({ m, genre, cle, t, sur, fait, grand }) {
  const [ici, setIci] = useState(false), [mot, setMot] = useState(t), [etat, setEtat] = useState(''), [occupe, setOccupe] = useState(false), H = grand ? 'h1' : 'h2', quoi = genre === 'chapitres' ? 'le chapitre' : unite(m) === 'leçon' ? 'la leçon' : 'cette leçon';
  async function garder(e) {
    e.preventDefault();
    setOccupe(true); setEtat('');
    const nom = `titres-${m.id}`, avant = await demander((b) => b.rpc('prof_lecon', { p_cle: nom }));
    let { error } = avant;
    if (!error) {
      const d = structuredClone(avant.data.donnees), neuf = mot.replace(/\s+/g, ' ').trim();
      d[genre] = { ...d[genre] };
      if (!neuf || neuf === titreOrigine(m.id, genre, cle)) delete d[genre][cle]; else d[genre][cle] = neuf;
      if (!Object.keys(d[genre]).length) delete d[genre];
      ({ error } = await demander((b) => b.rpc('prof_enregistrer', { p_cle: nom, p_donnees: d, p_version: avant.data.version })));
      if (!error) poserIci(nom, d);
    }
    setOccupe(false);
    if (error) { setEtat(erreurAdmin(error)); return; }
    setIci(false); fait();
  }
  if (!ici) return <div className="p-titre-l"><div>{sur && <p>{sur}</p>}<H>{t}</H></div><button onClick={() => { setMot(t); setIci(true); }} aria-label={`Renommer : ${t}`}><Icone nom="ensemble" />Renommer</button></div>;
  return (
    <form className="p-renommer" onSubmit={garder}>
      <label>Nouveau nom pour {quoi}<input autoFocus value={mot} maxLength="80" onChange={(e) => setMot(e.target.value)} /></label>
      <div className="rang"><button className="principal" disabled={occupe}>Publier</button><button type="button" onClick={() => setIci(false)}>Annuler</button></div>
      <p className="message non" role="status">{etat}</p>
    </form>
  );
}
