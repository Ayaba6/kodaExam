import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { matiere } from '../matieres/liste.js';
import { francs, STATUTS } from '../lib/paiement.js';
import { comptesActifs, demander, erreurLisible } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';

const OPERATEURS = { orange: 'Orange Money', moov: 'Moov Money' };

export default function Admin() {
  const { eleve } = useDonnees();
  if (!comptesActifs || eleve?.role !== 'admin') return <><h1>Page réservée</h1><p className="intro">Seul un administrateur peut voir les paiements.</p><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  return <Paiements />;
}

function Paiements() {
  const [filtre, setFiltre] = useState('en_attente');
  const [liste, setListe] = useState(null);
  const [message, setMessage] = useState('');
  const charger = useCallback(async () => {
    const { data, error } = await demander((s) => s.from('paiements').select('id,matieres,montant,operateur,numero,reference,statut,motif,cree_le,profils(prenom,ecole)').eq('statut', filtre).order('cree_le', { ascending: filtre === 'en_attente' }).limit(100));
    if (error) setMessage(erreurLisible(error));
    setListe(data ?? []);
  }, [filtre]);
  useEffect(() => { setListe(null); charger(); }, [charger]);
  async function traiter(p, accepter, motif = '') {
    setMessage('');
    const { error } = await demander((s) => s.rpc('traiter_paiement', { p_id: p.id, p_accepter: accepter, p_motif: motif }));
    setMessage(error ? erreurLisible(error) : accepter ? `Matière ouverte pour ${p.profils?.prenom ?? 'l\'élève'}.` : 'Paiement refusé.');
    charger();
  }
  return (
    <>
      <h1>Paiements</h1>
      <p className="intro">Avant de valider, retrouvez la référence et le montant dans l'historique de votre compte Mobile Money.</p>
      <div className="onglets">
        {[['en_attente', 'À vérifier'], ['valide', 'Validés'], ['refuse', 'Refusés']].map(([k, t]) => <button key={k} aria-pressed={filtre === k} onClick={() => setFiltre(k)}>{t}</button>)}
      </div>
      <p className="message" role="status">{message}</p>
      {!liste ? <p>Chargement…</p> : !liste.length ? <p>Aucun paiement ici.</p> : liste.map((p) => <Paiement key={p.id} p={p} traiter={traiter} />)}
    </>
  );
}

function Paiement({ p, traiter }) {
  const [refus, setRefus] = useState(false);
  const [motif, setMotif] = useState('');
  const [occupe, setOccupe] = useState(false);
  const agir = async (...a) => { setOccupe(true); await traiter(p, ...a); setOccupe(false); setRefus(false); };
  return (
    <section className="controle">
      <h2>{francs(p.montant)}, {OPERATEURS[p.operateur]}</h2>
      <dl className="fiche">
        <dt>Référence</dt><dd>{p.reference}</dd>
        <dt>Numéro</dt><dd>{p.numero}</dd>
        <dt>Élève</dt><dd>{p.profils ? [p.profils.prenom, p.profils.ecole].filter(Boolean).join(', ') : 'Compte supprimé'}</dd>
        <dt>Matières</dt><dd>{p.matieres.map((x) => matiere(x)?.nom ?? x).join(', ')}</dd>
        <dt>Déclaré le</dt><dd>{new Date(p.cree_le).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}</dd>
        {p.motif && <><dt>Motif</dt><dd>{p.motif}</dd></>}
      </dl>
      {p.statut !== 'refuse' && (refus
        ? <form className="formulaire" onSubmit={(e) => { e.preventDefault(); agir(false, motif); }}>
          <label>Motif, lu par l'élève<input value={motif} maxLength="200" onChange={(e) => setMotif(e.target.value)} /></label>
          <div className="rang"><button className="principal" disabled={occupe}>Refuser le paiement</button><button type="button" onClick={() => setRefus(false)}>Annuler</button></div>
        </form>
        : <div className="rang">
          {p.statut === 'en_attente' && <button className="principal" disabled={occupe} onClick={() => agir(true)}>Valider le paiement</button>}
          <button disabled={occupe} onClick={() => setRefus(true)}>{p.statut === 'valide' ? 'Annuler la validation' : 'Refuser'}</button>
        </div>)}
      {p.statut === 'refuse' && <p>{STATUTS.refuse}</p>}
    </section>
  );
}
