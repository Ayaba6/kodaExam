import { Fragment, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { cours, creer } from '../matieres/contenu.js';
import { matiereDe, NOMS, place } from '../matieres/liste.js';
import { Etapes, Html } from '../composants/Maths.jsx';
import Exercice from '../composants/Exercice.jsx';
import { AppelerProf } from '../composants/Prof.jsx';
import Icone from '../composants/Icone.jsx';
import Lecon from '../composants/Lecon.jsx';
import Anime from '../composants/Anime.jsx';
import { ANIMES } from '../anime/index.js';
import Regles from '../composants/Regles.jsx';
import { SANS_QUESTION } from '../matieres/bareme.js';
import { ASTUCES, charger } from '../matieres/lots.js';
import { useLot } from '../lib/lot.js';
import { ecrire, lire } from '../lib/journal.js';
import Verrou from '../composants/Verrou.jsx';
import { useApparitions } from '../lib/mouvement.js';
import { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Chapitre() {
  const { id } = useParams();
  const m = matiereDe(id);
  const { ajouter, chapitreOuvert } = useDonnees();
  const [onglet, setOnglet] = useState(useLocation().state?.exos ? 'exos' : 'plan');
  // Le cours animé n'attend pas le reste : la matière se charge pendant qu'il joue.
  useEffect(() => { if (m) charger(m.id).catch(() => {}); }, [m]);
  if (!m) return <><h1>Chapitre introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const n = m.chapitres.findIndex((c) => c.id === id), p = place(m, id), suivante = p?.lecons[p.rang];
  return (
    <>
      <p className="retour"><Link to={`/matiere/${m.id}`}>{m.nom}</Link></p>
      <Couverture m={m} mince>
        <p>{p ? `Chapitre ${p.n} : ${p.t}${p.lecons.length > 1 ? `, leçon ${p.rang} sur ${p.lecons.length}` : ''}` : `Chapitre ${n + 1} sur ${m.chapitres.length}`}</p>
        <h1>{NOMS[id]}</h1>
      </Couverture>
      {!chapitreOuvert(id) ? <Verrou m={m} quoi={p ? 'Cette leçon' : 'Ce chapitre'} /> : <>
        <div className="s-onglets" data-second={onglet === 'exos' || undefined}>
          <button aria-pressed={onglet === 'plan'} onClick={() => setOnglet('plan')}>Cours</button>
          <button aria-pressed={onglet === 'exos'} onClick={() => setOnglet('exos')}>Exercices</button>
        </div>
        <Suspense fallback={<p>Chargement…</p>}>{onglet === 'plan'
          ? <Cours key={id} id={id} matiere={m.id} continuer={() => { setOnglet('exos'); scrollTo(0, 0); }} />
          : <div className="s-monte"><Exercice key={id} id={id} noter={(reussi, aides, graine) => ajouter([{ chapitre: id, reussi, aides, graine }])} />{!SANS_QUESTION.has(id) && <p className="s-suivante"><Link to={`/entrainement/${id}`}>Comme au BEPC : 3 questions d'examen</Link></p>}</div>}</Suspense>
        {suivante && <p className="s-suivante"><Link to={`/chapitre/${suivante.id}`}>Leçon suivante : {suivante.t}</Link></p>}
      </>}
    </>
  );
}

// Un exercice du chapitre, fait avec l'élève : il ouvre chaque étape quand il a compris la précédente.
function Ensemble({ ex, id }) {
  const [vues, setVues] = useState(1), fini = vues === ex.s.length;
  return (
    <section className="s-ensemble">
      <h2>On le fait ensemble</h2>
      <Html de="div" className="enonce" texte={ex.q} />
      {ex.qcm && <ul className="s-propositions">{ex.sel[0].map((c) => <Html de="li" key={c} texte={c} />)}</ul>}
      <AppelerProf id={id} ex={ex} lire>
      <Etapes etapes={ex.s.slice(0, vues)} complet={fini} />
      {fini ? <p className="message oui"><span>C'est fini. Tu as vu les {ex.s.length} étapes.</span></p>
        : <button onClick={() => setVues(vues + 1)}>J'ai compris, étape suivante ({vues} sur {ex.s.length})</button>}
      </AppelerProf>
    </section>
  );
}

// Deux façons d'apprendre : une histoire animée, ou le cours à lire. Le choix de l'élève est gardé.
function Cours(props) {
  const anime = !!ANIMES[props.id], [texte, setTexte] = useState(() => lire('kodaexam-facon', 'anime') === 'texte');
  const choisir = (x) => { ecrire('kodaexam-facon', x ? 'texte' : 'anime'); setTexte(x); };
  if (!anime) return <Plan {...props} />;
  return (
    <>
      <div className="a-mode" role="group" aria-label="Façon d'apprendre">
        <button type="button" aria-pressed={!texte} onClick={() => choisir(false)}><Icone nom="lecture" />Animé</button>
        <button type="button" aria-pressed={texte} onClick={() => choisir(true)}><Icone nom="cahier" />À lire</button>
      </div>
      {texte ? <Plan {...props} /> : <Anime id={props.id} continuer={props.continuer} lire={() => { choisir(true); scrollTo(0, 0); }} />}
    </>
  );
}

// Le cours en cartes, ou tout sur une page pour réviser. Le choix de l'élève est gardé.
function Plan({ matiere, ...props }) {
  useLot(matiere);
  const p = cours(props.id);
  const [page, setPage] = useState(() => lire('kodaexam-cours', 'cartes') === 'page');
  const choisir = (x) => { ecrire('kodaexam-cours', x ? 'page' : 'cartes'); setPage(x); scrollTo(0, 0); };
  // Toujours le même exemple pour un chapitre. Les chapitres sans étapes détaillées gardent leur exemple écrit.
  const guide = useMemo(() => { const x = creer(props.id, 1); return typeof x.s[0] === 'string' ? null : x; }, [props.id]);
  const exemple = guide ? <Ensemble ex={guide} id={props.id} /> : <section className="s-exemple"><h2>Un exemple</h2><div>{p.exemple.map((x, i) => <Html de="p" key={i} texte={x} />)}</div></section>;
  return page ? <Fiche {...props} p={p} exemple={exemple} cartes={() => choisir(false)} /> : <Lecon id={props.id} p={p} astuce={ASTUCES[props.id]} ensemble={exemple} continuer={props.continuer} toutVoir={() => choisir(true)} />;
}

function Fiche({ id, p, continuer, exemple, cartes }) {
  const racine = useApparitions();
  return (
    <div className="s-cours" ref={racine}>
      <button className="l-lien" onClick={cartes}>Voir le cours en cartes</button>
      <section className="l-carte s-monte" data-type="idee"><h2><Icone nom="idee" />L'idée</h2><Html de="p" texte={p.idee} /></section>
      <section className="l-carte" data-type="retenir" data-anime="monte"><h2><Icone nom="retenir" />À savoir par cœur</h2><Regles regles={p.regles} /></section>
      <section className="l-carte s-methode" data-type="methode" data-anime="monte"><h2><Icone nom="methode" />La méthode</h2><p>Fais toujours ces étapes, dans cet ordre.</p>{p.methodes.map((m) => <Fragment key={m.quand}><h3>{m.quand}</h3><ol>{m.etapes.map((x) => <Html de="li" key={x} texte={x} />)}</ol></Fragment>)}</section>
      {ASTUCES[id] && <section className="l-carte" data-type="astuce" data-anime="monte"><h2><Icone nom="astuce" />L'astuce</h2><Html de="p" texte={ASTUCES[id]} /></section>}
      {exemple}
      <section className="l-carte" data-type="piege" data-anime="monte"><h2><Icone nom="piege" />Les pièges</h2><ul className="l-pieges">{p.pieges.map((x, i) => <Html de="li" key={i} texte={x} />)}</ul></section>
      <button className="principal" onClick={continuer}>À toi : passer aux exercices</button>
    </div>
  );
}
