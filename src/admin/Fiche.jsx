import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { matiereDe, MATIERES, NOMS } from '../matieres/liste.js';
import { francs, PRIX } from '../lib/paiement.js';
import { ecrireCode, versWhatsApp } from '../lib/codes.js';
import { demander } from '../lib/supabase.js';
import ChoixMatieres from '../composants/ChoixMatieres.jsx';
import { enPaires, erreurAdmin, ilYA, Initiale, jour, Jours, noms, nombre, s, Souci, useBase } from './commun.jsx';

const ORIGINE = { code: (p) => `Code ${ecrireCode(p.reference)}`, invitation: () => 'Gagnée en invitant des amis', admin: () => 'Ouverte par l\'administrateur' };

// La fiche d'un élève : ce qu'il fait, ses matières, et tout ce qu'on peut régler pour lui.
export default function Fiche() {
  const { id } = useParams(), { data: e, erreur, relire } = useBase('admin_eleve', { p_id: id }), [message, setMessage] = useState(null), [occupe, setOccupe] = useState(false), aller = useNavigate();
  async function agir(fonction, valeurs, dit) {
    setOccupe(true); setMessage(null);
    const { data, error } = await demander((b) => b.rpc(fonction, valeurs));
    setOccupe(false);
    if (error) { setMessage({ non: true, t: erreurAdmin(error) }); return false; }
    if (dit) { setMessage({ t: dit }); relire(); }
    return data || true;
  }
  const retour = <Link className="a-retour" to="/admin/eleves">Tous les élèves</Link>;
  if (!e) return <>{retour}{erreur ? <Souci erreur={erreur} relire={relire} /> : <p role="status">Chargement…</p>}</>;
  const faits = e.chapitres.reduce((t, c) => t + c.total, 0), justes = e.chapitres.reduce((t, c) => t + c.reussis, 0), ouvertes = e.paiements.filter((p) => p.statut === 'valide'), a = ouvertes.flatMap((p) => p.matieres), reste = MATIERES.filter((m) => !a.includes(m.id));
  const parMatiere = MATIERES.map((m) => { const l = e.chapitres.filter((c) => matiereDe(c.chapitre)?.id === m.id); return { m, vus: l.length, total: l.reduce((t, c) => t + c.total, 0), justes: l.reduce((t, c) => t + c.reussis, 0) }; }).filter((x) => x.total);
  return (
    <>
      {retour}
      <div className="a-haut a-qui"><Initiale prenom={e.prenom} /><div><h1>{e.prenom}</h1><p>{[e.ecole || 'École non indiquée', e.numero && enPaires(e.numero)].filter(Boolean).join(', ')}{e.suspendu && <em>Suspendu</em>}</p></div>
        {e.numero && <a className="bouton k-whatsapp" href={versWhatsApp(`226${e.numero}`, `Bonjour ${e.prenom}, c'est KodaExam. `)} target="_blank" rel="noreferrer">Écrire sur WhatsApp</a>}</div>
      <p className={`message a-dit ${message?.non ? 'non' : ''}`} role="status">{message?.t}</p>
      <dl className="a-chiffres">
        <div><dt>Exercice{s(faits)} fait{s(faits)}</dt><dd>{nombre(faits)}</dd><dd className="a-note">{faits ? `${Math.round((100 * justes) / faits)} % justes` : 'Pas encore commencé'}</dd></div>
        <div><dt>Dernière activité</dt><dd className="a-mot">{ilYA(e.chapitres[0]?.dernier)}</dd><dd className="a-note">{e.chapitres[0] ? NOMS[e.chapitres[0].chapitre] ?? '' : ''}</dd></div>
        <div><dt>Matière{s(a.length)} ouverte{s(a.length)}</dt><dd>{a.length} sur {MATIERES.length}</dd><dd className="a-note">{francs(ouvertes.reduce((t, p) => t + p.montant, 0))} reçus</dd></div>
        <div><dt>Ami{s(e.invitations.inscrits)} invité{s(e.invitations.inscrits)}</dt><dd>{e.invitations.inscrits}</dd><dd className="a-note">{e.invitations.actifs} actif{s(e.invitations.actifs)}</dd></div>
      </dl>
      <div className="a-deux">
        <div>
          <Jours titre="Exercices par jour" jours={e.jours} cle="exercices" unite="exercice" />
          <section className="a-carte"><h2>Résultats par matière</h2>
            {parMatiere.length ? <ul className="a-barres a-justes">{parMatiere.map(({ m, vus, total, justes: j }) => <li key={m.id}><span>{m.nom}<small>{vus} chapitre{s(vus)}, {nombre(total)} exercice{s(total)}</small></span><i><b style={{ width: `${(100 * j) / total}%` }} /></i><strong>{Math.round((100 * j) / total)} %</strong></li>)}</ul> : <p>Aucun exercice pour le moment.</p>}</section>
          <section className="a-carte"><h2>Derniers chapitres</h2>
            {e.chapitres.length ? <ul className="a-chapitres">{e.chapitres.slice(0, 8).map((c) => <li key={c.chapitre}><span><strong>{NOMS[c.chapitre] ?? c.chapitre}</strong>{matiereDe(c.chapitre)?.nom}, {ilYA(c.dernier).toLowerCase()}</span><b>{c.reussis} sur {c.total}</b></li>)}</ul> : <p>Rien à montrer.</p>}</section>
        </div>
        <div>
          <section className="a-carte"><h2>Matières ouvertes</h2>
            {ouvertes.length ? <ul className="a-ouvertes">{ouvertes.map((p) => <li key={p.id}><span><strong>{noms(p.matieres).join(', ')}</strong>{(ORIGINE[p.operateur] ?? (() => 'Paiement'))(p)}, {francs(p.montant)}, le {jour(p.cree_le)}</span><Sur mot="Refermer" oui="Oui, refermer" occupe={occupe} agir={() => agir('admin_fermer', { p_paiement: p.id }, 'Matière refermée.')}>L'élève ne pourra plus l'ouvrir.</Sur></li>)}</ul> : <p>Aucune pour le moment.</p>}
            {reste.length > 0 && <Ouvrir key={a.join()} reste={reste} occupe={occupe} ouvrir={(p_matieres, p_montant) => agir('admin_ouvrir', { p_id: id, p_matieres, p_montant }, `${noms(p_matieres).join(', ')} : c'est ouvert.`)} dire={setMessage} />}
          </section>
          <Infos key={`${e.prenom}|${e.ecole}`} e={e} occupe={occupe} agir={agir} />
          <Secret e={e} occupe={occupe} agir={agir} />
          <section className="a-carte a-danger"><h2>Le compte</h2>
            <p>{e.suspendu ? 'Ce compte est suspendu : l\'élève ne peut plus se connecter. Ses résultats sont gardés.' : 'Suspendre empêche l\'élève de se connecter. Rien n\'est effacé.'}</p>
            {e.suspendu ? <button disabled={occupe} onClick={() => agir('admin_suspendre', { p_id: id, p_oui: false }, 'Compte réactivé.')}>Réactiver le compte</button>
              : <Sur mot="Suspendre le compte" oui="Oui, suspendre" occupe={occupe} agir={() => agir('admin_suspendre', { p_id: id, p_oui: true }, 'Compte suspendu.')}>L'élève sera déconnecté dans l'heure.</Sur>}
            <Supprimer e={e} occupe={occupe} supprimer={async () => { if (await agir('admin_supprimer', { p_id: id })) aller('/admin/eleves', { replace: true }); }} />
          </section>
        </div>
      </div>
    </>
  );
}

