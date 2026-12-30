import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { matiere, MATIERES } from '../matieres/liste.js';
import { ecrireCode, messageCode, nettoyer, versWhatsApp } from '../lib/codes.js';
import { francs, PRIX } from '../lib/paiement.js';
import { comptesActifs, demander, erreurLisible, numeroLocal } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import ChoixMatieres from '../composants/ChoixMatieres.jsx';

const s = (n) => (n > 1 ? 's' : '');
const noms = (ids) => ids.map((x) => matiere(x)?.nom ?? x);
const date = (d) => new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
const etat = (c) => (c.annule_le ? 'annule' : c.utilise_le ? 'utilise' : 'libre');

export default function Admin() {
  const { eleve } = useDonnees();
  if (!comptesActifs || eleve?.role !== 'admin') return <><h1>Page réservée</h1><p className="intro">Seul un administrateur peut créer des codes.</p><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  return <Codes />;
}

// Le tableau de bord : créer un code après un dépôt, l'envoyer, et suivre ceux qui ont servi.
function Codes() {
  const [liste, setListe] = useState(null), [message, setMessage] = useState(''), [neuf, setNeuf] = useState(null);
  const charger = useCallback(async () => {
    const { data, error } = await demander((b) => b.from('codes').select('id,code,matieres,montant,pour,numero,cree_le,utilise_le,annule_le,profils!codes_utilise_par_fkey(prenom,ecole)').order('cree_le', { ascending: false }).limit(1000));
    if (error) setMessage(erreurLisible(error));
    setListe((avant) => data ?? avant ?? []);
  }, []);
  useEffect(() => { charger(); }, [charger]);
  async function annuler(c) {
    setMessage('');
    const { error } = await demander((b) => b.rpc('annuler_code', { p_id: c.id }));
    setMessage(error ? erreurLisible(error) : `Code ${ecrireCode(c.code)} annulé.`);
    if (!error && neuf?.id === c.id) setNeuf(null);
    await charger();
  }
  const bons = (liste ?? []).filter((c) => !c.annule_le), servis = bons.filter((c) => c.utilise_le).length;
  return (
    <div className="k-admin">
      <h1>Codes de déblocage</h1>
      <dl className="k-chiffres">
        <div><dt>Dépôts reçus</dt><dd>{francs(bons.reduce((t, c) => t + c.montant, 0))}</dd></div>
        <div><dt>Code{s(servis)} utilisé{s(servis)}</dt><dd>{servis}</dd></div>
        <div><dt>À utiliser</dt><dd>{bons.length - servis}</dd></div>
      </dl>
      <div className="k-deux">
        {neuf ? <Neuf c={neuf} autre={() => setNeuf(null)} /> : <Nouveau cree={(c) => { setNeuf(c); setMessage(''); charger(); }} />}
        <section><h2>Tous les codes</h2>
          <p className="message" role="status">{message}</p>
          {!liste ? <p>Chargement…</p> : <Liste liste={liste} annuler={annuler} />}
          <Gagnees />
        </section>
      </div>
    </div>
  );
}

// Les matières gagnées en invitant 5 amis. Un doute sur de faux comptes : on la retire.
function Gagnees() {
  const [liste, setListe] = useState([]), [sur, setSur] = useState(null), [message, setMessage] = useState('');
  const charger = useCallback(async () => {
    const { data } = await demander((b) => b.from('paiements').select('id,matieres,cree_le,profils!paiements_eleve_fkey(prenom,ecole)').eq('operateur', 'invitation').eq('statut', 'valide').order('cree_le', { ascending: false }).limit(200));
    if (data) setListe(data);
  }, []);
  useEffect(() => { charger(); }, [charger]);
  async function retirer(p) {
    const { error } = await demander((b) => b.rpc('traiter_paiement', { p_id: p.id, p_accepter: false, p_motif: 'Invitations non valables' }));
    setMessage(error ? erreurLisible(error) : 'Matière retirée.'); setSur(null); charger();
  }
  return (
    <>
      <h2 className="i-titre">Gagnées par invitation</h2>
      <p className="message" role="status">{message}</p>
      {liste.length ? <ul className="k-liste">{liste.map((p) => (
        <li key={p.id}><p><strong>{p.profils?.prenom ?? 'Compte supprimé'}</strong><b>{noms(p.matieres).join(', ')}</b></p>
          <p>{[p.profils?.ecole, `le ${date(p.cree_le)}`].filter(Boolean).join(', ')}</p>
          <div className="rang">{sur === p.id ? <><button className="k-stop" onClick={() => retirer(p)}>Oui, retirer</button><button onClick={() => setSur(null)}>Non</button></> : <button onClick={() => setSur(p.id)}>Retirer la matière</button>}</div></li>))}</ul> : <p>Aucune pour le moment.</p>}
    </>
  );
}

