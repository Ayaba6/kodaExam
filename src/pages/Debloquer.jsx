import { useEffect, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { matiere, MATIERES } from '../matieres/liste.js';
import { messageDemande, versWhatsApp } from '../lib/codes.js';
import { francs, PRIX, WHATSAPP } from '../lib/paiement.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Icone from '../composants/Icone.jsx';
import ChoixMatieres from '../composants/ChoixMatieres.jsx';
import SaisirCode, { Ouvertes } from '../composants/SaisirCode.jsx';

// Débloquer : l'élève choisit, demande sur WhatsApp, fait le dépôt, reçoit un code et le tape ici.
export default function Debloquer() {
  const { id } = useParams(), m = matiere(id), { eleve, etatMatiere, rafraichir } = useDonnees();
  // ?avec=maths,pc : matières déjà choisies sur la page d'accueil.
  const avec = (useSearchParams()[0].get('avec') ?? '').split(',').filter((x) => matiere(x));
  const fermees = MATIERES.filter((x) => etatMatiere(x.id) === 'fermee');
  const [choix, setChoix] = useState(() => [...new Set([id, ...avec])]), [ids, setIds] = useState(null);
  useEffect(() => { rafraichir(); }, [rafraichir]);
  if (ids) return <Ouvertes ids={ids} />;
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const retour = <p className="retour"><Link to={`/matiere/${id}`}>{m.nom}</Link></p>;
  if (etatMatiere(id) === 'ouverte') return <>{retour}<h1>{m.nom} est débloquée</h1><p className="intro">Tous les chapitres et les examens blancs sont ouverts.</p><Link className="bouton principal" to={`/matiere/${id}`}>Voir les chapitres</Link></>;
  const pris = fermees.filter((x) => choix.includes(x.id)), total = francs(pris.length * PRIX);
  return (
    <div className="k-page">{retour}
      <h1>Débloquer {m.nom}</h1>
      <p className="intro">{francs(PRIX)} par matière, à payer une seule fois.</p>
      <ol className="k-etapes">
        <li><h2>Choisis tes matières</h2>
          <ChoixMatieres liste={fermees} choix={choix} changer={setChoix} />
          <p className="k-total">Total <strong aria-live="polite">{total}</strong></p>
        </li>
        <li><h2>Écris-nous sur WhatsApp</h2>
          <p>Le message est déjà écrit, tu n'as qu'à l'envoyer. Nous te donnons le numéro pour faire le dépôt.</p>
          {!WHATSAPP ? <p className="message">Le numéro WhatsApp n'est pas encore en place. Reviens bientôt.</p>
            : pris.length ? <a className="bouton k-whatsapp" href={versWhatsApp(WHATSAPP, messageDemande({ prenom: eleve?.prenom, noms: pris.map((x) => x.nom), total }))} target="_blank" rel="noreferrer">Demander sur WhatsApp</a>
              : <p className="message">Choisis au moins une matière.</p>}
          <p>Ne donne jamais ton code secret Mobile Money, même à nous.</p>
        </li>
        <li><h2>Tape le code reçu</h2>
          <p>Après ton dépôt, nous t'envoyons un code. Il ouvre tes matières tout de suite.</p>
          <SaisirCode ouvert={setIds} />
        </li>
      </ol>
      <Link className="i-lien" to="/inviter"><Icone nom="amis" /><span><strong>Sans payer : invite 5 amis</strong>Tu gagnes la matière de ton choix</span><Icone nom="avant" /></Link>
    </div>
  );
}

// La page du lien envoyé avec le code : /code#ABCD-EFGH.
export function Code() {
  const depart = useLocation().hash.slice(1), [ids, setIds] = useState(null);
  if (ids) return <Ouvertes ids={ids} />;
  return <div className="k-page"><h1>Ouvrir mes matières</h1><p className="intro">Tape le code reçu sur WhatsApp après ton dépôt.</p><SaisirCode key={depart} depart={depart} ouvert={setIds} /><p><Link to="/matieres">Je n'ai pas encore de code</Link></p></div>;
}
