import { Link } from 'react-router-dom';
import { MATIERES } from '../matieres/liste.js';
import { francs } from '../lib/paiement.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Icone from '../composants/Icone.jsx';
import { ilYA, Initiale, Jours, nombre, s, Souci, useBase } from './commun.jsx';

// La vue d'ensemble : les chiffres, ce qui demande une action, les derniers inscrits.
export default function Tableau() {
  const { eleve } = useDonnees(), { data: r, erreur, relire } = useBase('admin_resume'), neufs = useBase('admin_eleves', { p_cherche: '', p_filtre: 'tous', p_tri: 'recents', p_page: 0 }), photos = useBase('admin_depots').data?.nombres.recu ?? 0, erreurs = useBase('admin_suivi').data?.nombre ?? 0;
  const plus = r && Math.max(1, ...Object.values(r.matieres));
  return (
    <>
      <div className="a-haut"><div><h1>Bonjour {eleve.prenom}</h1><p>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
        <Link className="bouton principal" to="/admin/codes">Créer un code</Link></div>
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!r ? !erreur && <p role="status">Chargement…</p> : <>
        <dl className="a-chiffres">
          <div><dt>Élève{s(r.eleves)} inscrit{s(r.eleves)}</dt><dd>{nombre(r.eleves)}</dd><dd className="a-note">{r.nouveaux ? `+${nombre(r.nouveaux)} en 7 jours` : 'Aucun en 7 jours'}</dd></div>
          <div><dt>Actif{s(r.actifs)} en 7 jours</dt><dd>{nombre(r.actifs)}</dd><dd className="a-note">{nombre(r.exercices)} exercice{s(r.exercices)} fait{s(r.exercices)}</dd></div>
          <div><dt>Avec une matière ouverte</dt><dd>{nombre(r.debloques)}</dd><dd className="a-note">{r.eleves ? `${Math.round((100 * r.debloques) / r.eleves)} % des élèves` : 'Pas encore d\'élève'}</dd></div>
          <div><dt>Dépôts reçus</dt><dd>{francs(r.depots)}</dd><dd className="a-note">{francs(r.depots_30)} en 30 jours</dd></div>
        </dl>
        {(erreurs > 0 || photos > 0 || r.codes_libres > 0 || r.sans_exercice > 0) && <ul className="a-faire">
          {erreurs > 0 && <li><Link to="/admin/relecture"><Icone nom="signal" /><span><strong>{nombre(erreurs)} erreur{s(erreurs)} signalée{s(erreurs)}</strong>Par les élèves et les professeurs</span><Icone nom="avant" /></Link></li>}
          {photos > 0 && <li><Link to="/admin/photos"><Icone nom="photo" /><span><strong>{nombre(photos)} envoi{s(photos)} de photos à mettre au propre</strong>Reçu{s(photos)} des professeurs</span><Icone nom="avant" /></Link></li>}
          {r.codes_libres > 0 && <li><Link to="/admin/codes"><Icone nom="paiement" /><span><strong>{nombre(r.codes_libres)} code{s(r.codes_libres)} pas encore utilisé{s(r.codes_libres)}</strong>Voir et renvoyer</span><Icone nom="avant" /></Link></li>}
          {r.sans_exercice > 0 && <li><Link to="/admin/eleves?filtre=jamais"><Icone nom="amis" /><span><strong>{nombre(r.sans_exercice)} élève{s(r.sans_exercice)} n'{r.sans_exercice > 1 ? 'ont' : 'a'} pas commencé</strong>Les relancer sur WhatsApp</span><Icone nom="avant" /></Link></li>}
        </ul>}
        <div className="a-deux"><Jours titre="Inscriptions" jours={r.jours} cle="inscrits" unite="inscription" /><Jours titre="Élèves actifs" jours={r.jours} cle="actifs" unite="élève" /></div>
        <div className="a-deux">
          <section className="a-carte"><div className="a-ligne"><h2>Derniers inscrits</h2><Link to="/admin/eleves">Tous les élèves</Link></div>
            {neufs.data?.lignes.length ? <ul className="a-neufs">{neufs.data.lignes.slice(0, 6).map((e) => <li key={e.id}><Link to={`/admin/eleves/${e.id}`}><Initiale prenom={e.prenom} /><span><strong>{e.prenom}</strong>{e.ecole || 'École non indiquée'}</span><time>{ilYA(e.cree_le)}</time></Link></li>)}</ul> : <p>{neufs.erreur || (neufs.attente ? 'Chargement…' : 'Aucun élève inscrit pour le moment.')}</p>}</section>
          <section className="a-carte"><h2>Matières ouvertes</h2><p className="a-lu">Nombre d'élèves par matière</p>
            <ul className="a-barres">{MATIERES.map((m) => <li key={m.id}><span>{m.nom}</span><i><b style={{ width: `${(100 * (r.matieres[m.id] ?? 0)) / plus}%` }} /></i><strong>{nombre(r.matieres[m.id] ?? 0)}</strong></li>)}</ul></section>
        </div>
      </>}
    </>
  );
}
