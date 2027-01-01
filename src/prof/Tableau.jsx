import { Link } from 'react-router-dom';
import { NOMS } from '../matieres/liste.js';
import { EXAMENS_PAR_MATIERE } from '../matieres/lieux.js';
import Icone from '../composants/Icone.jsx';
import { bons } from './Suivi.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import { ilYA, Initiale, Jours, nombre, s, Souci, useBase } from '../admin/commun.jsx';

// La matière du professeur en un coup d'œil : ses abonnés, leur travail, et ce qui leur résiste.
export default function Tableau({ m, choix }) {
  const { eleve } = useDonnees(), { data: r, erreur, relire } = useBase('prof_resume', { p_matiere: m.id }), l = useBase('prof_eleves', { p_matiere: m.id }), suivi = useBase('prof_suivi', { p_matiere: m.id }).data, n = suivi?.nombre, relus = bons(suivi).size, total = m.chapitres.length + EXAMENS_PAR_MATIERE;
  return (
    <>
      <div className="a-haut"><div><h1>Bonjour {eleve.prenom}</h1><p>Professeur : {m.nom}</p></div><div className="rang p-actions">{choix}<Link className="bouton principal" to="/professeur/cours">Modifier les cours</Link></div></div>
      {suivi && <ul className="a-faire">
        {n > 0 && <li><Link to="/professeur/erreurs"><Icone nom="signal" /><span><strong>{n} erreur{s(n)} signalée{s(n)}</strong>À vérifier</span><Icone nom="avant" /></Link></li>}
        <li><Link to="/professeur/cours"><Icone nom="coche" /><span><strong>{relus} sur {total} relus</strong>{relus < total ? 'Leçons et examens à relire' : 'Merci, tout est relu'}</span><Icone nom="avant" /></Link></li>
      </ul>}
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!r ? !erreur && <p role="status">Chargement…</p> : <>
        <dl className="a-chiffres">
          <div><dt>Élève{s(r.abonnes)} abonné{s(r.abonnes)}</dt><dd>{nombre(r.abonnes)}</dd><dd className="a-note">{r.nouveaux ? `+${nombre(r.nouveaux)} en 7 jours` : 'Aucun nouveau en 7 jours'}</dd></div>
          <div><dt>Actif{s(r.actifs)} en 7 jours</dt><dd>{nombre(r.actifs)}</dd><dd className="a-note">{r.abonnes ? `${Math.round((100 * r.actifs) / r.abonnes)} % de vos abonnés` : 'Pas encore d\'abonné'}</dd></div>
          <div><dt>Exercices en 7 jours</dt><dd>{nombre(r.exercices)}</dd><dd className="a-note">{nombre(r.total)} depuis le début</dd></div>
          <div><dt>Réponses justes</dt><dd>{r.total ? `${Math.round((100 * r.reussis) / r.total)} %` : '…'}</dd><dd className="a-note">{r.total ? `${nombre(r.reussis)} sur ${nombre(r.total)}` : 'Pas encore d\'exercice'}</dd></div>
        </dl>
        {!r.abonnes && <p className="p-info">Un élève apparaît ici dès que {m.nom} est ouvert sur son compte, par un code ou par l'administrateur.</p>}
        <div className="a-deux">
          <section className="a-carte"><h2>Ce qui leur résiste</h2><p className="a-lu">Les leçons les moins réussies, à partir de 5 exercices</p>
            {r.lecons.length ? <ul className="a-barres a-justes">{r.lecons.map((x) => <li key={x.chapitre}><Link to={`/professeur/cours/${x.chapitre}`}>{NOMS[x.chapitre] ?? x.chapitre}<small>{x.eleves} élève{s(x.eleves)}, {nombre(x.total)} exercices</small></Link><i><b style={{ width: `${(100 * x.reussis) / x.total}%` }} /></i><strong>{Math.round((100 * x.reussis) / x.total)} %</strong></li>)}</ul> : <p>Pas encore assez d'exercices faits.</p>}</section>
          <Jours titre="Exercices par jour" jours={r.jours} cle="exercices" unite="exercice" />
        </div>
        {l.data?.lignes.length > 0 && <section className="a-carte"><div className="a-ligne"><h2>Derniers actifs</h2><Link to="/professeur/eleves">Tous mes élèves</Link></div>
          <ul className="a-neufs">{l.data.lignes.slice(0, 6).map((e) => <li key={e.id}><Link to={`/professeur/eleves/${e.id}`}><Initiale prenom={e.prenom} /><span><strong>{e.prenom}</strong>{e.ecole || 'École non indiquée'}</span><time>{ilYA(e.dernier)}</time></Link></li>)}</ul></section>}
      </>}
    </>
  );
}
