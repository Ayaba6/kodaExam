// Prix affiché. Le montant proposé pour un code vient de la table « matieres » : changer les deux ensemble.
export const PRIX = 2000;
// Espaces insécables : le montant ne se coupe pas en fin de ligne.
export const francs = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0F`;

// Le numéro WhatsApp qui reçoit les demandes, avec l'indicatif : 22670000000.
export const WHATSAPP = String(import.meta.env.VITE_WHATSAPP || '').replace(/\D/g, '');
export const STATUTS = { en_attente: 'En vérification', valide: 'Débloquée', refuse: 'Annulé' };
