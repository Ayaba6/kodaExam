import { useCallback, useEffect, useRef, useState } from 'react';
import { matiere } from '../matieres/liste.js';
import { demander, erreurLisible } from '../lib/supabase.js';

export const s = (n) => (n > 1 ? 's' : '');
export const nombre = (n) => Number(n).toLocaleString('fr-FR');
export const noms = (ids) => ids.map((x) => matiere(x)?.nom ?? x);
export const enPaires = (n) => n.replace(/(\d\d)(?=\d)/g, '$1 ');
export const date = (d) => new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
export const jour = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
export function ilYA(d) {
  if (!d) return 'Jamais';
  const minuit = (x) => new Date(x).setHours(0, 0, 0, 0), n = Math.round((minuit(Date.now()) - minuit(d)) / 864e5);
  return n <= 0 ? 'Aujourd\'hui' : n === 1 ? 'Hier' : n < 30 ? `Il y a ${n} jours` : jour(d);
}

const ERREURS = {
  interdit: 'Votre compte n\'a pas ce droit. Reconnectez-vous, ou demandez à l\'administrateur.',
  eleve_inconnu: 'Ce compte élève n\'existe plus.',
  prof_inconnu: 'Ce compte professeur n\'existe plus.',
  matiere_deja_ouverte: 'L\'élève a déjà une de ces matières.',
  prenom_vide: 'Écrivez un prénom.',
  montant_invalide: 'Écrivez le montant en chiffres.',
  lieu_inconnu: 'Cette leçon n\'existe plus.',
  trop_de_signalements: 'Vous avez déjà signalé beaucoup d\'erreurs aujourd\'hui. Reprenez demain.',
  deja_traite: 'C\'est déjà fait.',
  compte_inconnu: 'Aucun compte élève ou professeur avec ce numéro. La personne doit d\'abord s\'inscrire dans l\'appli.',
  modifie_entretemps: 'Quelqu\'un a publié cette leçon pendant votre travail. Choisissez quelle version garder.',
  photos_manquantes: 'Une photo n\'est pas arrivée. Envoyez de nouveau.',
  deja_commence: 'L\'administrateur a déjà commencé : cet envoi ne se retire plus.',
  depot_inconnu: 'Cet envoi n\'existe plus.',
  contenu_trop_long: 'Cette leçon est trop longue. Raccourcissez-la.',
};
export const erreurAdmin = (e) => ERREURS[e?.message]
  ?? (['PGRST202', 'PGRST205'].includes(e?.code) || /bucket not found/i.test(e?.message ?? '') ? 'Il manque un fichier dans Supabase : lancez le dernier fichier de supabase/migrations dans SQL Editor.' : erreurLisible(e).replace('Réessaie quand tu as', 'Réessayez quand vous avez').replace(/Réessaie\.$/, 'Réessayez.').replace('Choisis-en', 'Choisissez-en').replace('Attends ', 'Attendez ').replace('Préviens', 'Prévenez'));

// Lit une fonction de la base. Une réponse en retard n'écrase jamais une plus récente.
export function useBase(fonction, valeurs) {
  const [etat, setEtat] = useState({ data: null, erreur: '', attente: true }), tour = useRef(0), cle = JSON.stringify(valeurs ?? {});
  const relire = useCallback(async () => {
    const t = ++tour.current;
    setEtat((x) => ({ ...x, attente: true }));
    const { data, error } = await demander((b) => b.rpc(fonction, JSON.parse(cle)));
    if (t === tour.current) setEtat((x) => ({ data: error ? x.data : data, erreur: error ? erreurAdmin(error) : '', attente: false }));
  }, [fonction, cle]);
  useEffect(() => { relire(); return () => { tour.current++; }; }, [relire]);
  return { ...etat, relire };
}

export const Souci = ({ erreur, relire }) => <div className="a-souci" role="alert"><p>{erreur}</p><button onClick={relire}>Réessayer</button></div>;
export const Initiale = ({ prenom }) => <span className="a-tete" aria-hidden="true">{prenom.trim()[0]?.toUpperCase() ?? '?'}</span>;
export const Matieres = ({ ids }) => <span className="k-mats">{ids.map((id) => <span key={id} style={{ '--c': matiere(id)?.couleur }}>{matiere(id)?.nom ?? id}</span>)}</span>;

// Des barres, une par jour. La valeur se lit au survol, au doigt ou au clavier, et dans le tableau.
export function Jours({ titre, jours, cle, unite }) {
  const [vu, setVu] = useState(null), max = Math.max(...jours.map((j) => j[cle])), haut = Math.max(4, Math.ceil(max / 4) * 4), total = jours.reduce((t, j) => t + j[cle], 0);
  const dit = (j, long) => new Date(`${j.jour}T00:00`).toLocaleDateString('fr-FR', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' });
  const j = vu !== null && jours[vu];
  return (
    <section className="a-carte a-jours">
      <h2>{titre}</h2>
      <p className="a-lu" aria-live="polite">{j ? <><strong>{nombre(j[cle])}</strong> {unite}{s(j[cle])}, {dit(j, true)}</> : total ? 'Les 14 derniers jours' : 'Rien ces 14 derniers jours'}</p>
      <div className="a-plan" onPointerLeave={() => setVu(null)}>
        {[1, 0.5, 0].map((x) => <i key={x} style={{ bottom: `${x * 100}%` }}><span>{nombre(haut * x)}</span></i>)}
        <ol>{jours.map((x, i) => <li key={x.jour}><button type="button" aria-label={`${dit(x, true)} : ${x[cle]} ${unite}${s(x[cle])}`} className={vu === i ? 'vu' : ''} onPointerEnter={() => setVu(i)} onFocus={() => setVu(i)} onBlur={() => setVu(null)} onClick={() => setVu(i)}><b style={{ height: `${(100 * x[cle]) / haut}%` }} /></button></li>)}</ol>
      </div>
      <p className="a-dates" aria-hidden="true"><span>{dit(jours[0])}</span><span>{dit(jours[7])}</span><span>{dit(jours.at(-1))}</span></p>
      <details><summary>Voir en tableau</summary><table><thead><tr><th>Jour</th><th>{titre}</th></tr></thead><tbody>{jours.map((x) => <tr key={x.jour}><td>{dit(x)}</td><td>{x[cle]}</td></tr>)}</tbody></table></details>
    </section>
  );
}
