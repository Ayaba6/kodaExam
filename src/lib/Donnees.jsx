import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { client, comptesActifs, demander, identifiant } from './supabase.js';
import { CAHIER_VIDE, noterErreurs } from './revision.js';
import { ecrireMemo, joindreMemos, lireMemo } from './parcours.js';
import { ecrireReglages, lireReglages } from './reglages.js';
import { nettoyer } from './codes.js';
import { garderInvitation } from './invitation.js';
import { gratuit, matiereDe } from '../matieres/liste.js';
import { ecrire, ecrireJournal, fusionner, lire, lireJournal, nouvelId, viderJournal } from './journal.js';

const Contexte = createContext(null);
export const useDonnees = () => useContext(Contexte);
const CLE = 'kodaexam-eleve';
const cleErreurs = (id) => `kodaexam-erreurs-${id || 'invite'}`;
const lireErreurs = (id) => { const c = lire(cleErreurs(id), null); return Array.isArray(c?.liste) ? c : CAHIER_VIDE; };
const MINUTE = 60000;
// Pour l'instant, tout est ouvert partout, même dans le site publié.
// VITE_ESSAI=non dans .env referme les matières : l'élève doit alors les débloquer.
export const ESSAI = import.meta.env.VITE_ESSAI !== 'non';
const aUneSession = () => { try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token/.test(k)); } catch { return false; } };

