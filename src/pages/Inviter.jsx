import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MATIERES } from '../matieres/liste.js';
import { ecrireCode, versWhatsApp } from '../lib/codes.js';
import { AMIS, EXERCICES, garderInvitation, lienInvitation, messageInvitation, progres } from '../lib/invitation.js';
import { comptesActifs, demander, erreurLisible } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Icone from '../composants/Icone.jsx';
import { Ouvertes } from '../composants/SaisirCode.jsx';
import { Scene } from '../composants/Tissage.jsx';
import Velo from '../composants/Velo.jsx';

const s = (n) => (n > 1 ? 's' : '');

// « Inviter mes amis » : le code, le lien, et le chemin jusqu'à la matière gagnée.
export default function Inviter() {
  const { eleve } = useDonnees(), [moi, setMoi] = useState(null), [message, setMessage] = useState(''), [ids, setIds] = useState(null);
  const charger = useCallback(async () => {
    const { data, error } = await demander((b) => b.rpc('mes_invitations'));
    if (data) setMoi(data);
    setMessage(error ? erreurLisible(error) : '');
  }, []);
  useEffect(() => { if (comptesActifs && eleve) charger(); }, [charger, eleve?.id]);
  if (ids) return <Ouvertes ids={ids} />;
  const p = progres(moi ?? {}), attente = moi ? moi.inscrits - moi.actifs : 0;
  return (
    <div className="i-page">
      <h1>{AMIS} amis, 1 matière gagnée</h1>
      <p className="intro">Invite tes camarades de 3e. Quand {AMIS} amis se sont inscrits avec ton lien et ont fait {EXERCICES} exercices chacun, tu ouvres la matière de ton choix, gratuitement.</p>
      <div className="i-route" role="img" aria-label={`${p.pas} ami${s(p.pas)} sur ${AMIS}`}>
        <span className="i-awa" style={{ '--n': p.pas }}><Velo humeur={p.cadeaux ? 'rit' : 'content'} /></span>
        <i className="i-fil"><b style={{ width: `${(100 * p.pas) / AMIS}%` }} /></i>
        <ol>{Array.from({ length: AMIS + 1 }, (_, i) => <li key={i} className={i && i <= p.pas ? 'fait' : ''}><b>{i === AMIS ? <Icone nom="coupe" /> : i || ''}</b></li>)}</ol>
      </div>
      {!comptesActifs ? <p>Les comptes ne sont pas encore activés. Reviens bientôt.</p>
        : !eleve ? <><p>Il te faut un compte pour avoir ton lien.</p><div className="rang"><Link className="bouton principal" to="/compte?suite=%2Finviter">Créer mon compte</Link><Link className="bouton" to="/compte?mode=connexion&suite=%2Finviter">J'ai déjà un compte</Link></div></>
          : !moi ? <><p role="status">{message || 'Chargement…'}</p>{message && <button onClick={charger}>Réessayer</button>}</> : <>
            {p.cadeaux > 0 ? <Cadeau n={p.cadeaux} gagner={setIds} /> : <p className="i-reste">{moi.inscrits ? `Encore ${p.reste} ami${s(p.reste)}.` : 'Envoie ton lien au premier ami.'}{attente > 0 && ` ${attente} ami${s(attente)} inscrit${s(attente)} n'${attente > 1 ? 'ont' : 'a'} pas encore fini ${attente > 1 ? 'leurs' : 'ses'} ${EXERCICES} exercices.`}</p>}
            <Partage code={moi.code} />
          </>}
    </div>
  );
}

function Partage({ code }) {
  const [copie, setCopie] = useState(''), lien = lienInvitation(location.origin, code);
  const copier = async () => { try { await navigator.clipboard.writeText(lien); setCopie('Lien copié. Colle-le où tu veux.'); } catch { setCopie(`Copie ce lien : ${lien}`); } };
  return (
    <section className="i-partage">
      <h2>Ton code d'invitation</h2>
      <p className="k-grand">{ecrireCode(code)}</p>
      <a className="bouton k-whatsapp" href={versWhatsApp('', messageInvitation({ site: location.origin, code }))} target="_blank" rel="noreferrer">Inviter sur WhatsApp</a>
      <button onClick={copier}>Copier mon lien</button>
      <p role="status">{copie}</p>
    </section>
  );
}

// 5 amis sont là : l'élève choisit la matière à ouvrir.
function Cadeau({ n, gagner }) {
  const { eleve, prendreCadeau } = useDonnees(), [choix, setChoix] = useState(''), [message, setMessage] = useState(''), [occupe, setOccupe] = useState(false);
  const reste = MATIERES.filter((m) => !eleve.paiements?.some((p) => p.statut === 'valide' && p.matieres.includes(m.id)));
  async function prendre() {
    setOccupe(true); setMessage('');
    try { gagner(await prendreCadeau(choix)); } catch (e) { setMessage(erreurLisible(e)); }
    setOccupe(false);
  }
  if (!reste.length) return <p className="i-reste">Bravo ! Tu as déjà toutes les matières.</p>;
  return (
    <section className="i-cadeau">
      <h2>Bravo, tu as gagné {n > 1 ? `${n} matières` : 'une matière'} !</h2>
      <p>Choisis celle que tu veux ouvrir{n > 1 ? ' en premier' : ''}.</p>
      <div className="k-choix" role="group" aria-label="Matière à ouvrir">{reste.map((m) => <button type="button" key={m.id} aria-pressed={choix === m.id} style={{ '--c': m.couleur }} onClick={() => setChoix(m.id)}><i aria-hidden="true">{choix === m.id && <Icone nom="coche" />}</i>{m.nom}</button>)}</div>
      <button className="s-jaune" disabled={!choix || occupe} onClick={prendre}>{occupe ? 'Un instant…' : choix ? `Ouvrir : ${MATIERES.find((m) => m.id === choix).nom}` : 'Choisis une matière'}</button>
      <p className="message non" role="alert">{message}</p>
    </section>
  );
}

// La page du lien reçu : /invitation#ABCD-EFGH. Le code est gardé jusqu'à l'inscription.
export function Invitation() {
  const code = useLocation().hash.slice(1), { eleve } = useDonnees(), [ami, setAmi] = useState('');
  useEffect(() => {
    if (!code || eleve) return;
    garderInvitation(code);
    if (comptesActifs) demander((b) => b.rpc('qui_invite', { p_code: code })).then(({ data }) => setAmi(typeof data === 'string' ? data : ''));
  }, [code, eleve]);
  if (eleve) return <><h1>Tu as déjà un compte</h1><p className="intro">Une invitation sert seulement à la première inscription. Mais tu peux inviter tes amis à ton tour.</p><Link className="bouton principal" to="/inviter">Inviter mes amis</Link></>;
  return (
    <section className="k-ouvertes">
      <Scene pose="bravo" humeur="rit" qui="issa" />
      <div><h1>{ami ? `${ami} t'invite sur KodaExam` : 'Bienvenue sur KodaExam'}</h1>
        <p>Des cours animés, des exercices corrigés pas à pas et de vrais sujets, pour réussir ton BEPC.</p>
        <div className="rang i-entrer"><Link className="bouton s-jaune" to="/compte?suite=%2Fmatieres">Créer mon compte</Link><Link className="bouton i-clair" to="/matieres">Regarder d'abord</Link></div></div>
    </section>
  );
}
