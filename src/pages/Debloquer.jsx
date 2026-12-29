import { useEffect, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { matiere, MATIERES } from '../matieres/liste.js';
import { BENEFICIAIRE, francs, MOYENS, PRIX, WHATSAPP } from '../lib/paiement.js';
import { comptesActifs, erreurLisible, numeroLocal } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Debloquer() {
  const { id } = useParams();
  const m = matiere(id);
  const { pathname, search } = useLocation();
  const suite = encodeURIComponent(pathname + search);
  // ?avec=maths,pc : matières déjà choisies sur la page d'accueil.
  const avec = (useSearchParams()[0].get('avec') ?? '').split(',').filter((x) => matiere(x));
  const { eleve, etatMatiere, rafraichir } = useDonnees();
  // L'accès s'ouvre tout seul pendant que l'élève attend sur cette page.
  const attente = m && etatMatiere(id) === 'attente';
  useEffect(() => {
    rafraichir();
    if (!attente) return undefined;
    const t = setInterval(() => { if (document.visibilityState === 'visible') rafraichir(); }, 30000);
    return () => clearInterval(t);
  }, [attente, rafraichir]);

  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const retour = <p className="retour"><Link to={`/matiere/${id}`}>{m.nom}</Link></p>;
  if (etatMatiere(id) === 'ouverte') return <>{retour}<h1>{m.nom} est débloquée</h1><p className="intro">Tous les chapitres et les examens blancs sont ouverts.</p><Link className="bouton principal" to={`/matiere/${id}`}>Voir les chapitres</Link></>;
  if (attente) {
    const p = eleve.paiements.find((x) => x.statut === 'en_attente' && x.matieres.includes(id));
    const texte = `Bonjour, je suis ${eleve.prenom}. J'ai payé ${francs(p.montant)} pour KodaExam, référence ${p.reference}.`;
    return (
      <>{retour}
        <h1>Paiement en vérification</h1>
        <p className="intro">Nous vérifions ton paiement de {francs(p.montant)}, référence {p.reference}. La matière s'ouvrira toute seule.</p>
        <div className="rang"><button className="principal" onClick={() => rafraichir(true)}>Vérifier maintenant</button>
          {WHATSAPP && <a className="bouton" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`} target="_blank" rel="noreferrer">Demander par WhatsApp</a>}</div>
      </>
    );
  }
  const refus = eleve?.paiements?.find((x) => x.matieres.includes(id));
  return (
    <>{retour}
      <h1>Débloquer {m.nom}</h1>
      <p className="intro">{francs(PRIX)} par matière, à payer une seule fois.</p>
      {refus?.statut === 'refuse' && <p className="message non">Ton paiement {refus.reference} a été refusé. {refus.motif || 'Vérifie la référence et recommence.'}</p>}
      {!eleve
        ? <><p>Il faut un compte pour garder tes matières, même si tu changes de téléphone.</p>
          <div className="rang"><Link className="bouton principal" to={`/compte?suite=${suite}`}>Créer mon compte</Link><Link className="bouton" to={`/compte?mode=connexion&suite=${suite}`}>J'ai déjà un compte</Link></div></>
        : comptesActifs && MOYENS.length ? <Formulaire initiales={[...new Set([id, ...avec])]} /> : <p className="message">Le paiement n'est pas encore ouvert. Reviens bientôt.</p>}
    </>
  );
}

function Formulaire({ initiales }) {
  const { etatMatiere, declarerPaiement } = useDonnees();
  const [choix, setChoix] = useState(() => initiales.filter((x) => etatMatiere(x) === 'fermee'));
  const [moyen, setMoyen] = useState(MOYENS[0].id);
  const [tel, setTel] = useState('');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [occupe, setOccupe] = useState(false);
  const m = MOYENS.find((x) => x.id === moyen), total = francs(choix.length * PRIX);
  async function envoyer(e) {
    e.preventDefault();
    const numero = numeroLocal(tel);
    if (!choix.length) return setMessage('Choisis au moins une matière.');
    if (!numero) return setMessage('Le numéro doit avoir 8 chiffres.');
    if (reference.replace(/\s/g, '').length < 4) return setMessage('Recopie la référence reçue par SMS.');
    setOccupe(true); setMessage('');
    try { await declarerPaiement({ matieres: choix, operateur: moyen, numero, reference }); } catch (err) { setMessage(erreurLisible(err)); }
    setOccupe(false);
  }
  return (
    <form className="formulaire" onSubmit={envoyer}>
      <fieldset className="choix"><legend>1. Choisis tes matières</legend>
        {MATIERES.filter((x) => etatMatiere(x.id) === 'fermee').map((x) => (
          <label key={x.id}><input type="checkbox" checked={choix.includes(x.id)} onChange={() => setChoix(choix.includes(x.id) ? choix.filter((y) => y !== x.id) : [...choix, x.id])} /><span>{x.nom}</span></label>
        ))}
      </fieldset>
      <fieldset className="choix"><legend>2. Envoie {total}</legend>
        {MOYENS.map((x) => <label key={x.id}><input type="radio" name="moyen" checked={moyen === x.id} onChange={() => setMoyen(x.id)} /><span>{x.nom}</span></label>)}
        <p className="numero">{m.numero}</p>
        {BENEFICIAIRE && <p>Au nom de {BENEFICIAIRE}. Vérifie ce nom avant de confirmer.</p>}
      </fieldset>
      <fieldset className="choix"><legend>3. Dis-nous que c'est fait</legend>
        <label className="champ">Numéro qui a payé<input type="tel" value={tel} onChange={(e) => setTel(e.target.value)} /></label>
        <label className="champ">Référence de la transaction, dans le SMS<input value={reference} maxLength="40" autoComplete="off" autoCapitalize="characters" onChange={(e) => setReference(e.target.value)} /></label>
        <p>Ne donne jamais ton code secret Mobile Money.</p>
      </fieldset>
      <button className="principal" disabled={occupe}>{occupe ? 'Un instant…' : `J'ai payé ${total}`}</button>
      <p className="message non" role="status">{message}</p>
    </form>
  );
}
