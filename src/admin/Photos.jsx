import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MATIERES } from '../matieres/liste.js';
import { demander } from '../lib/supabase.js';
import { effacer } from '../lib/photos.js';
import { Sur } from '../prof/Photos.jsx';
import Galerie, { GENRES, ouEst } from './Galerie.jsx';
import { date, erreurAdmin, Matieres, nombre, Souci, useBase } from './commun.jsx';
import '../prof.css';

const FILTRES = [['recu', 'À faire'], ['en_cours', 'En cours'], ['fini', 'Terminés']], VIDES = { recu: 'Rien à faire : aucune photo en attente.', en_cours: 'Aucun envoi en cours.', fini: 'Aucun envoi terminé.' };

// Les photos des professeurs, à mettre au propre.
export default function Photos() {
  const [statut, setStatut] = useState('recu'), [mat, setMat] = useState(''), { data, erreur, relire } = useBase('admin_depots', { p_statut: statut, p_matiere: mat }), [message, setMessage] = useState(null), [occupe, setOccupe] = useState(false);
  async function agir(f, dit) {
    setOccupe(true); setMessage(null);
    const { error } = await f();
    setOccupe(false); setMessage(error ? { non: true, t: erreurAdmin(error) } : { t: dit }); relire();
  }
  const passer = (d, p_statut, dit, p_reponse = d.reponse) => agir(() => demander((b) => b.rpc('admin_depot_statut', { p_id: d.id, p_statut, p_reponse })), dit);
  const supprimer = (d) => agir(async () => { const r = await effacer(d.photos); return r.error ? r : demander((b) => b.rpc('supprimer_depot', { p_id: d.id })); }, 'Envoi effacé.');
  const lignes = data?.lignes.filter((d) => d.statut === statut);
  return (
    <>
      <Link className="a-retour" to="/admin/professeurs">Professeurs</Link>
      <div className="a-haut"><div><h1>Photos des professeurs</h1><p>Des cours, des exercices et des sujets à mettre au propre</p></div>
        <select className="liste p-matiere" aria-label="Matière" value={mat} onChange={(e) => setMat(e.target.value)}><option value="">Toutes les matières</option>{MATIERES.map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}</select></div>
      <div className="k-filtres" role="group" aria-label="État">{FILTRES.map(([k, t]) => <button key={k} aria-pressed={statut === k} onClick={() => setStatut(k)}>{t}{data && ` (${nombre(data.nombres[k])})`}</button>)}</div>
      <p className={`message a-dit ${message?.non ? 'non' : ''}`} role="status">{message?.t}</p>
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!data ? !erreur && <p role="status">Chargement…</p> : !lignes.length ? <p className="a-vide">{VIDES[statut]}</p> : lignes.map((d) => (
        <article className="a-carte f-recu" key={d.id}>
          <div className="f-tete"><h2>{ouEst(d)}</h2><Matieres ids={[d.matiere]} /></div>
          <p>{GENRES[d.genre]}, envoyé par {d.auteur ?? 'un compte supprimé'}, {date(d.cree_le)}</p>
          {d.note && <p className="p-info">{d.note}</p>}
          <Galerie d={d} telecharger />
          {d.portee !== 'matiere' && d.genre !== 'examen' && <p><a href={`/professeur/cours/${d.cle}`} target="_blank" rel="noreferrer">Ouvrir {d.portee === 'lecon' ? 'la leçon' : 'la première leçon du chapitre'} dans un autre onglet</a></p>}
          {d.genre === 'examen' && statut !== 'fini' && <p>Un sujet d'examen ne s'écrit pas dans l'appli : téléchargez les photos et donnez-les à la personne qui prépare les examens.</p>}
          {statut === 'recu' && <div className="rang"><button className="principal" disabled={occupe} onClick={() => passer(d, 'en_cours', 'C\'est noté : en cours.')}>Je m'en occupe</button></div>}
          {statut === 'en_cours' && <Finir occupe={occupe} finir={(mot) => passer(d, 'fini', 'Terminé. Le professeur le voit dans son espace.', mot)} rendre={() => passer(d, 'recu', 'Remis dans « À faire ».')} />}
          {statut === 'fini' && d.reponse && <p>Votre réponse : {d.reponse}</p>}
          {statut === 'fini' && <Sur mot="Effacer les photos" oui="Oui, effacer pour toujours" occupe={occupe} agir={() => supprimer(d)} />}
        </article>))}
    </>
  );
}

function Finir({ occupe, finir, rendre }) {
  const [mot, setMot] = useState('');
  return (
    <form className="f-finir" onSubmit={(e) => { e.preventDefault(); finir(mot); }}>
      <label>Un mot pour le professeur (facultatif)<input maxLength="500" value={mot} placeholder="Exemple : c'est en ligne, relisez la leçon" onChange={(e) => setMot(e.target.value)} /></label>
      <div className="rang"><button className="principal" disabled={occupe}>C'est terminé</button><button type="button" disabled={occupe} onClick={rendre}>Remettre à faire</button></div>
    </form>
  );
}
