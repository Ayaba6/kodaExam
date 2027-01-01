import { Fragment, Suspense, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { creer } from '../matieres/contenu.js';
import { BLANCS } from '../matieres/examens.js';
import { lieuExamen } from '../matieres/lieux.js';
import { ecrireNote } from '../lib/notes.js';
import { useLot } from '../lib/lot.js';
import { Html, Redaction } from '../composants/Maths.jsx';
import Corrige from '../composants/Corrige.jsx';
import Grille from '../composants/Grille.jsx';
import Icone from '../composants/Icone.jsx';
import Signaler from '../composants/Signaler.jsx';
import { useBase } from '../admin/commun.jsx';
import { Correction } from './Exercices.jsx';
import { bons, Etat, Relu } from './Suivi.jsx';

const Attendre = ({ children }) => <Suspense fallback={<p role="status">Chargement…</p>}>{children}</Suspense>;
export const Choix = ({ m, ici }) => <nav className="k-filtres r-vues" aria-label="À relire"><Link aria-current={ici === 'lecons' ? 'page' : undefined} to="/professeur/cours">Leçons</Link><Link aria-current={ici === 'examens' ? 'page' : undefined} to={`/professeur/examens/${m.id}`}>Examens blancs</Link></nav>;

// Les examens blancs de la matière, à relire.
export default function Examens(props) { return <Attendre><Liste {...props} /></Attendre>; }
function Liste({ m, choix }) {
  useLot(m.id);
  const { data: suivi } = useBase('prof_suivi', { p_matiere: m.id }), [reste, setReste] = useState(false), { EXAMENS, FAMILLES, SUJETS } = BLANCS[m.id];
  const ok = bons(suivi), prets = EXAMENS.filter((x) => SUJETS[x.id]), faits = prets.filter((x) => ok.has(lieuExamen(m.id, x.id))).length;
  return (
    <>
      <div className="a-haut"><div><h1>Examens de {m.nom}</h1><p>{prets.length} examens{suivi && `, ${faits} relu${faits > 1 ? 's' : ''}`}</p></div>{choix}</div>
      <Choix m={m} ici="examens" />
      {suivi && <label className="r-seul"><input type="checkbox" checked={reste} onChange={(e) => setReste(e.target.checked)} />Montrer seulement ce qui reste à relire</label>}
      <div className="p-chapitres">{FAMILLES.map(([type, titre]) => { const l = prets.filter((x) => x.type === type && !(reste && ok.has(lieuExamen(m.id, x.id)))); return l.length > 0 && (
        <section className="a-carte" key={type}><h2>{titre}</h2><ul>{l.map((x) => <li key={x.id}><Link to={`/professeur/examens/${m.id}/${x.id}`}><span>{x.t}</span><Etat suivi={suivi} cle={lieuExamen(m.id, x.id)} /><Icone nom="avant" /></Link></li>)}</ul></section>); })}</div>
      {reste && faits === prets.length && <p className="a-vide">Tout est relu.</p>}
    </>
  );
}

// Un examen ouvert en entier, avec les réponses et les corrections : pas besoin de le faire pour le vérifier.
export function Examen(props) { return <Attendre><Lire {...props} /></Attendre>; }
function Lire({ m, id }) {
  useLot(m.id);
  const { EXAMENS, SUJETS, composerSujet } = BLANCS[m.id], x = EXAMENS.find((e) => e.id === id && SUJETS[e.id]), { data: suivi, relire } = useBase('prof_suivi', { p_matiere: m.id });
  const l = useMemo(() => (x ? composerSujet(x.id).map((q) => ({ ...q, ex: creer(q.id, q.graine) })) : []), [x]);
  const retour = <Link className="a-retour" to={`/professeur/examens/${m.id}`}>Tous les examens</Link>;
  if (!x) return <>{retour}<h1>Examen introuvable</h1></>;
  const relu = <Relu cle={lieuExamen(m.id, x.id)} suivi={suivi} relire={relire} />;
  return (
    <div className="r-examen">
      {retour}<h1>{x.t}</h1><p>{m.nom}, {l.length} questions. Les réponses justes sont déjà écrites.</p>
      <p className="p-info">Une erreur ? Un examen ne se modifie pas ici : <Link to="/professeur/photos">envoyez une photo</Link> de la correction, ou écrivez-la sous la question.</p>
      {relu}
      {x.corrige && <Corrige texte={x.corrige} />}
      {l.map((q, i) => (
        <Fragment key={q.graine}>
          {q.groupe !== l[i - 1]?.groupe && <h2>{SUJETS[x.id][q.groupe].titre}</h2>}
          {q.ex.contexte && !l.slice(0, i).some((y) => y.ex.contexte === q.ex.contexte) && <Html de="div" className="enonce r-texte" texte={q.ex.contexte} />}
          <section className="a-carte" id={`q${i + 1}`}>
            <h3>Question {i + 1} <small>{ecrireNote(q.ex.points ?? 1)} point{(q.ex.points ?? 1) > 1 ? 's' : ''}</small></h3>
            <Correction ex={q.ex} />
            {q.ex.dictee && <p className="r-texte">{q.ex.dictee.join(' ')}</p>}
            <Redaction ex={q.ex} />
            {q.ex.sujets && <div inert><Grille ex={q.ex} choisir={() => {}} /></div>}
            <Signaler lieu={lieuExamen(m.id, x.id)} titre={`Question ${i + 1}`} enonce={q.ex.question ?? q.ex.q} equipe />
          </section>
        </Fragment>))}
      {relu}
    </div>
  );
}