function Nouveau({ cree }) {
  const [choix, setChoix] = useState([]), [pour, setPour] = useState(''), [tel, setTel] = useState(''), [montant, setMontant] = useState(null);
  const [message, setMessage] = useState(''), [occupe, setOccupe] = useState(false), prix = choix.length * PRIX, somme = montant ?? String(prix);
  async function envoyer(e) {
    e.preventDefault();
    const numero = tel.trim() ? numeroLocal(tel) : '';
    if (!choix.length) return setMessage('Choisissez au moins une matière.');
    if (numero === null) return setMessage('Le numéro WhatsApp doit avoir 8 chiffres.');
    if (!/^\d{1,7}$/.test(somme) || +somme > 1000000) return setMessage('Écrivez le montant en chiffres, sans espace.');
    setOccupe(true); setMessage('');
    const { data, error } = await demander((b) => b.rpc('creer_code', { p_matieres: choix, p_pour: pour, p_numero: numero, p_montant: +somme }));
    setOccupe(false);
    if (error) return setMessage(erreurLisible(error));
    cree(data);
  }
  const tout = choix.length === MATIERES.length;
  return (
    <form className="k-nouveau" onSubmit={envoyer}>
      <h2>Nouveau code</h2>
      <p>Vérifiez d'abord que le dépôt est bien arrivé.</p>
      <ChoixMatieres liste={MATIERES} choix={choix} changer={setChoix} />
      <button type="button" className="l-lien" onClick={() => setChoix(tout ? [] : MATIERES.map((m) => m.id))}>{tout ? 'Tout enlever' : 'Toutes les matières'}</button>
      <label>Prénom de l'élève (facultatif)<input value={pour} maxLength="60" autoComplete="off" onChange={(e) => setPour(e.target.value)} /></label>
      <label>Son numéro WhatsApp (facultatif)<input type="tel" value={tel} placeholder="70 00 00 00" autoComplete="off" onChange={(e) => setTel(e.target.value)} /></label>
      <label>Montant reçu, en F<input inputMode="numeric" value={somme} onChange={(e) => setMontant(e.target.value.replace(/\D/g, ''))} /></label>
      {montant !== null && +somme !== prix && choix.length > 0 && <p className="k-ecart">Prix normal : {francs(prix)}. <button type="button" className="l-lien" onClick={() => setMontant(null)}>Le remettre</button></p>}
      <button className="s-jaune" disabled={occupe}>{occupe ? 'Un instant…' : 'Créer le code'}</button>
      <p className="message non" role="alert">{message}</p>
    </form>
  );
}

// Sans numéro, WhatsApp demande à qui envoyer le message.
const lien = (c) => versWhatsApp(c.numero ? `226${c.numero}` : '', messageCode({ pour: c.pour, noms: noms(c.matieres), code: c.code, site: location.origin }));

