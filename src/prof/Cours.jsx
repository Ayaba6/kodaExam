import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NOMS, NOUVELLES, unite } from '../matieres/liste.js';
import { retoucheDe } from '../matieres/lots.js';
import { erreurAdmin, useBase } from '../admin/commun.jsx';
import Icone from '../composants/Icone.jsx';
import { ajouterChapitre, ajouterLecon, chapitresDe, nouvelleLecon, remettre, renommer } from './rangement.js';
import { ranger } from './publier.js';
import { Choix } from './Examens.jsx';
import { bons, Etat } from './Suivi.jsx';

const sans = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Les chapitres laissés ouverts : en revenant d'une leçon, le professeur retrouve sa place. Oublié quand l'appli se ferme.
const OUVERTS = new Set();

// Tous les chapitres de la matière. Un clic déroule les leçons ; une recherche déroule ce qu'elle trouve.
export default function Cours({ m, choix }) {
  const [mot, setMot] = useState(''), [, refaire] = useState(0), [reste, setReste] = useState(false), [ajout, setAjout] = useState(null), [souci, setSouci] = useState(''), { data: suivi } = useBase('prof_suivi', { p_matiere: m.id }), ok = bons(suivi), l = chapitresDe(m), cherche = sans(mot.trim());
  const vus = l.map((c, n) => ({ ...c, n, lecons: !cherche || sans(c.t).includes(cherche) ? c.lecons : c.lecons.filter((x) => sans(x.t).includes(cherche)) })).map((c) => (reste ? { ...c, lecons: c.lecons.filter((x) => !ok.has(x.id)) } : c)).filter((c) => c.lecons.length);
  const derouler = (cle) => { if (!OUVERTS.delete(cle)) OUVERTS.add(cle); refaire((x) => x + 1); };
  const retirees = Object.keys(NOUVELLES).filter((id) => NOUVELLES[id].matiere === m.id && NOUVELLES[id].retire), attente = l.flatMap((c) => c.lecons).filter((x) => x.neuf && !NOUVELLES[x.id].prete).length;
  const rendre = async (id) => { const e = await ranger(m, (d) => remettre(d, id)); setSouci(e ? erreurAdmin(e) : ''); refaire((x) => x + 1); };
  const changees = m.chapitres.filter((c) => !c.neuf && retoucheDe(c.id)).length, relues = m.chapitres.filter((c) => ok.has(c.id)).length;
  return (
    <>
      <div className="a-haut"><div><h1>Cours de {m.nom}</h1><p>{l.length} chapitres, {m.chapitres.length} leçons{attente > 0 && `, ${attente} à finir`}{suivi && `, ${relues} relue${relues > 1 ? 's' : ''}`}{changees > 0 && `, ${changees} déjà modifiée${changees > 1 ? 's' : ''}`}</p></div>{choix}</div>
      <Choix m={m} ici="lecons" />
      <input className="k-cherche" type="search" aria-label="Chercher une leçon" placeholder="Chercher un chapitre ou une leçon" value={mot} onChange={(e) => setMot(e.target.value)} />
      {suivi && <label className="r-seul"><input type="checkbox" checked={reste} onChange={(e) => setReste(e.target.checked)} />Montrer seulement ce qui reste à relire</label>}
      {ajout === 'chapitre' ? <Ajouter m={m} l={l} fermer={() => setAjout(null)} /> : <button type="button" className="p-ajout" onClick={() => setAjout('chapitre')}><Icone nom="plus" />Ajouter un chapitre</button>}
      {!vus.length && <p className="a-vide">{reste && !cherche ? 'Tout est relu.' : 'Aucune leçon trouvée.'}</p>}
      <div className="p-chapitres p-deroule">{vus.map((c) => { const ouvert = !!cherche || OUVERTS.has(c.cle), toutes = l[c.n].lecons, lues = toutes.filter((x) => ok.has(x.id)).length, finir = toutes.filter((x) => x.neuf && !NOUVELLES[x.id].prete).length; return (
        <section className="a-carte" key={c.cle} data-ouvert={ouvert || undefined}>
          <h2><button type="button" aria-expanded={ouvert} disabled={!!cherche} onClick={() => derouler(c.cle)}>
            <b aria-hidden="true">{c.n + 1}</b><span>{c.t}<small>{[c.periode, `${toutes.length} leçon${toutes.length > 1 ? 's' : ''}`, suivi && lues > 0 && (lues === toutes.length ? 'tout est relu' : `${lues} relue${lues > 1 ? 's' : ''}`), finir > 0 && `${finir} à finir`].filter(Boolean).join(', ')}</small></span><Icone nom="avant" /></button></h2>
          {ouvert && <div className="p-corps"><ul>{c.lecons.map((x) => <li key={x.id}><Link to={`/professeur/cours/${x.id}`}><span>{x.t}</span>{x.neuf ? <em className={NOUVELLES[x.id].prete ? '' : 'r-encore'}>{NOUVELLES[x.id].prete ? 'Ajoutée' : 'À finir'}</em> : retoucheDe(x.id) && <em>Modifiée</em>}<Etat suivi={suivi} cle={x.id} /><Icone nom="avant" /></Link></li>)}</ul>
          {ajout === c.cle ? <Ajouter m={m} dans={c.cle} fermer={() => setAjout(null)} /> : <div className="p-sous"><button type="button" onClick={() => setAjout(c.cle)}><Icone nom="plus" />Ajouter une leçon</button><Titre nu m={m} genre="chapitres" cle={c.cle} t={c.t} fait={() => refaire((x) => x + 1)} /><Link className="p-photo" to={`/professeur/photos?lieu=chapitre:${c.cle}`}><Icone nom="photo" />Envoyer des photos</Link></div>}</div>}
        </section>); })}</div>
      {retirees.length > 0 && <section className="a-carte"><h2>Leçons retirées</h2><p>Les élèves ne les voient plus. Rien n'est effacé.</p><ul className="a-ouvertes">{retirees.map((id) => <li key={id}><span><strong>{NOMS[id]}</strong></span><button type="button" onClick={() => rendre(id)}>Remettre</button></li>)}</ul><p className="message non" role="status">{souci}</p></section>}
      <p className="p-info">Les examens blancs ne se modifient pas ici. Pour ajouter ou corriger un sujet, <Link to="/professeur/photos">envoyez-en les photos</Link>.</p>
    </>
  );
}

// Une nouvelle leçon, seule ou avec son nouveau chapitre. On l'écrit juste après, dans l'éditeur.
function Ajouter({ m, l, dans, fermer }) {
  const [x, setX] = useState({ t: '', chapitre: '', apres: l?.at(-1).cle }), [etat, setEtat] = useState(''), [occupe, setOccupe] = useState(false), aller = useNavigate(), pret = x.t.trim() && (dans || x.chapitre.trim());
  const champ = (k) => ({ value: x[k], maxLength: '80', onChange: (e) => setX({ ...x, [k]: e.target.value }) });
  async function creer(e) {
    e.preventDefault();
    if (!pret) return;
    setOccupe(true); setEtat('');
    const id = nouvelleLecon(m), error = await ranger(m, (d) => (dans ? ajouterLecon(d, { id, t: x.t, dans }) : ajouterChapitre(d, { id, ...x })));
    if (error) { setOccupe(false); setEtat(erreurAdmin(error)); return; }
    OUVERTS.add(dans ?? id); aller(`/professeur/cours/${id}`);
  }
  return (
    <form className={`p-renommer p-neuf ${dans ? '' : 'a-carte'}`} onSubmit={creer}>
      {!dans && <><h2>Nouveau chapitre</h2><label>Nom du chapitre<input autoFocus {...champ('chapitre')} /></label>
        <label>Sa place<select className="liste" {...champ('apres')}>{l.map((c) => <option key={c.cle} value={c.cle}>Après : {c.t}</option>)}</select></label></>}
      <label>{dans ? 'Nom de la nouvelle leçon' : 'Nom de sa première leçon'}<input autoFocus={!!dans} {...champ('t')} /></label>
      <p>Les élèves ne verront rien tant que vous n'avez pas écrit le cours et publié.</p>
      <div className="rang"><button className="principal" disabled={!pret || occupe}>{occupe ? 'Un instant…' : 'Créer et écrire le cours'}</button><button type="button" onClick={fermer}>Annuler</button></div>
      <p className="message non" role="status">{etat}</p>
    </form>
  );
}

// Un titre qui se change sur place. Vide, il redevient le titre d'origine.
export function Titre({ m, genre, cle, t, sur, fait, grand, nu }) {
  const [ici, setIci] = useState(false), [mot, setMot] = useState(t), [etat, setEtat] = useState(''), [occupe, setOccupe] = useState(false), H = grand ? 'h1' : 'h2', quoi = genre === 'chapitres' ? 'le chapitre' : unite(m) === 'leçon' ? 'la leçon' : 'cette leçon';
  async function garder(e) {
    e.preventDefault();
    setOccupe(true); setEtat('');
    const error = await ranger(m, (d) => renommer(d, m, genre, cle, mot));
    setOccupe(false);
    if (error) { setEtat(erreurAdmin(error)); return; }
    setIci(false); fait();
  }
  const changer = <button type="button" onClick={() => { setMot(t); setIci(true); }} aria-label={`Renommer : ${t}`}><Icone nom="ensemble" />Renommer</button>;
  if (!ici && nu) return changer;
  if (!ici) return <div className="p-titre-l"><div>{sur && <p>{sur}</p>}<H>{t}</H></div>{changer}</div>;
  return (
    <form className="p-renommer" onSubmit={garder}>
      <label>Nouveau nom pour {quoi}<input autoFocus value={mot} maxLength="80" onChange={(e) => setMot(e.target.value)} /></label>
      <div className="rang"><button className="principal" disabled={occupe}>Publier</button><button type="button" onClick={() => setIci(false)}>Annuler</button></div>
      <p className="message non" role="status">{etat}</p>
    </form>
  );
}
