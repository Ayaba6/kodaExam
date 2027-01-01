import { useState } from 'react';
import { nomDuLieu } from '../matieres/lieux.js';
import { versWhatsApp } from '../lib/codes.js';
import { useDonnees } from '../lib/Donnees.jsx';
import { WHATSAPP } from '../lib/paiement.js';
import { comptesActifs, demander, erreurLisible } from '../lib/supabase.js';
import Icone from './Icone.jsx';

const QUESTION = ['La réponse est fausse', 'La question est mal écrite', 'Je ne comprends pas l\'explication', 'Autre chose'], COURS = ['Il y a une erreur', 'Une faute d\'écriture', 'Je ne comprends pas', 'Autre chose'];
// Le début de la question, sans ses dessins : le professeur la retrouve tout de suite.
const enMots = (html) => { const d = new DOMParser().parseFromString(html, 'text/html'); d.querySelectorAll('svg,style').forEach((x) => x.remove()); return d.body.textContent.replace(/\s+/g, ' ').trim(); };

// L'élève touche ce qui ne va pas, et c'est envoyé. Écrire est facultatif. Jamais dans un autre formulaire : c'est un simple bloc.
export default function Signaler({ lieu, graine = 0, titre = '', enonce = '', equipe }) {
  const { eleve } = useDonnees(), [ici, setIci] = useState(false), [choix, setChoix] = useState(''), [texte, setTexte] = useState(''), [etat, setEtat] = useState(null), [occupe, setOccupe] = useState(false);
  const detail = [titre, enonce && `« ${enMots(enonce).slice(0, 300)} »`].filter(Boolean).join(' : ');
  const mot = [choix !== 'Autre chose' && choix, texte.trim()].filter(Boolean).join('. ');
  // Sans compte, le message part par WhatsApp : nous savons ainsi qui écrit.
  if (!comptesActifs || !eleve) return WHATSAPP && <p className="g-signaler"><a href={versWhatsApp(WHATSAPP, `Bonjour. J'ai vu une erreur dans KodaExam : ${nomDuLieu(lieu)}. ${detail}\n`)} target="_blank" rel="noreferrer"><Icone nom="signal" />Signaler une erreur</a></p>;
  async function envoyer() {
    setOccupe(true); setEtat(null);
    const { error } = await demander((b) => b.rpc('signaler', { p_lieu: lieu, p_graine: graine, p_detail: detail, p_texte: mot }));
    setOccupe(false);
    if (error) setEtat({ non: true, t: erreurLisible(error) }); else { setIci(false); setChoix(''); setTexte(''); setEtat({ t: equipe ? 'Envoyé. L\'administrateur le voit.' : 'Merci ! Un professeur va vérifier.' }); }
  }
  if (!ici) return <div className="g-signaler"><p role="status">{etat?.t}</p>{!etat && <button type="button" onClick={() => setIci(true)}><Icone nom="signal" />Signaler une erreur</button>}</div>;
  return (
    <div className="g-signaler g-ouvert" role="group" aria-label="Signaler une erreur">
      <h3>Qu'est-ce qui ne va pas ?</h3>
      <div className="g-choix">{(enonce ? QUESTION : COURS).map((c) => <button type="button" key={c} aria-pressed={choix === c} onClick={() => setChoix(c)}>{c}</button>)}</div>
      {choix && <label>{choix === 'Autre chose' ? equipe ? 'Expliquez en quelques mots' : 'Explique en quelques mots' : 'Un détail ? (facultatif)'}<textarea rows="2" maxLength="500" value={texte} onChange={(e) => setTexte(e.target.value)} /></label>}
      <p className="message non" role="status">{etat?.t}</p>
      <div className="rang"><button type="button" className="principal" disabled={!mot || occupe} onClick={envoyer}>{occupe ? 'Un instant…' : 'Envoyer'}</button><button type="button" onClick={() => { setIci(false); setEtat(null); }}>Annuler</button></div>
    </div>
  );
}