function Neuf({ c, autre }) {
  const [copie, setCopie] = useState(''), titre = useRef(null);
  useEffect(() => { titre.current?.focus(); }, []);
  const copier = async () => { try { await navigator.clipboard.writeText(ecrireCode(c.code)); setCopie('Code copié.'); } catch { setCopie('Copie impossible : appuyez longtemps sur le code.'); } };
  return (
    <section className="k-nouveau k-neuf">
      <h2 ref={titre} tabIndex={-1}>Code prêt{c.pour && ` pour ${c.pour}`}</h2>
      <p className="k-grand">{ecrireCode(c.code)}</p>
      <p>Il ouvre {noms(c.matieres).join(', ')}. Montant : {francs(c.montant)}.</p>
      <a className="bouton k-whatsapp" href={lien(c)} target="_blank" rel="noreferrer">Envoyer par WhatsApp</a>
      <button onClick={copier}>Copier le code</button>
      <p role="status">{copie}</p>
      <button className="l-lien" onClick={autre}>Créer un autre code</button>
    </section>
  );
}

function Liste({ liste, annuler }) {
  const [filtre, setFiltre] = useState('libre'), [cherche, setCherche] = useState('');
  const mot = cherche.trim().toLowerCase(), chiffres = mot.replace(/\D/g, ''), code = nettoyer(mot);
  // Une recherche regarde dans tous les codes, quel que soit leur état.
  const vus = mot ? liste.filter((c) => (code && c.code.includes(code)) || (chiffres.length > 1 && c.numero.includes(chiffres)) || `${c.pour} ${c.profils?.prenom ?? ''}`.toLowerCase().includes(mot)) : liste.filter((c) => etat(c) === filtre);
  return (
    <>
      <input className="k-cherche" type="search" aria-label="Chercher un code" placeholder="Prénom, numéro ou code" value={cherche} onChange={(e) => setCherche(e.target.value)} />
      {!mot && <div className="k-filtres" role="group" aria-label="État des codes">{[['libre', 'À utiliser'], ['utilise', 'Utilisés'], ['annule', 'Annulés']].map(([k, t]) => <button key={k} aria-pressed={filtre === k} onClick={() => setFiltre(k)}>{t}</button>)}</div>}
      {vus.length ? <ul className="k-liste">{vus.map((c) => <Ligne key={c.id} c={c} annuler={annuler} />)}</ul> : <p>{mot ? 'Aucun code trouvé.' : 'Aucun code ici.'}</p>}
    </>
  );
}

function Ligne({ c, annuler }) {
  const [sur, setSur] = useState(false), [occupe, setOccupe] = useState(false), x = etat(c);
  const agir = async () => { setOccupe(true); await annuler(c); setOccupe(false); setSur(false); };
  return (
    <li>
      <p><strong>{ecrireCode(c.code)}</strong><b>{francs(c.montant)}</b></p>
      <p>{[c.pour, c.numero.replace(/(\d\d)(?=\d)/g, '$1 ')].filter(Boolean).join(', ') || 'Sans nom'}</p>
      <p className="k-mats">{c.matieres.map((id) => <span key={id} style={{ '--c': matiere(id)?.couleur }}>{matiere(id)?.nom ?? id}</span>)}</p>
      <p>{x === 'libre' ? `Créé le ${date(c.cree_le)}` : x === 'utilise' ? `Utilisé le ${date(c.utilise_le)} par ${c.profils ? [c.profils.prenom, c.profils.ecole].filter(Boolean).join(', ') : 'un compte supprimé'}` : `Annulé le ${date(c.annule_le)}`}</p>
      {x !== 'annule' && (sur ? <div className="rang"><span>{x === 'utilise' ? 'Les matières vont se refermer chez l\'élève.' : 'Ce code ne marchera plus.'}</span><button className="k-stop" disabled={occupe} onClick={agir}>Oui, annuler</button><button onClick={() => setSur(false)}>Non</button></div>
        : <div className="rang">{x === 'libre' && <a className="bouton" href={lien(c)} target="_blank" rel="noreferrer">Renvoyer</a>}<button onClick={() => setSur(true)}>Annuler le code</button></div>)}
    </li>
  );
}
