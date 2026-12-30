import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { matiere } from '../matieres/liste.js';
import { codeComplet, ecrireCode } from '../lib/codes.js';
import { comptesActifs, erreurLisible } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Icone from './Icone.jsx';
import { Scene } from './Tissage.jsx';

// L'élève tape le code reçu. Il faut un compte : les matières y restent, même s'il change de téléphone.
export default function SaisirCode({ depart = '', ouvert = () => {} }) {
  const { eleve, utiliserCode } = useDonnees(), { pathname, search } = useLocation();
  const [code, setCode] = useState(ecrireCode(depart)), [message, setMessage] = useState(''), [occupe, setOccupe] = useState(false);
  if (!comptesActifs) return <p>Les comptes ne sont pas encore activés. Reviens bientôt.</p>;
  if (!eleve) {
    const suite = encodeURIComponent(pathname + search + (depart ? `#${ecrireCode(depart)}` : ''));
    return <><p>{depart ? 'Ton code est prêt. ' : ''}Il faut d'abord un compte : tes matières y restent, même si tu changes de téléphone.</p><div className="rang"><Link className="bouton principal" to={`/compte?suite=${suite}`}>Créer mon compte</Link><Link className="bouton" to={`/compte?mode=connexion&suite=${suite}`}>J'ai déjà un compte</Link></div></>;
  }
  async function envoyer(e) {
    e.preventDefault();
    if (!codeComplet(code)) return setMessage('Le code a 8 lettres et chiffres.');
    setOccupe(true); setMessage('');
    try { ouvert(await utiliserCode(code)); } catch (err) { setMessage(erreurLisible(err)); }
    setOccupe(false);
  }
  return (
    <form className="k-saisie" onSubmit={envoyer}>
      <label htmlFor="k-code">Ton code</label>
      <div><input id="k-code" value={code} placeholder="ABCD-EFGH" maxLength="12" autoComplete="off" autoCapitalize="characters" spellCheck="false" onChange={(e) => { const brut = e.target.value; setCode(e.target.selectionStart === brut.length ? ecrireCode(brut) : brut.toUpperCase()); setMessage(''); }} />
        <button className="s-jaune" disabled={occupe}>{occupe ? 'Un instant…' : 'Ouvrir mes matières'}</button></div>
      <p className="message non" role="alert">{message}</p>
    </form>
  );
}

// Le code a marché : les matières qui viennent de s'ouvrir.
export const Ouvertes = ({ ids }) => (
  <section className="k-ouvertes" role="status">
    <Scene pose="bravo" humeur="rit" />
    <div><h1>C'est ouvert !</h1><p>{ids.length > 1 ? 'Tes matières sont à toi, pour toujours.' : 'Cette matière est à toi, pour toujours.'}</p>
      <ul>{ids.map(matiere).filter(Boolean).map((m) => <li key={m.id}><Link style={{ '--c': m.couleur }} to={`/matiere/${m.id}`}>{m.nom}<Icone nom="avant" /></Link></li>)}</ul></div>
  </section>
);
