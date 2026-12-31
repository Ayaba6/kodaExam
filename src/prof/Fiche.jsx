import { Link, useParams } from 'react-router-dom';
import { NOMS } from '../matieres/liste.js';
import { ilYA, Initiale, jour, Jours, nombre, s, Souci, useBase } from '../admin/commun.jsx';

// Un élève abonné : son travail dans la matière du professeur, et rien d'autre.
export default function Fiche({ m }) {
  const { id } = useParams(), { data: e, erreur, relire } = useBase('prof_eleve', { p_matiere: m.id, p_id: id });
  const retour = <Link className="a-retour" to="/professeur/eleves">Tous mes élèves</Link>;
  if (!e) return <>{retour}{erreur ? <Souci erreur={erreur} relire={relire} /> : <p role="status">Chargement…</p>}</>;
  const total = e.lecons.reduce((t, x) => t + x.total, 0), justes = e.lecons.reduce((t, x) => t + x.reussis, 0), revoir = e.lecons.filter((x) => x.total >= 3 && x.reussis * 2 < x.total);
  return (
    <>
      {retour}
      <div className="a-haut a-qui"><Initiale prenom={e.prenom} /><div><h1>{e.prenom}</h1><p>{e.ecole || 'École non indiquée'}, abonné en {m.nom} depuis le {jour(e.depuis)}</p></div></div>
      <dl className="a-chiffres">
        <div><dt>Exercice{s(total)} fait{s(total)}</dt><dd>{nombre(total)}</dd><dd className="a-note">{total ? `${justes} juste${s(justes)}` : 'Pas encore commencé'}</dd></div>
        <div><dt>Réponses justes</dt><dd>{total ? `${Math.round((100 * justes) / total)} %` : '…'}</dd></div>
        <div><dt>Leçons vues</dt><dd>{e.lecons.length} sur {m.chapitres.length}</dd></div>
        <div><dt>Dernière activité</dt><dd className="a-mot">{ilYA(e.lecons[0]?.dernier)}</dd></div>
      </dl>
      <div className="a-deux">
        <section className="a-carte"><h2>Résultats par leçon</h2>
          {e.lecons.length ? <ul className="a-chapitres">{e.lecons.map((x) => <li key={x.chapitre}><span><strong>{NOMS[x.chapitre] ?? x.chapitre}</strong>{ilYA(x.dernier)}</span><b>{x.reussis} sur {x.total}</b></li>)}</ul> : <p>Aucun exercice pour le moment.</p>}</section>
        <div><Jours titre="Exercices par jour" jours={e.jours} cle="exercices" unite="exercice" />
          <section className="a-carte"><h2>À revoir avec l'élève</h2>{revoir.length ? <ul className="a-chapitres">{revoir.map((x) => <li key={x.chapitre}><span><strong>{NOMS[x.chapitre] ?? x.chapitre}</strong></span><b>{Math.round((100 * x.reussis) / x.total)} %</b></li>)}</ul> : <p>{total ? 'Aucune leçon sous 50 %.' : 'Rien à montrer pour le moment.'}</p>}</section></div>
      </div>
    </>
  );
}
