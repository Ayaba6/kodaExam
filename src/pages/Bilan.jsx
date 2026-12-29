import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NOMS } from '../matieres/liste.js';
import { Barres } from '../composants/Maths.jsx';
import { Scene } from '../composants/Tissage.jsx';
import { bilan } from '../lib/journal.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Bilan() {
  const { eleve, journal, renouvelerCode } = useDonnees();
  const [info, setInfo] = useState('');
  const b = bilan(journal), attente = eleve ? journal.filter((r) => !r.envoye).length : 0;
  const faibles = b.chapitres.filter((c) => c.reussis / c.total < 0.6);
  const lien = eleve?.code_parent ? `${location.origin}/parent#${eleve.code_parent}` : '';
  const texte = [`Bilan 3e${eleve ? ` de ${eleve.prenom}` : ''}`, `${b.reussis} exercices réussis sur ${b.total} en 7 jours.`, `Jours de travail : ${b.jours} sur 7.`, faibles.length && `À revoir : ${faibles.map((c) => NOMS[c.chapitre] ?? c.chapitre).join(', ')}.`, lien && `Bilan à jour : ${lien}`].filter(Boolean).join('\n');
  async function nouveau() {
    try { await renouvelerCode(); setInfo('Nouveau lien créé. L\'ancien ne marche plus.'); } catch { setInfo('Impossible pour le moment. Vérifie ta connexion.'); }
  }
  return (
    <div className="b-page">
      <h1>Les 7 derniers jours</h1>
      {b.total === 0 ? <><p className="intro">Rien cette semaine. Le bilan se remplit dès ton premier exercice terminé.</p><Link className="bouton principal" to="/matieres">Choisir un chapitre</Link></> : <>
        <div className="b-une">
          <div className="b-rond" style={{ '--p': `${(100 * b.reussis) / b.total}%` }}><p><strong>{b.reussis}</strong>sur {b.total}</p></div>
          <div><h2>{b.reussis / b.total >= 0.8 ? 'Très bonne semaine' : b.reussis / b.total >= 0.5 ? 'Tu avances bien' : 'Continue, ça va venir'}</h2><p>{b.reussis} exercice{b.reussis > 1 ? 's' : ''} réussi{b.reussis > 1 ? 's' : ''} sur {b.total}, en {b.jours} jour{b.jours > 1 ? 's' : ''} de travail.</p></div>
          <Scene pose="bravo" humeur="rit" qui="issa" />
        </div>
        <h2>Chapitre par chapitre</h2>
        <div className="b-barres"><Barres chapitres={b.chapitres} noms={NOMS} /></div>
        {faibles.length > 0 && <><h2>À revoir</h2><div className="rang">{faibles.map((c) => <Link className="bouton" key={c.chapitre} to={`/chapitre/${c.chapitre}`}>{NOMS[c.chapitre]}</Link>)}</div></>}
        <h2>Pour tes parents</h2>
        <div className="rang"><a className="bouton principal" href={`https://wa.me/?text=${encodeURIComponent(texte)}`} target="_blank" rel="noreferrer">Envoyer par WhatsApp</a>
          {eleve && <button onClick={nouveau}>Changer le lien parent</button>}</div>
        <p className="message" role="status">{info}</p>
      </>}
      {attente > 0 && <p>{attente} résultat{attente > 1 ? 's' : ''} à envoyer dès le retour du réseau.</p>}
      {!eleve && <p>Tes résultats sont seulement sur ce téléphone. <Link to="/compte">Crée un compte</Link> pour les garder.</p>}
    </div>
  );
}
