import { useState } from 'react';
import { Link } from 'react-router-dom';
import { matiereDe, MATIERES, NOMS, matiere } from '../matieres/liste.js';
import { demander, numeroLocal } from '../lib/supabase.js';
import Icone from '../composants/Icone.jsx';
import ChoixMatieres from '../composants/ChoixMatieres.jsx';
import { date, enPaires, erreurAdmin, ilYA, Initiale, Matieres, s, Souci, useBase } from './commun.jsx';

const quoi = (cle) => (cle.startsWith('titres-') ? `Titres : ${matiere(cle.slice(7))?.nom ?? cle}` : NOMS[cle] ?? cle);

// Qui enseigne quoi, ce que les professeurs ont publié, et leurs remarques.
export default function Professeurs() {
  const { data, erreur, relire } = useBase('admin_profs'), [message, setMessage] = useState(null), photos = useBase('admin_depots').data?.nombres, [occupe, setOccupe] = useState(false), [ouvert, setOuvert] = useState(null);
  async function agir(fonction, valeurs, dit) {
    setOccupe(true); setMessage(null);
    const { data: x, error } = await demander((b) => b.rpc(fonction, valeurs));
    setOccupe(false);
    if (error) { setMessage({ non: true, t: erreurAdmin(error) }); return false; }
    setMessage({ t: dit(x) }); setOuvert(null); relire();
    return true;
  }
  const nommer = (p_numero, p_matieres) => agir('admin_nommer_prof', { p_numero, p_matieres }, (nom) => (p_matieres.length ? `${nom} : c'est enregistré.` : `${nom} n'est plus professeur.`));
  return (
    <>
      <div className="a-haut"><div><h1>Professeurs</h1><p>{data ? `${data.profs.length} professeur${s(data.profs.length)}` : ''}</p></div><button className="principal" onClick={() => setOuvert(ouvert === 'neuf' ? null : 'neuf')}>Ajouter un professeur</button></div>
      <p className={`message a-dit ${message?.non ? 'non' : ''}`} role="status">{message?.t}</p>
      {ouvert === 'neuf' && <Nommer occupe={occupe} nommer={nommer} dire={setMessage} />}
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!data ? !erreur && <p>Chargement…</p> : <>
        <ul className="a-faire"><li><Link to="/admin/photos"><Icone nom="photo" /><span><strong>Photos des professeurs</strong>{photos ? (photos.recu + photos.en_cours ? `${photos.recu} à faire, ${photos.en_cours} en cours` : 'Rien à mettre au propre') : 'Cours, exercices et sujets à mettre au propre'}</span><Icone nom="avant" /></Link></li></ul>
        <section className="a-carte"><h2>L'équipe</h2>
          {data.profs.length ? <ul className="a-ouvertes">{data.profs.map((p) => (
            <li key={p.id}><Initiale prenom={p.prenom} /><span><strong>{p.prenom}</strong>{[enPaires(p.numero), p.ecole].filter(Boolean).join(', ')}<br />{p.changements ? `${p.changements} changement${s(p.changements)}, le dernier : ${ilYA(p.dernier).toLowerCase()}` : 'Aucun changement publié'}</span><Matieres ids={p.enseigne} /><button onClick={() => setOuvert(ouvert === p.id ? null : p.id)}>{ouvert === p.id ? 'Fermer' : 'Changer'}</button>
              {ouvert === p.id && <Matier p={p} occupe={occupe} nommer={nommer} />}</li>))}</ul> : <p>Aucun professeur pour le moment.</p>}</section>
        <div className="a-deux">
          <section className="a-carte"><div className="a-ligne"><h2>Derniers changements</h2><Link to="/professeur/cours">Tous les cours</Link></div>
            {data.changements.length ? <ul className="a-chapitres">{data.changements.map((c) => <li key={`${c.cle}-${c.version}`}><span><strong>{matiereDe(c.cle) ? <Link to={`/professeur/cours/${c.cle}`}>{quoi(c.cle)}</Link> : quoi(c.cle)}</strong>{c.auteur ?? 'Compte supprimé'}, {date(c.cree_le)}{c.vide && ', retour au cours d\'origine'}</span></li>)}</ul> : <p>Aucun changement publié.</p>}</section>
          <section className="a-carte"><h2>Remarques</h2>
            {data.remarques.length ? <ul className="a-ouvertes">{data.remarques.map((r) => <li key={r.id}><span><strong>{quoi(r.chapitre)}</strong>{r.texte}<br />{r.auteur}, {date(r.cree_le)}, exemple {r.graine}</span><button disabled={occupe} onClick={() => agir('admin_remarque_traitee', { p_id: r.id }, () => 'Remarque classée.')}>C'est réglé</button></li>)}</ul> : <p>Aucune remarque à lire.</p>}</section>
        </div>
      </>}
    </>
  );
}

function Nommer({ occupe, nommer, dire }) {
  const [numero, setNumero] = useState(''), [choix, setChoix] = useState([]);
  return (
    <form className="k-nouveau" onSubmit={(e) => { e.preventDefault(); const n = numeroLocal(numero); if (!n) dire({ non: true, t: 'Écrivez les 8 chiffres du numéro.' }); else nommer(n, choix); }}>
      <p>La personne crée d'abord un compte normal dans l'appli. Écrivez ensuite son numéro ici.</p>
      <label>Son numéro<input inputMode="tel" autoComplete="off" value={numero} onChange={(e) => setNumero(e.target.value)} /></label>
      <ChoixMatieres liste={MATIERES} choix={choix} changer={setChoix} />
      <button className="principal" disabled={!choix.length || occupe}>{choix.length ? 'Donner l\'accès' : 'Choisissez une matière'}</button>
    </form>
  );
}
function Matier({ p, occupe, nommer }) {
  const [choix, setChoix] = useState(p.enseigne), [sur, setSur] = useState(false);
  return (
    <div className="a-prof-choix"><ChoixMatieres liste={MATIERES} choix={choix} changer={setChoix} />
      {sur ? <div className="rang a-sur"><p>{p.prenom} redeviendra un compte élève. Ses changements restent en ligne.</p><button className="k-stop" disabled={occupe} onClick={() => nommer(p.numero, [])}>Oui, retirer</button><button onClick={() => setSur(false)}>Non</button></div>
        : <div className="rang"><button className="principal" disabled={occupe || !choix.length} onClick={() => nommer(p.numero, choix)}>Enregistrer</button><button onClick={() => setSur(true)}>Retirer l'accès</button></div>}</div>
  );
}
