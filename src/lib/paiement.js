// Prix affiché. Le montant enregistré vient de la table « matieres » : changer les deux ensemble.
export const PRIX = 2000;
// Espaces insécables : le montant ne se coupe pas en fin de ligne.
export const francs = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0F`;

const env = import.meta.env;
export const MOYENS = [
  { id: 'orange', nom: 'Orange Money', numero: env.VITE_PAIEMENT_ORANGE },
  { id: 'moov', nom: 'Moov Money', numero: env.VITE_PAIEMENT_MOOV },
].filter((m) => m.numero);
export const BENEFICIAIRE = env.VITE_PAIEMENT_NOM || '';
export const WHATSAPP = String(env.VITE_WHATSAPP || '').replace(/\D/g, '');
export const STATUTS = { en_attente: 'En vérification', valide: 'Débloquée', refuse: 'Refusé' };
