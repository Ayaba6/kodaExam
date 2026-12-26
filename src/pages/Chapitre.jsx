import { Fragment, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { cours, creer } from '../matieres/contenu.js';
import { leconRacines } from '../maths/prof.js';
import { matiereDe, NOMS } from '../matieres/liste.js';
import { Etapes, Html } from '../composants/Maths.jsx';
import Exercice from '../composants/Exercice.jsx';
import Prof from '../composants/Prof.jsx';
import Verrou from '../composants/Verrou.jsx';
import { useApparitions } from '../lib/mouvement.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Chapitre() {
  const { id } = useParams();
  const m = matiereDe(id);
  const { ajouter, chapitreOuvert } = useDonnees();
  const [onglet, setOnglet] = useState(useLocation().state?.exos ? 'exos' : 'plan');
  if (!m) return <><h1>Chapitre introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const n = m.chapitres.findIndex((c) => c.id === id);
  return (
    <>
      <p className="retour"><Link to={`/matiere/${m.id}`}>{m.nom}</Link></p>
      <div className="s-couverture s-mince" style={{ '--c': m.couleur }}>
        <p>Chapitre {n + 1} sur {m.chapitres.length}</p>
        <h1>{NOMS[id]}</h1>
      </div>
      {!chapitreOuvert(id) ? <Verrou m={m} quoi="Ce chapitre" /> : <>
        <div className="s-onglets" data-second={onglet === 'exos' || undefined}>
          <button aria-pressed={onglet === 'plan'} onClick={() => setOnglet('plan')}>Cours</button>
          <button aria-pressed={onglet === 'exos'} onClick={() => setOnglet('exos')}>Exercices</button>
        </div>
        {onglet === 'plan'
          ? <Plan key={id} id={id} p={cours(id)} continuer={() => { setOnglet('exos'); scrollTo(0, 0); }} />
          : <div className="s-monte"><Exercice key={id} id={id} noter={(reussi, aides, graine) => ajouter([{ chapitre: id, reussi, aides, graine }])} /></div>}
      </>}
    </>
  );
}

// Un exercice du chapitre, fait avec l'élève : il ouvre chaque étape quand il a compris la précédente.
function Ensemble({ ex, lecon }) {
  const [vues, setVues] = useState(1), [prof, setProf] = useState(false), fini = vues === ex.s.length;
  return (
    <section className="s-ensemble">
      <h2>On le fait ensemble</h2>
      <Html de="div" className="enonce" texte={ex.q} />
      {ex.qcm && <ul className="s-propositions">{ex.sel[0].map((c) => <Html de="li" key={c} texte={c} />)}</ul>}
      {prof ? <Prof lecon={lecon} fermer={() => setProf(false)} /> : <>
      {lecon && <button className="principal p-ouvrir" onClick={() => setProf(true)}>Regarder le prof corriger</button>}
      <Etapes etapes={ex.s.slice(0, vues)} complet={fini} />
      {fini ? <p className="message oui"><span>C'est fini. Tu as vu les {ex.s.length} étapes.</span></p>
        : <button onClick={() => setVues(vues + 1)}>J'ai compris, étape suivante ({vues} sur {ex.s.length})</button>}
      </>}
    </section>
  );
}

function Plan({ id, p, continuer }) {
  const racine = useApparitions();
  // Toujours le même exemple pour un chapitre. Les chapitres sans étapes détaillées gardent leur exemple écrit.
  const guide = useMemo(() => { const x = creer(id, 1); return typeof x.s[0] === 'string' ? null : x; }, [id]);
  // Essai : pour l'instant, le prof ne corrige que cet exemple.
  const lecon = useMemo(() => (id === 'racines' && guide ? leconRacines(...[...guide.q.matchAll(/"r">(\d+)</g)].map((x) => +x[1])) : null), [id, guide]);
  return (
    <div className="s-cours" ref={racine}>
      <section className="s-idee s-monte"><h2>L'idée</h2><Html de="p" texte={p.idee} /></section>
      <section className="s-regles" data-anime="monte"><h2>À savoir par cœur</h2><ul>{p.regles.map((x, i) => <Html de="li" key={i} texte={x} />)}</ul></section>
      <section className="s-methode" data-anime="monte"><h2>La méthode</h2><p>Fais toujours ces étapes, dans cet ordre.</p>{p.methodes.map((m) => <Fragment key={m.quand}><h3>{m.quand}</h3><ol>{m.etapes.map((x) => <Html de="li" key={x} texte={x} />)}</ol></Fragment>)}</section>
      {guide ? <Ensemble ex={guide} lecon={lecon} /> : <section className="s-exemple" data-anime="ecrit"><h2>Un exemple</h2><div>{p.exemple.map((x, i) => <Html de="p" key={i} style={{ '--i': i }} texte={x} />)}</div></section>}
      <section className="s-pieges" data-anime="monte"><h2>Les pièges</h2><ul>{p.pieges.map((x, i) => <Html de="li" key={i} texte={x} />)}</ul></section>
      <button className="principal" onClick={continuer}>À toi : passer aux exercices</button>
    </div>
  );
}
