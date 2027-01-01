import { useState } from 'react';
import { Link } from 'react-router-dom';
import { estExamen, matiereDuLieu, nomDuLieu, versLieu } from '../matieres/lieux.js';
import { NOUVELLES } from '../matieres/liste.js';
import { demander } from '../lib/supabase.js';
import Icone from '../composants/Icone.jsx';
import { date, erreurAdmin, jour, Matieres } from '../admin/commun.jsx';

// Ce qui est relu et n'a pas changé depuis.
export const bons = (suivi) => new Set((suivi?.relus ?? []).filter((r) => !r.change).map((r) => r.cle));
export const Etat = ({ suivi, cle }) => { const r = suivi?.relus.find((x) => x.cle === cle); return r && (r.change ? <em className="r-encore">À relire encore</em> : <em className="r-bon"><Icone nom="coche" />Relu</em>); };

// « J'ai relu, c'est bon » : une leçon ou un examen vérifié par un professeur.
export function Relu({ cle, suivi, relire, attend }) {
  const [occupe, setOccupe] = useState(false), [souci, setSouci] = useState(''), r = suivi?.relus.find((x) => x.cle === cle), quoi = estExamen(cle) ? 'cet examen' : 'cette leçon';
  async function noter(p_oui) {
    setOccupe(true); setSouci('');
    const { error } = await demander((b) => b.rpc('prof_relire', { p_cle: cle, p_oui }));
    if (error) setSouci(erreurAdmin(error)); else await relire();
    setOccupe(false);
  }
  return (
    <div className="r-relu" data-bon={(r && !r.change) || undefined}>
      {r && !r.change ? <><p><Icone nom="coche" /><span><strong>Relu, c'est bon</strong>{r.auteur ?? 'Compte supprimé'}, le {jour(r.cree_le)}</span></p><button type="button" disabled={occupe} onClick={() => noter(false)}>Annuler</button></>
        : <><p><span><strong>{r ? 'À relire encore' : `Avez-vous relu ${quoi} ?`}</strong>{attend ? 'Publiez d\'abord vos changements.' : r ? 'Une autre personne l\'a changé depuis la relecture.' : estExamen(cle) ? 'Les questions, les réponses et les corrections' : NOUVELLES[cle] ? 'Le cours et les exercices' : 'Le cours, le cours animé et les exercices'}</span></p><button type="button" className="principal" disabled={occupe || attend} onClick={() => noter(true)}><Icone nom="coche" />J'ai relu, c'est bon</button></>}
      {souci && <p className="message non" role="alert">{souci}</p>}
    </div>
  );
}

// Les erreurs signalées par les élèves et les professeurs, à vérifier une par une.
export function Erreurs({ suivi, relire, toutes }) {
  const [occupe, setOccupe] = useState(0), [message, setMessage] = useState(null);
  async function regler(e) {
    setOccupe(e.id); setMessage(null);
    const { error } = await demander((b) => b.rpc('signalement_regle', { p_id: e.id }));
    setMessage(error ? { non: true, t: erreurAdmin(error) } : { t: 'C\'est réglé. Merci.' });
    await relire(); setOccupe(0);
  }
  return (
    <>
      <p className={`message a-dit ${message?.non ? 'non' : ''}`} role="status">{message?.t}</p>
      {!suivi.erreurs.length ? <p>Aucune erreur signalée.</p> : <ul className="r-erreurs">{suivi.erreurs.map((e) => (
        <li key={e.id}>
          <div className="f-tete"><h3>{nomDuLieu(e.lieu)}</h3>{toutes && <Matieres ids={[matiereDuLieu(e.lieu).id]} />}</div>
          <p><strong>{e.texte}</strong></p>
          {e.detail && <p className="r-detail">{e.detail}</p>}
          <p className="r-qui">{[e.role === 'eleve' ? `Élève${e.auteur ? ` : ${e.auteur}` : ''}` : e.auteur, date(e.cree_le)].join(', ')}</p>
          <div className="rang"><Link className="bouton" to={`${versLieu(e.lieu)}${e.graine ? `?exemple=${e.graine}` : ''}`}>{estExamen(e.lieu) ? 'Ouvrir l\'examen' : 'Ouvrir la leçon'}</Link><button type="button" disabled={occupe === e.id} onClick={() => regler(e)}>C'est réglé</button></div>
        </li>))}</ul>}
      {suivi.nombre > suivi.erreurs.length && <p>Les {suivi.erreurs.length} dernières sur {suivi.nombre}.</p>}
    </>
  );
}
