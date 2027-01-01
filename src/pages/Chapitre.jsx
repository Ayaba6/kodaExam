import { Fragment, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { cours, exemple as exempleDe } from '../matieres/contenu.js';
import { matiereDe, NOMS, unite } from '../matieres/liste.js';
import { Etapes, Html } from '../composants/Maths.jsx';
import Exercice from '../composants/Exercice.jsx';
import { AppelerProf } from '../composants/Prof.jsx';
import Icone from '../composants/Icone.jsx';
import Signaler from '../composants/Signaler.jsx';
import Lecon from '../composants/Lecon.jsx';
import Anime from '../composants/Anime.jsx';
import { ANIMES } from '../anime/index.js';
import Regles from '../composants/Regles.jsx';
import { SANS_QUESTION } from '../matieres/bareme.js';
import { ASTUCES, charger, retoucheDe } from '../matieres/lots.js';
import { useLot } from '../lib/lot.js';
import { ecrire, lire } from '../lib/journal.js';
import Verrou from '../composants/Verrou.jsx';
import { useApparitions } from '../lib/mouvement.js';
import { Couverture } from '../composants/Tissage.jsx';
import { JUSTES, parcours, versPas } from '../lib/parcours.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Chapitre() {
  const { id } = useParams();
  const m = matiereDe(id);
  const { eleve, ajouter, chapitreOuvert, journal, memo, marquer } = useDonnees();
  const direct = !!useLocation().state?.exos, [onglet, setOnglet] = useState(direct ? 'exos' : 'plan');
  // Le cours animé n'attend pas le reste : la matière se charge pendant qu'il joue.
  useEffect(() => { if (m) charger(m.id).catch(() => {}); }, [m]);
  if (!m?.chapitres.some((c) => c.id === id)) return <><h1>Chapitre introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const p = parcours(m, journal, memo), pas = p.pas.find((x) => x.id === id), partie = p.parties[pas.partie], exos = direct || pas.cours || onglet === 'exos';
  const finirCours = () => { if (!memo.cours.includes(id)) marquer((x) => ({ ...x, cours: [...new Set([...x.cours, id])] })); setOnglet('exos'); scrollTo(0, 0); };
  return (
    <>
      <p className="retour">{!eleve || eleve.role === 'eleve' ? <Link to={`/matiere/${m.id}`}>{m.nom}</Link> : <Link to={`/professeur/cours/${id}`}>Revenir à l'espace professeur</Link>}</p>
      <Couverture m={m} mince>
        <p>{partie.t}, {unite(m)} {pas.rang + 1} sur {partie.lecons.length}</p>
        <h1>{NOMS[id]}</h1>
      </Couverture>
      {!chapitreOuvert(id) ? <Verrou m={m} quoi={m.programme ? 'Cette leçon' : 'Ce chapitre'} /> : <>
        <div className="s-onglets" data-second={onglet === 'exos' || undefined}>
          <button aria-pressed={onglet === 'plan'} onClick={() => setOnglet('plan')}>Cours</button>
          <button aria-pressed={onglet === 'exos'} disabled={!exos} onClick={() => setOnglet('exos')}>{!exos && <Icone nom="cadenas" />}Exercices</button>
        </div>
        {!exos && <p className="c-aide">Finis le cours : les exercices s'ouvrent.</p>}
        <Suspense fallback={<p>Chargement…</p>}>{onglet === 'plan'
          ? <><Cours key={id} id={id} matiere={m.id} continuer={finirCours} /><Signaler key={`g${id}`} lieu={id} titre="Cours" /></>
          : <div className="s-monte">{!pas.fini && <Justes n={pas.bons} />}<Exercice key={id} id={id} noter={(reussi, aides, graine) => ajouter([{ chapitre: id, reussi, aides, graine }])} />{pas.fini && <Gagne m={m} p={p} pas={pas} />}{pas.fini && !SANS_QUESTION.has(id) && <p className="s-suivante"><Link to={`/entrainement/${id}`}>Comme au BEPC : 3 questions d'examen</Link></p>}</div>}</Suspense>
      </>}
    </>
  );
}

// Combien d'exercices justes il reste avant la leçon suivante.
const Justes = ({ n }) => <p className="c-justes"><i aria-hidden="true">{Array.from({ length: JUSTES }, (_, i) => <b key={i} className={i < n ? 'oui' : ''} />)}</i>{n ? `${n} juste${n > 1 ? 's' : ''} sur ${JUSTES}` : `Réussis ${JUSTES} exercices pour ouvrir la suite`}</p>;

// La leçon est finie : la suite est ouverte. L'élève peut aussi rester s'entraîner.
function Gagne({ m, p, pas }) {
  const x = p.ici, va = versPas(m, x);
  return (
    <div className="c-gagne" role="status">
      <Icone nom="coche" />
      <p><strong>{m.programme ? 'Leçon finie' : 'Chapitre fini'}</strong><span>{!x ? 'Tu as fini tout le parcours.' : x.type === 'defi' ? `Le défi est ouvert : ${p.parties[x.partie].t}` : `Ensuite : ${x.t}`}</span></p>
      <Link className="bouton s-jaune" to={x ? `/matiere/${m.id}` : va.to} state={{ gagne: pas.id }}>Continuer</Link>
    </div>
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
  const anime = !!ANIMES[props.id] && !retoucheDe(props.id)?.anime?.cache, [texte, setTexte] = useState(() => lire('kodaexam-facon', 'anime') === 'texte');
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
  const guide = useMemo(() => { const x = exempleDe(props.id); return typeof x.s[0] === 'string' ? null : x; }, [props.id]);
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
      {p.pieges.length > 0 && <section className="l-carte" data-type="piege" data-anime="monte"><h2><Icone nom="piege" />Les pièges</h2><ul className="l-pieges">{p.pieges.map((x, i) => <Html de="li" key={i} texte={x} />)}</ul></section>}
      <button className="principal" onClick={continuer}>À toi : passer aux exercices</button>
    </div>
  );
}