// Une action qui se confirme sur place, en deux touches.
function Sur({ mot, oui, children, occupe, agir }) {
  const [sur, setSur] = useState(false);
  return sur ? <div className="rang a-sur"><p>{children}</p><button className="k-stop" disabled={occupe} onClick={async () => { await agir(); setSur(false); }}>{oui}</button><button onClick={() => setSur(false)}>Non</button></div> : <button onClick={() => setSur(true)}>{mot}</button>;
}

function Ouvrir({ reste, occupe, ouvrir, dire }) {
  const [ici, setIci] = useState(false), [choix, setChoix] = useState([]), [montant, setMontant] = useState(null), somme = montant ?? String(choix.length * PRIX);
  if (!ici) return <button className="principal" onClick={() => setIci(true)}>Ouvrir une matière</button>;
  return (
    <form className="k-nouveau" onSubmit={(x) => { x.preventDefault(); if (!/^\d{1,7}$/.test(somme) || +somme > 1000000) return dire({ non: true, t: 'Écrivez le montant en chiffres.' }); return ouvrir(choix, +somme); }}>
      <ChoixMatieres liste={reste} choix={choix} changer={setChoix} />
      <label>Montant reçu, en F (0 si c'est offert)<input inputMode="numeric" value={somme} onChange={(x) => setMontant(x.target.value.replace(/\D/g, ''))} /></label>
      <div className="rang"><button className="principal" disabled={!choix.length || occupe}>{choix.length ? 'Ouvrir maintenant' : 'Choisissez une matière'}</button><button type="button" onClick={() => setIci(false)}>Fermer</button></div>
    </form>
  );
}

function Infos({ e, occupe, agir }) {
  const [prenom, setPrenom] = useState(e.prenom), [ecole, setEcole] = useState(e.ecole);
  return (
    <section className="a-carte"><h2>Informations</h2>
      <p>Inscrit le {jour(e.cree_le)}{e.parrain && <>, invité par {e.parrain.role === 'eleve' ? <Link to={`/admin/eleves/${e.parrain.id}`}>{e.parrain.prenom}</Link> : e.parrain.prenom}</>}.</p>
      <form className="a-infos" onSubmit={(x) => { x.preventDefault(); agir('admin_modifier', { p_id: e.id, p_prenom: prenom, p_ecole: ecole }, 'Informations enregistrées.'); }}>
        <label>Prénom<input value={prenom} maxLength="40" autoComplete="off" onChange={(x) => setPrenom(x.target.value)} /></label>
        <label>École<input value={ecole} maxLength="80" autoComplete="off" onChange={(x) => setEcole(x.target.value)} /></label>
        <button disabled={occupe || (prenom === e.prenom && ecole === e.ecole)}>Enregistrer</button>
      </form>
    </section>
  );
}

// Code secret oublié. Le nouveau code n'est montré qu'ici, une seule fois.
function Secret({ e, occupe, agir }) {
  const [code, setCode] = useState('');
  return (
    <section className="a-carte"><h2>Code secret oublié</h2>
      {code ? <><p>Nouveau code de {e.prenom}. Il ne sera plus affiché après cette page.</p><p className="k-grand">{code}</p>
        {e.numero && <a className="bouton k-whatsapp" href={versWhatsApp(`226${e.numero}`, `Bonjour ${e.prenom}. Ton nouveau code secret KodaExam : ${code}\nNote-le bien et ne le donne à personne.`)} target="_blank" rel="noreferrer">L'envoyer sur WhatsApp</a>}</>
        : <><p>Vérifiez d'abord que c'est bien l'élève qui écrit, depuis son numéro.</p><Sur mot="Créer un nouveau code" oui="Oui, le changer" occupe={occupe} agir={async () => { const c = await agir('admin_nouveau_code', { p_id: e.id }); if (typeof c === 'string') setCode(c); }}>L'ancien code ne marchera plus.</Sur></>}
    </section>
  );
}

// Pour toujours : il faut écrire le prénom de l'élève.
function Supprimer({ e, occupe, supprimer }) {
  const [ici, setIci] = useState(false), [mot, setMot] = useState('');
  if (!ici) return <button className="l-lien" onClick={() => setIci(true)}>Supprimer pour toujours</button>;
  return (
    <form className="a-infos" onSubmit={(x) => { x.preventDefault(); supprimer(); }}>
      <p><strong>Le compte, les résultats et les matières de {e.prenom} seront effacés. On ne peut pas revenir en arrière.</strong></p>
      <label>Pour confirmer, écrivez : {e.prenom}<input value={mot} autoComplete="off" onChange={(x) => setMot(x.target.value)} /></label>
      <div className="rang"><button className="k-stop" disabled={occupe || mot.trim() !== e.prenom.trim()}>Supprimer pour toujours</button><button type="button" onClick={() => { setIci(false); setMot(''); }}>Non, garder</button></div>
    </form>
  );
}