export function Donnees({ children }) {
  const [eleve, setEleve] = useState(() => lire(CLE, null));
  const [journal, setJournal] = useState(() => lireJournal(lire(CLE, null)?.id));
  const [cahier, setCahier] = useState(() => lireErreurs(lire(CLE, null)?.id));
  const [memo, setMemo] = useState(() => lireMemo(lire(CLE, null)?.id)); // le parcours : cours finis, défis réussis
  const courant = useRef(eleve?.id ?? null);
  const ecoute = useRef(null);
  // Ce qui a déjà été lu sur le serveur, pour ne pas le retélécharger à chaque écran.
  const lu = useRef({ profil: 0, resultats: 0, id: null });
  const chargement = useRef(null);
  // Change à chaque déconnexion : une réponse arrivée trop tard est alors ignorée.
  const tour = useRef(0);
  const enCours = useRef(false);
  const encore = useRef(false);
  const relancer = useRef(() => {});

  const maj = useCallback((id, f) => {
    const j = ecrireJournal(id, f(lireJournal(id)));
    if ((courant.current ?? null) === (id ?? null)) setJournal(j);
  }, []);

  const changerEleve = useCallback((p) => {
    if (!p) { tour.current++; chargement.current = null; lu.current = { profil: 0, resultats: 0, id: null }; }
    courant.current = p?.id ?? null;
    ecrire(CLE, p);
    setEleve(p);
    setJournal(lireJournal(p?.id));
    setCahier(lireErreurs(p?.id));
    setMemo(lireMemo(p?.id));
  }, []);

  const synchroniser = useCallback(async () => {
    const id = courant.current;
    if (!comptesActifs || !id || !navigator.onLine) return;
    if (enCours.current) { encore.current = true; return; }
    enCours.current = true;
    const t = tour.current;
    try {
      const supabase = await client();
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user.id !== id) return;
      const attente = lireJournal(id).filter((r) => !r.envoye).slice(0, 500);
      if (attente.length) {
        const lignes = attente.map(({ id, chapitre, type, reussi, aides, fait_le }) => ({ id, chapitre, type, reussi, aides, fait_le }));
        const { error } = await supabase.from('resultats').upsert(lignes, { onConflict: 'id', ignoreDuplicates: true });
        if (error) return;
        const faits = new Set(lignes.map((l) => l.id));
        maj(id, (j) => j.map((r) => (faits.has(r.id) ? { ...r, envoye: true } : r)));
      }
      if (lu.current.id === id && Date.now() - lu.current.resultats < 30 * MINUTE) return;
      // Le serveur rend 1000 lignes à la fois. Il faut remonter jusqu'au début du parcours, dans la limite de ce que garde le téléphone.
      let data = [], error = null;
      for (let page = 0; page < 4 && !error && data.length === 1000 * page; page++) {
        const r = await supabase.from('resultats').select('id,chapitre,type,reussi,aides,fait_le').eq('eleve', id).order('fait_le', { ascending: false }).range(1000 * page, 1000 * page + 999);
        error = r.error; data = data.concat(r.data ?? []);
      }
      if (!error && tour.current === t) { lu.current = { ...lu.current, id, resultats: Date.now() }; maj(id, (j) => fusionner(j, data)); }
    } catch { /* on réessaiera au retour du réseau */ } finally {
      enCours.current = false;
      if (encore.current) { encore.current = false; setTimeout(() => relancer.current(), 0); }
    }
  }, [maj]);
  relancer.current = synchroniser;

  const charger = useCallback((id) => {
    if (chargement.current?.id === id) return chargement.current.p;
    const t = tour.current;
    const p = (async () => {
      const [profil, paiements] = await Promise.all([
        demander((s) => s.from('profils').select('id,prenom,ecole,role,code_parent').eq('id', id).maybeSingle()),
        demander((s) => s.from('paiements').select('id,matieres,montant,statut,motif,reference,cree_le').eq('eleve', id).order('cree_le', { ascending: false })),
      ]);
      if (tour.current !== t) return;
      // Sans réseau, on garde les matières déjà débloquées sur ce téléphone.
      const avant = lire(CLE, null);
      if (profil.data) {
        changerEleve({ ...profil.data, paiements: paiements.data ?? (avant?.id === id ? avant.paiements : null) ?? [] });
        if (paiements.data) lu.current = { ...lu.current, profil: Date.now() };
      }
      await synchroniser();
    })().finally(() => { if (chargement.current?.p === p) chargement.current = null; });
    chargement.current = { id, p };
    return p;
  }, [changerEleve, synchroniser]);

  const brancher = useCallback(async () => {
    const supabase = await client();
    if (!ecoute.current) {
      ecoute.current = supabase.auth.onAuthStateChange((evt, session) => {
        if (evt === 'SIGNED_OUT') changerEleve(null);
        // Supabase déconseille d'appeler la base directement ici : on attend la fin de l'événement.
        else if (session && (evt === 'INITIAL_SESSION' || (evt === 'SIGNED_IN' && courant.current !== session.user.id))) setTimeout(() => charger(session.user.id).catch(() => {}), 0);
      }).data.subscription;
    }
    return supabase;
  }, [changerEleve, charger]);

  useEffect(() => {
    if (!comptesActifs) return undefined;
    // Un visiteur sans compte ne télécharge pas Supabase.
    const relier = () => { if (courant.current || aUneSession()) brancher().then(synchroniser, () => {}); };
    relier();
    addEventListener('online', relier);
    return () => { ecoute.current?.unsubscribe(); ecoute.current = null; removeEventListener('online', relier); };
  }, [brancher, synchroniser]);

  const ajouter = useCallback((resultats) => {
    const fait_le = new Date().toISOString();
    // « graine » reste sur le téléphone : elle permet de reposer exactement la même question.
    const id = courant.current, c = noterErreurs(lireErreurs(id), resultats);
    ecrire(cleErreurs(id), c); setCahier(c);
    maj(id, (j) => [...resultats.map(({ graine, ...r }) => ({ id: nouvelId(), type: 'exercice', aides: 0, fait_le, ...r, envoye: false })), ...j]);
    synchroniser();
  }, [maj, synchroniser]);

  const marquer = useCallback((f) => { const x = f(lireMemo(courant.current)); ecrireMemo(courant.current, x); setMemo(x); }, []);

  // Les exercices faits avant d'avoir un compte ouvert rejoignent ce compte.
  function reprendreInvite(id) {
    ecrireJournal(id, fusionner(lireJournal(id), []).concat(lireJournal(null).map((r) => ({ ...r, envoye: false }))));
    viderJournal(null);
    const [a, b] = [lireErreurs(id), lireErreurs(null)];
    ecrire(cleErreurs(id), { liste: [...b.liste, ...a.liste.filter((x) => !b.liste.some((y) => y.chapitre === x.chapitre && y.graine === x.graine))], reglees: a.reglees + b.reglees });
    ecrire(cleErreurs(null), null);
    ecrireMemo(id, joindreMemos(lireMemo(id), lireMemo(null))); ecrireMemo(null, null);
    // Son programme de révision aussi, s'il n'en a pas déjà un.
    if (lireReglages(null)) { if (!lireReglages(id)) ecrireReglages(id, lireReglages(null)); ecrireReglages(null, null); }
  }
  async function inscrire({ prenom, ecole, numero, code, invitation }) {
    const supabase = await brancher();
    const { data, error } = await supabase.auth.signUp({ email: identifiant(numero), password: code, options: { data: { prenom, ecole, invitation: nettoyer(invitation) } } });
    if (error) throw error;
    if (!data.session) throw Object.assign(new Error('confirmation'), { code: 'email_not_confirmed' });
    garderInvitation(null);
    reprendreInvite(data.user.id);
    await charger(data.user.id);
  }
  async function connecter({ numero, code }) {
    const supabase = await brancher();
    const { data, error } = await supabase.auth.signInWithPassword({ email: identifiant(numero), password: code });
    if (error) throw error;
    reprendreInvite(data.user.id);
    await charger(data.user.id);
  }
  async function deconnecter() {
    await synchroniser();
    const id = courant.current;
    if (lireJournal(id).every((r) => r.envoye)) viderJournal(id);
    await (await client()).auth.signOut({ scope: 'local' });
    changerEleve(null);
  }
  async function supprimerCompte() {
    const supabase = await client();
    const { error } = await supabase.rpc('supprimer_mon_compte');
    if (error) throw error;
    viderJournal(courant.current);
    ecrire(cleErreurs(courant.current), null);
    ecrireReglages(courant.current, null);
    ecrireMemo(courant.current, null);
    await supabase.auth.signOut({ scope: 'local' });
    changerEleve(null);
  }
  async function renouvelerCode() {
    const { data, error } = await (await client()).rpc('renouveler_code_parent');
    if (error) throw error;
    changerEleve({ ...eleve, code_parent: data });
  }

  // Relu au plus toutes les 5 minutes, sauf demande.
  const rafraichir = useCallback(async (tout_de_suite = false) => {
    if (!comptesActifs || !courant.current) return;
    if (tout_de_suite || Date.now() - lu.current.profil > 5 * MINUTE) await charger(courant.current);
  }, [charger]);
  // Le code donné après le dépôt. Rend les matières qu'il ouvre.
  async function utiliserCode(code) {
    const { data, error } = await (await client()).rpc('utiliser_code', { p_code: code });
    if (error) throw error;
    if (!data?.matieres) throw new Error(data?.erreur);
    return ouvrirIci(data.matieres, code);
  }
  // La matière gagnée en invitant 5 amis.
  async function prendreCadeau(matiere) {
    const { data, error } = await (await client()).rpc('prendre_cadeau', { p_matiere: matiere });
    if (error) throw error;
    return ouvrirIci(data.matieres, 'INVITATION');
  }
  // Le serveur a déjà dit oui : les matières s'ouvrent même si le réseau coupe juste après.
  function ouvrirIci(matieres, reference) {
    const e = lire(CLE, null);
    if (e && e.id === courant.current) changerEleve({ ...e, paiements: [{ id: `ici-${reference}`, matieres, montant: 0, statut: 'valide', motif: '', reference, cree_le: new Date().toISOString() }, ...(e.paiements ?? [])] });
    rafraichir(true).catch(() => {});
    return matieres;
  }
  // « ouverte » ou « fermee »
  const etatMatiere = (m) => {
    if (ESSAI) return 'ouverte';
    if (['professeur', 'admin'].includes(eleve?.role)) return 'ouverte';
    return eleve?.paiements?.some((p) => p.statut === 'valide' && p.matieres.includes(m)) ? 'ouverte' : 'fermee';
  };
  const chapitreOuvert = (c) => gratuit(c) || etatMatiere(matiereDe(c)?.id) === 'ouverte';

  return <Contexte.Provider value={{ eleve, journal, cahier, memo, marquer, etatMatiere, chapitreOuvert, utiliserCode, prendreCadeau, rafraichir, ajouter, inscrire, connecter, deconnecter, supprimerCompte, renouvelerCode }}>{children}</Contexte.Provider>;
}
