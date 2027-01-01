const url = import.meta.env.VITE_SUPABASE_URL;
const cle = import.meta.env.VITE_SUPABASE_ANON_KEY;
const domaine = import.meta.env.VITE_DOMAINE_COMPTES;

export const adresse = { url, cle };

// Sans configuration, l'appli marche en mode invité : tout reste sur le téléphone.
export const comptesActifs = Boolean(url && cle && domaine);

// Le module Supabase est lourd : il n'est téléchargé que si un compte en a besoin.
let promesse = null;
export const client = () => (promesse ??= import('@supabase/supabase-js').then((m) => m.createClient(url, cle)).catch((e) => { promesse = null; throw e; }));
// Renvoie toujours { data, error }, même sans réseau.
export async function demander(f) { try { return await f(await client()); } catch (error) { return { data: null, error }; } }

// Crée le compte d'une autre personne. Un client à part, sans mémoire : la session de l'administrateur ne bouge pas.
export async function creerCompte({ prenom, ecole, numero, code }) {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const aPart = createClient(url, cle, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'kodaexam-autre-compte' } });
    const { data, error } = await aPart.auth.signUp({ email: identifiant(numero), password: code, options: { data: { prenom, ecole } } });
    return { error: error ?? (data.session ? null : { code: 'email_not_confirmed' }) };
  } catch (error) { return { error }; }
}

// 8 chiffres, avec ou sans +226. Renvoie null si le numéro n'est pas valable.
export function numeroLocal(saisie) {
  const c = String(saisie).replace(/\D/g, '').replace(/^(00)?226(?=\d{8}$)/, '');
  return /^\d{8}$/.test(c) ? c : null;
}

// L'élève tape son numéro ; Supabase reçoit une adresse technique où aucun message n'est envoyé.
export const identifiant = (numero) => `226${numero}@${domaine}`;

const ERREURS_CODE = {
  code_inconnu: 'Ce code n\'existe pas. Recopie-le depuis WhatsApp.',
  code_deja_utilise: 'Ce code a déjà servi. Écris-nous sur WhatsApp.',
  matiere_deja_ouverte: 'Tu as déjà une de ces matières. Garde ce code et écris-nous sur WhatsApp : on te le change.',
  trop_d_essais: 'Trop d\'essais. Attends une heure, ou écris-nous sur WhatsApp.',
  deja_traite: 'Ce code est déjà annulé.',
  pas_de_cadeau: 'Il manque encore des amis actifs pour gagner une matière.',
  cadeau_deja_ouvert: 'Tu as déjà cette matière. Choisis-en une autre.',
  non_connecte: 'Reconnecte-toi, puis réessaie.',
  trop_de_signalements: 'Tu as déjà signalé beaucoup d\'erreurs aujourd\'hui. Merci ! Reviens demain.',
  interdit: 'Tu n\'as pas le droit de faire cela.',
};

export function erreurLisible(e) {
  const code = e?.code || '';
  if (ERREURS_CODE[e?.message]) return ERREURS_CODE[e.message];
  if (code === 'PGRST202' || code === 'PGRST205') return 'Ce service n\'est pas encore activé. Préviens le responsable de l\'appli.';
  if (code === 'invalid_credentials') return 'Numéro ou code incorrect.';
  if (code === 'user_already_exists' || code === 'email_exists') return 'Ce numéro a déjà un compte. Connecte-toi.';
  if (code === 'user_banned') return 'Ce compte est suspendu. Écris-nous sur WhatsApp.';
  if (code === 'weak_password') return 'Ce code est trop simple. Choisis-en un autre.';
  if (code.startsWith('over_')) return 'Trop d\'essais. Attends quelques minutes.';
  if (code === 'email_not_confirmed') return 'Compte non activé. Préviens le responsable de l\'appli.';
  if (e?.name === 'AuthRetryableFetchError' || /fetch|network/i.test(e?.message || '')) return 'Pas de connexion. Réessaie quand tu as du réseau.';
  return 'Une erreur est survenue. Réessaie.';
}
