import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { matiere } from '../matieres/liste.js';
import { francs, STATUTS } from '../lib/paiement.js';
import { ecrireCode } from '../lib/codes.js';
import Entree from './Entree.jsx';
import Apparence from '../composants/Apparence.jsx';
import { comptesActifs, erreurLisible } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Compte({ retenu, retenir }) {
  const { eleve } = useDonnees();
  const [params] = useSearchParams();
  const suite = params.get('suite');
  // Seulement une page de l'appli, jamais une adresse extérieure.
  if (eleve && !retenu) return /^\/[a-z]/.test(suite ?? '') ? <Navigate to={suite} replace /> : <Profil />;
  return comptesActifs ? <Entree connexion={params.get('mode') === 'connexion'} retenir={retenir} /> : <><h1>Compte</h1><p className="intro">Les comptes ne sont pas encore activés. Tu peux déjà utiliser les chapitres gratuits : tes résultats restent sur ce téléphone.</p><Apparence /></>;
}

function Profil() {
  const { eleve, deconnecter, supprimerCompte } = useDonnees();
  const [sur, setSur] = useState(false);
  const [message, setMessage] = useState('');
  // Le compte de l'administrateur : pas de matières, et pas de suppression en deux touches.
  if (eleve.role === 'admin') return <><h1>{eleve.prenom}</h1><p className="intro">Compte administrateur</p><button onClick={deconnecter}>Me déconnecter</button><Apparence /></>;
  return (
    <>
      <h1>{eleve.prenom}</h1>
      {eleve.ecole && <p className="intro">{eleve.ecole}</p>}
      <div className="rang">
        {eleve.role !== 'eleve' && <Link className="bouton principal" to="/professeur">Contrôler les corrigés</Link>}
        <button onClick={deconnecter}>Me déconnecter</button>
      </div>
      <Apparence />
      <h2>Mes matières débloquées</h2>
      <p><Link to="/code">J'ai reçu un code</Link></p>
      <p><Link to="/inviter">Inviter 5 amis et gagner une matière</Link></p>
      {eleve.paiements?.length ? eleve.paiements.map((p) => (
        <p key={p.id}><strong>{p.matieres.map((x) => matiere(x)?.nom ?? x).join(', ')}</strong><br />{p.reference.startsWith('INVITATION') ? 'Gagnée en invitant des amis.' : p.reference.startsWith('ADMIN-') ? 'Ouverte par KodaExam.' : `${p.montant > 0 ? `${francs(p.montant)}, ` : ''}code ${ecrireCode(p.reference)}.`} {STATUTS[p.statut]}{p.motif && ` : ${p.motif}`}</p>
      )) : <p>Aucune pour le moment. <Link to="/matieres">Voir les matières</Link></p>}
      <h2>Supprimer le compte</h2>
      <p>Ton compte, tes résultats et tes matières débloquées seront effacés pour toujours. Nous gardons seulement la trace des paiements.</p>
      <button onClick={async () => { if (!sur) return setSur(true); try { await supprimerCompte(); } catch (e) { setMessage(erreurLisible(e)); } }}>{sur ? 'Oui, tout effacer' : 'Supprimer mon compte'}</button>
      {sur && <button onClick={() => setSur(false)}>Annuler</button>}
      <p className="message non" role="status">{message}</p>
    </>
  );
}
