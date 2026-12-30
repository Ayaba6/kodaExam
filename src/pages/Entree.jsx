import { useRef, useState } from 'react';
import { WHATSAPP } from '../lib/paiement.js';
import { codeComplet, ecrireCode, nettoyer } from '../lib/codes.js';
import { lireInvitation } from '../lib/invitation.js';
import { calme } from '../lib/mouvement.js';
import { erreurLisible, numeroLocal } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Apparence from '../composants/Apparence.jsx';
import Perso from '../composants/Perso.jsx';
import Tissage from '../composants/Tissage.jsx';
import './entree.css';

// 70 11 22 33, quel que soit le format collé.
const grouper = (s) => { const c = s.replace(/\D/g, ''); return (/^(00)?226\d{8}$/.test(c) ? c.slice(-8) : c.slice(0, 8)).replace(/(\d\d)(?=\d)/g, '$1 '); };

// Inscription et connexion. « retenir » garde l'écran le temps que la carte s'ouvre.
export default function Entree({ connexion, retenir }) {
  const { inscrire, connecter } = useDonnees();
  const [nouveau, setNouveau] = useState(!connexion);
  const [f, setF] = useState(() => ({ prenom: '', ecole: '', tel: '', code: '', invitation: lireInvitation() }));
  const [erreur, setErreur] = useState({ champ: '', texte: '', n: 0 });
  const [phase, setPhase] = useState('saisie'); // saisie, envoi, ouvert
  const form = useRef(null);
  const poser = (k, v) => { setF((x) => ({ ...x, [k]: v })); if (erreur.texte) setErreur({ ...erreur, champ: '', texte: '' }); };
  const refuser = (champ, texte) => { setErreur((e) => ({ champ, texte, n: e.n + 1 })); form.current.elements[champ]?.focus(); };
  const changer = (v) => { setNouveau(v); setErreur({ champ: '', texte: '', n: erreur.n }); };

  async function envoyer(e) {
    e.preventDefault();
    if (phase !== 'saisie') return;
    const numero = numeroLocal(f.tel), prenom = f.prenom.trim();
    if (nouveau && !prenom) return refuser('prenom', 'Écris ton prénom.');
    if (!numero) return refuser('tel', 'Le numéro doit avoir 8 chiffres.');
    if (!/^\d{6}$/.test(f.code)) return refuser('code', 'Le code secret doit avoir 6 chiffres.');
    if (nouveau && (/^(\d)\1+$/.test(f.code) || '01234567890 9876543210'.includes(f.code))) return refuser('code', 'Ce code est trop facile à deviner.');
    if (nouveau && nettoyer(f.invitation) && !codeComplet(f.invitation)) return refuser('invitation', 'Le code d\'invitation a 8 lettres et chiffres. Tu peux aussi le laisser vide.');
    setPhase('envoi'); setErreur({ ...erreur, champ: '', texte: '' });
    retenir(true);
    try {
      await (nouveau ? inscrire({ prenom, ecole: f.ecole.trim(), numero, code: f.code, invitation: f.invitation }) : connecter({ numero, code: f.code }));
      if (!calme()) { setPhase('ouvert'); await new Promise((r) => setTimeout(r, 1500)); }
    } catch (err) { setPhase('saisie'); refuser('', erreurLisible(err)); }
    retenir(false);
  }
  const lien = (champ) => ({ name: champ, 'aria-invalid': erreur.champ === champ || undefined, 'aria-describedby': erreur.champ === champ ? 'e-erreur' : undefined });

  return (
    <div className={`e ${phase === 'ouvert' ? 'e-ouvert' : ''}`}>
      <div className="e-scene" aria-hidden="true">
        <Tissage echelle={1.3} />
        <div className="e-cahier">
          <div className="e-pages"><p>Bienvenue{f.prenom.trim() && nouveau ? ` ${f.prenom.trim()}` : ''} !</p></div>
          <div className="e-couverture">
            <div className="e-etiquette">
              <strong>Candidat au BEPC</strong>
              <svg viewBox="-34 -140 68 74"><Perso qui="awa" /></svg>
              <p><span>Prénom</span><b>{f.prenom}</b></p>
              <p><span>École</span><b>{f.ecole}</b></p>
              <p><span>Classe</span><b>3e</b></p>
            </div>
          </div>
        </div>
      </div>
      <div className="e-volet">
        <form ref={form} onSubmit={envoyer} noValidate>
          <h1>{nouveau ? 'Prépare ton BEPC avec nous.' : 'Content de te revoir.'}</h1>
          <div className="e-choix" data-second={!nouveau || undefined}>
            <button type="button" aria-pressed={nouveau} onClick={() => changer(true)}>Créer un compte</button>
            <button type="button" aria-pressed={!nouveau} onClick={() => changer(false)}>Se connecter</button>
          </div>
          <div className="e-pli" data-ferme={!nouveau || undefined} inert={!nouveau}>
            <div>
              <label>Prénom<input {...lien('prenom')} value={f.prenom} maxLength="40" autoComplete="given-name" onChange={(e) => poser('prenom', e.target.value)} /></label>
              <label>École (facultatif)<input {...lien('ecole')} value={f.ecole} maxLength="80" autoComplete="off" onChange={(e) => poser('ecole', e.target.value)} /></label>
              <label>Code d'invitation (facultatif)<input {...lien('invitation')} value={f.invitation} maxLength="12" autoComplete="off" autoCapitalize="characters" onChange={(e) => { const v = e.target.value; poser('invitation', e.target.selectionStart === v.length ? ecrireCode(v) : v.toUpperCase()); }} /></label>
            </div>
          </div>
          <label>Numéro de téléphone
            <span className="e-tel"><i>+226</i><input {...lien('tel')} type="tel" value={f.tel} placeholder="70 00 00 00" autoComplete="username" onChange={(e) => { const v = e.target.value; poser('tel', e.target.selectionStart === v.length ? grouper(v) : v); }} /></span>
          </label>
          <Code {...lien('code')} valeur={f.code} nouveau={nouveau} changer={(v) => poser('code', v)} />
          <p className="e-aide">{nouveau ? 'Note bien ce code. N\'utilise pas celui de ton Mobile Money.' : WHATSAPP ? <>Code oublié ? <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Écris-nous sur WhatsApp</a></> : 'Code oublié ? Demande au responsable de l\'appli.'}</p>
          <p className="e-erreur" id="e-erreur" role="alert" key={erreur.n}>{erreur.texte}</p>
          <button className="principal e-envoi" aria-disabled={phase !== 'saisie'} data-phase={phase}>{phase === 'ouvert' ? 'C\'est ouvert' : phase === 'envoi' ? 'Un instant…' : nouveau ? 'Créer mon compte' : 'Me connecter'}</button>
        </form>
        <Apparence />
      </div>
    </div>
  );
}

// Un seul vrai champ, posé sur six cases dessinées.
function Code({ valeur, changer, nouveau, ...p }) {
  const [montre, setMontre] = useState(false);
  return (
    <div className="e-code">
      <label htmlFor="e-code">Code secret à 6 chiffres</label>
      <button type="button" aria-pressed={montre} onClick={() => setMontre(!montre)}>{montre ? 'Cacher' : 'Montrer'}</button>
      <div className="e-cases">
        <input id="e-code" {...p} type={montre ? 'text' : 'password'} inputMode="numeric" maxLength="6" value={valeur} autoComplete={nouveau ? 'new-password' : 'current-password'} onChange={(e) => changer(e.target.value.replace(/\D/g, ''))} />
        {Array.from({ length: 6 }, (_, i) => <span key={i} aria-hidden="true" className={`${valeur[i] ? 'plein' : ''} ${i === Math.min(valeur.length, 5) ? 'ici' : ''}`}>{valeur[i] && (montre ? valeur[i] : <i />)}</span>)}
      </div>
    </div>
  );
}
