import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { demander } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import { nouvelId } from '../lib/journal.js';
import { chemin } from '../lib/feuille.js';
import { alleger, effacer, garderEnvoi, lireEnvoi, MAX, monter } from '../lib/photos.js';
import { date, erreurAdmin, s, Souci, useBase } from '../admin/commun.jsx';
import Galerie, { GENRES, ouEst } from '../admin/Galerie.jsx';
import Icone from '../composants/Icone.jsx';
import { chapitresDe } from './rangement.js';

const ETATS = { recu: 'Reçu', en_cours: 'En cours', fini: 'Terminé' };
const neuf = (lieu = '', genre = 'cours') => ({ id: nouvelId(), lieu, genre, note: '', photos: [] });

// Le professeur n'a pas le temps d'écrire : il photographie, et l'administrateur met au propre.
export default function Photos({ m, choix }) {
  const { eleve } = useDonnees(), [params] = useSearchParams(), voulu = params.get('lieu') ?? '', cle = `${eleve.id}:${m.id}`;
  const liste = useBase('prof_depots', { p_matiere: m.id }), [envoi, setEnvoi] = useState(null), [message, setMessage] = useState(null), [occupe, setOccupe] = useState(false), camera = useRef(null), galerie = useRef(null), chapitres = chapitresDe(m);
  useEffect(() => {
    let ici = true;
    const lieux = chapitres.flatMap((c) => [`chapitre:${c.lecons[0].id}`, ...c.lecons.map((x) => `lecon:${x.id}`)]), lieu = lieux.includes(voulu) ? voulu : '';
    lireEnvoi(cle).then((x) => { if (ici) setEnvoi(x?.photos?.length ? x : neuf(lieu)); });
    return () => { ici = false; };
  }, [cle, voulu]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (envoi) garderEnvoi(cle, envoi.photos.length ? envoi : null); }, [cle, envoi]);
  const mettre = (x) => setEnvoi((e) => ({ ...e, ...x }));

  async function prendre(e) {
    const fichiers = [...e.target.files], place = MAX - envoi.photos.length; e.target.value = '';
    if (!fichiers.length) return;
    setOccupe(true); setMessage({ t: 'Préparation des photos…' });
    let rates = 0;
    for (const f of fichiers.slice(0, place)) { // une par une : un petit téléphone n'en ouvre pas dix à la fois
      try { const blob = await alleger(f); setEnvoi((x) => ({ ...x, photos: [...x.photos, { id: nouvelId(), blob }] })); } catch { rates++; }
    }
    setOccupe(false);
    const dits = [rates && `${rates} image${s(rates)} illisible${s(rates)} : reprenez la photo.`, fichiers.length > place && `${MAX} photos au plus par envoi. Envoyez celles-ci, puis continuez.`].filter(Boolean);
    setMessage(dits.length ? { non: true, t: dits.join(' ') } : null);
  }
  function enlever(p) {
    if (p.montee) effacer([chemin(eleve.id, envoi.id, p.id)]);
    mettre({ photos: envoi.photos.filter((x) => x !== p) });
  }
  async function envoyer(e) {
    e.preventDefault();
    setOccupe(true);
    const n = envoi.photos.length, [portee, ou = ''] = envoi.lieu ? envoi.lieu.split(':') : ['matiere'];
    let error = null;
    for (const [i, p] of envoi.photos.entries()) {
      setMessage({ t: `Envoi de la photo ${i + 1} sur ${n}…` });
      if (!p.montee) error = await monter(chemin(eleve.id, envoi.id, p.id), p.blob);
      if (error) break;
      setEnvoi((x) => ({ ...x, photos: x.photos.map((y) => (y.id === p.id ? { ...y, montee: true } : y)) }));
    }
    if (!error) ({ error } = await demander((b) => b.rpc('prof_deposer', { p_id: envoi.id, p_matiere: m.id, p_portee: portee, p_cle: ou, p_genre: envoi.genre, p_note: envoi.note, p_photos: envoi.photos.map((p) => chemin(eleve.id, envoi.id, p.id)) })));
    setOccupe(false);
    if (error) {
      // La base ne retrouve pas une photo qu'on croyait arrivée : on les renvoie toutes au prochain essai.
      if (error.message === 'photos_manquantes') setEnvoi((x) => ({ ...x, photos: x.photos.map((y) => ({ ...y, montee: false })) }));
      setMessage({ non: true, t: `${erreurAdmin(error)} Vos photos restent sur cet appareil.` }); return;
    }
    setMessage({ t: `Envoyé : ${n} photo${s(n)}. L'administrateur va les mettre au propre.` });
    setEnvoi(neuf(envoi.lieu, envoi.genre)); liste.relire();
  }
  async function retirer(d) {
    setOccupe(true);
    let { error } = await effacer(d.photos);
    if (!error) ({ error } = await demander((b) => b.rpc('supprimer_depot', { p_id: d.id })));
    setOccupe(false); setMessage(error ? { non: true, t: erreurAdmin(error) } : { t: 'Envoi retiré.' }); liste.relire();
  }
  const n = envoi?.photos.length ?? 0, plein = n >= MAX;
  return (
    <>
      <div className="a-haut"><div><h1>Photos</h1><p>Pas le temps d'écrire ? Photographiez vos feuilles, nous les mettons au propre.</p></div>{choix}</div>
      {!envoi ? <p role="status">Chargement…</p> : <form className="a-carte f-envoi" onSubmit={envoyer}>
        <fieldset><legend>Que photographiez-vous ?</legend><div className="rang f-genres">{Object.entries(GENRES).map(([k, t]) => <button type="button" key={k} aria-pressed={envoi.genre === k} onClick={() => mettre({ genre: k })}>{t}</button>)}</div></fieldset>
        <label>Pour quel chapitre ou quelle leçon ?<select className="liste" value={envoi.lieu} onChange={(e) => mettre({ lieu: e.target.value })}>
          <option value="">Toute la matière : {m.nom}</option>
          {chapitres.map((c, i) => <optgroup key={i} label={`Chapitre ${i + 1} : ${c.t}`}><option value={`chapitre:${c.lecons[0].id}`}>Tout le chapitre {i + 1}</option>{c.lecons.map((x) => <option key={x.id} value={`lecon:${x.id}`}>{x.t}</option>)}</optgroup>)}
        </select></label>
        <div className="f-prendre"><button type="button" className="principal" disabled={occupe || plein} onClick={() => camera.current.click()}><Icone nom="photo" />Prendre une photo</button><button type="button" disabled={occupe || plein} onClick={() => galerie.current.click()}>Choisir dans la galerie</button>
          <input ref={camera} type="file" accept="image/*" capture="environment" hidden onChange={prendre} /><input ref={galerie} type="file" accept="image/*" multiple hidden onChange={prendre} /></div>
        <p>Une page par photo, bien à plat, à la lumière. Cachez les noms des élèves.</p>
        {n > 0 && <ol className="f-photos">{envoi.photos.map((p, i) => <li key={p.id}><Apercu blob={p.blob} n={i + 1} /><button type="button" disabled={occupe} onClick={() => enlever(p)} aria-label={`Enlever la photo ${i + 1}`}><Icone nom="fermer" /></button></li>)}</ol>}
        <label>Un mot pour l'administrateur (facultatif)<textarea maxLength="500" value={envoi.note} placeholder={envoi.genre === 'examen' ? 'Exemple : BEPC 2024, 2nd tour, avec le corrigé' : 'Exemple : remplacer les exercices 2 et 3'} onChange={(e) => mettre({ note: e.target.value })} /></label>
        <button className="principal" disabled={occupe || !n}>{n ? `Envoyer ${n} photo${s(n)}` : 'Envoyer'}</button>
      </form>}
      <p className={`message f-dit ${message?.non ? 'non' : ''}`} role="status">{message?.t}</p>
      <section className="a-carte"><h2>Mes envois en {m.nom}</h2>
        {liste.erreur && <Souci erreur={liste.erreur} relire={liste.relire} />}
        {liste.data?.length ? <ul className="f-envois">{liste.data.map((d) => <li key={d.id}><div className="f-tete"><strong>{ouEst(d)}</strong><em data-etat={d.statut}>{ETATS[d.statut]}</em></div><p>{GENRES[d.genre]}, {date(d.cree_le)}</p>{d.note && <p>« {d.note} »</p>}{d.reponse && <p className="p-info">Réponse : {d.reponse}</p>}
          <Galerie d={d} />{d.statut === 'recu' && <Sur mot="Retirer cet envoi" oui="Oui, retirer" occupe={occupe} agir={() => retirer(d)} />}</li>)}</ul> : !liste.erreur && <p>{liste.data ? 'Aucun envoi pour le moment.' : 'Chargement…'}</p>}</section>
    </>
  );
}

function Apercu({ blob, n }) {
  const [url, setUrl] = useState('');
  useEffect(() => { const u = URL.createObjectURL(blob); setUrl(u); return () => URL.revokeObjectURL(u); }, [blob]);
  return url && <img src={url} alt={`Photo ${n}`} />;
}
// Un geste qui efface se confirme.
export function Sur({ mot, oui, occupe, agir }) {
  const [sur, setSur] = useState(false);
  return sur ? <div className="rang"><button type="button" className="k-stop" disabled={occupe} onClick={agir}>{oui}</button><button type="button" onClick={() => setSur(false)}>Non</button></div> : <div className="rang"><button type="button" onClick={() => setSur(true)}>{mot}</button></div>;
}
