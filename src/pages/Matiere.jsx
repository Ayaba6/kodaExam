import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { dureeBepc, gratuit, matiere, unite } from '../matieres/liste.js';
import { SANS_QUESTION } from '../matieres/bareme.js';
import { francs, PRIX } from '../lib/paiement.js';
import { charger } from '../matieres/lots.js';
import { useOuvrir } from '../lib/ouverture.js';
import { calme } from '../lib/mouvement.js';
import { DEFI, JUSTES, parcours, versPas } from '../lib/parcours.js';
import Etoiles, { etoiles } from '../composants/Etoiles.jsx';
import Icone from '../composants/Icone.jsx';
import Tissage, { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import './parcours.css';

const s = (n) => (n > 1 ? 's' : '');
const HAUT = 124, ZIGZAG = [22, 31, 36, 31]; // la hauteur d'un pas, et sa place en largeur (%)
const ETATS = { fini: 'fini', ici: 'à faire maintenant', ouvert: 'ouvert', ferme: 'fermé' };

// Une matière est un chemin : le cours, les exercices, et la leçon suivante s'ouvre. Un défi finit chaque partie.
export default function Matiere() {
  const m = matiere(useParams().id), { state } = useLocation();
  const { journal, memo, etatMatiere, chapitreOuvert } = useDonnees();
  const ouvrir = useOuvrir(), ici = useRef(null), [choisi, setChoisi] = useState(null);
  // On prépare le contenu pendant que l'élève choisit. Sans connexion, la page suivante réessaiera.
  useEffect(() => { if (m) charger(m.id).catch(() => {}); setChoisi(null); }, [m]);
  // On amène l'élève là où il en est, une fois la page posée.
  useEffect(() => {
    const t = setTimeout(() => { const el = ici.current; if (el && el.getBoundingClientRect().bottom > innerHeight - 90) el.scrollIntoView({ block: 'center', behavior: calme() ? 'auto' : 'smooth' }); }, state?.ouverture ? 650 : 60);
    return () => clearTimeout(t);
  }, [m]);
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const etat = etatMatiere(m.id), p = parcours(m, journal, memo);
  // Une matière pas encore payée : seule la leçon gratuite est ouverte.
  if (etat !== 'ouverte') for (const x of p.pas) x.etat = x.type === 'lecon' && gratuit(x.id) ? (x.fini ? 'fini' : 'ici') : 'ferme';
  const suivant = etat === 'ouverte' ? p.ici : p.pas.find((x) => x.etat === 'ici'), montre = p.pas.find((x) => x.id === choisi) ?? suivant;
  const score = (id) => etoiles(journal.filter((r) => r.chapitre === id).slice(0, 5).map((r) => r.reussi)), va = versPas(m, suivant);
  return (
    <div style={{ '--c': m.couleur }}>
      <p className="retour"><Link to="/matieres" onClick={ouvrir('/matieres', m.id)}>Accueil</Link></p>
      <Couverture m={m} data-cahier={m.id}>
        <h1>{m.nom}</h1>
        <p>{p.finis ? `${p.finis} étape${s(p.finis)} finie${s(p.finis)} sur ${p.pas.length}` : `${m.chapitres.length} ${unite(m)}s et ${p.parties.length} défis`}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * p.finis) / p.pas.length}%` }} /></i>
        {etat === 'ouverte' ? <Link className="bouton s-jaune" to={va.to} state={va.state}>{!suivant ? 'Passer aux examens' : `${p.finis ? 'Continuer' : 'Commencer'} : ${suivant.type === 'defi' ? `défi ${p.parties[suivant.partie].t}` : suivant.t}`}</Link>
          : <Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>{etat === 'attente' ? 'Suivre mon paiement' : `Tout débloquer pour ${francs(PRIX)}`}</Link>}
      </Couverture>
      <div className="c-page">
        <div className="c-cote">
          {montre && <Fiche key={montre.id} m={m} x={montre} p={p} etat={etat} payant={montre.type === 'lecon' ? !chapitreOuvert(montre.id) : etat !== 'ouverte'} choisie={!!choisi} score={score} fermer={() => { setChoisi(null); document.getElementById(`pas-${montre.id}`)?.focus({ preventScroll: true }); }} />}
          {m.bepc && <Link className="c-examens" to={`/matiere/${m.id}/examen`}><Icone nom="copie" /><span><strong>Examens blancs</strong>{m.sujets} sujets de {dureeBepc(m)}</span><Icone nom="avant" /></Link>}
        </div>
        <div className="c-chemin">
          {p.parties.map((x) => <Partie key={x.premiere} m={m} x={x} ici={ici} gagne={state?.gagne} suivant={suivant} choisi={montre?.id} choisir={setChoisi} score={score} saut={etat === 'ouverte' && !x.ouverte} />)}
          <Link className="c-bout" to={`/matiere/${m.id}/examen`}><Icone nom="coupe" /><span><strong>Au bout du chemin : le BEPC</strong>{p.finis === p.pas.length ? 'Tout est fini. Enchaîne les examens blancs.' : 'Quand tout est fini, enchaîne les examens blancs.'}</span></Link>
        </div>
      </div>
    </div>
  );
}

function Partie({ m, x, ici, gagne, suivant, choisi, choisir, score, saut }) {
  const pas = [...x.lecons, x.defi], place = (i) => (x.n % 2 ? 100 - ZIGZAG[i % 4] : ZIGZAG[i % 4]), faits = pas.filter((y) => y.fini).length;
  // Le fil passe d'un losange à l'autre ; il est en couleur jusqu'où l'élève est arrivé.
  const fil = (n) => pas.slice(0, n).map((_, i) => { const y = HAUT * (i + 0.5); return i ? `C${place(i - 1)} ${y - HAUT / 2} ${place(i)} ${y - HAUT / 2} ${place(i)} ${y}` : `M${place(0)} ${y}`; }).join('');
  const atteint = pas.findIndex((y) => y.etat === 'ferme');
  return (
    <section className={x.ouverte ? '' : 'c-loin'}>
      <div className="c-partie">
        <Tissage theme={m.id} echelle={0.7} />
        <div><p>{x.periode ? `${x.periode}, chapitre ${x.n + 1}` : `Partie ${x.n + 1}`}</p><h2>{x.t}</h2></div>
        {saut ? <Link to={`/saut/${m.id}/${x.n + 1}`}>J'en suis déjà là</Link> : <span>{x.finie ? <Icone nom="coche" /> : `${faits} sur ${pas.length}`}<span className="cache"> étapes finies</span></span>}
      </div>
      <div className="c-fil">
        <svg viewBox={`0 0 100 ${HAUT * pas.length}`} preserveAspectRatio="none" aria-hidden="true" style={{ height: HAUT * pas.length }}><path d={fil(pas.length)} /><path className="c-fait" d={fil(atteint < 0 ? pas.length : atteint)} /></svg>
        <ol>{pas.map((y, i) => (
          <li key={y.id} style={{ '--x': `${place(i)}%`, height: HAUT }} className={x.n % 2 ? 'c-droite' : ''}>
            <button type="button" id={`pas-${y.id}`} ref={y === suivant ? ici : undefined} className={`c-pas c-${y.etat} ${y.type === 'defi' ? 'c-defi' : ''} ${y === suivant && gagne ? 'c-neuf' : ''}`} aria-pressed={choisi === y.id} onClick={() => choisir(y.id)}>
              <Losange x={y} />
              <span className="c-nom"><strong>{y.type === 'defi' ? `Défi : ${x.t}` : y.t}</strong>
                {y.etat === 'ici' ? <small>{y.type === 'defi' ? 'C\'est le moment' : y.cours ? `Exercices, ${y.bons} sur ${JUSTES}` : 'Commence ici'}</small> : y.type === 'lecon' && y.touchee && <Etoiles n={score(y.id)} />}
                <span className="cache">{ETATS[y.etat]}</span></span>
            </button>
          </li>))}</ol>
      </div>
    </section>
  );
}

// Un losange du pagne. Son tour a deux moitiés : à gauche le cours, à droite les exercices.
const Losange = ({ x }) => (
  <svg className="c-losange" viewBox="0 0 100 100" aria-hidden="true">
    <path className={`c-tour ${x.fini || x.cours ? 'plein' : ''}`} d="M46 7L7 46Q3 50 7 54L46 93" /><path className={`c-tour ${x.fini ? 'plein' : ''}`} d="M54 7L93 46Q97 50 93 54L54 93" />
    {x.bons > 0 && !x.fini && <path className="c-tour plein" pathLength="3" strokeDasharray={`${x.bons} 3`} d="M54 93L93 54Q97 50 93 46L54 7" />}
    <rect className="c-dessous" x="24" y="27" width="52" height="52" rx="11" transform="rotate(45 50 53)" /><rect className="c-coeur" x="24" y="24" width="52" height="52" rx="11" transform="rotate(45 50 50)" />
    <svg x="34" y="34" width="32" height="32" viewBox="0 0 24 24"><Icone nom={x.type === 'defi' ? 'coupe' : x.etat === 'fini' ? 'coche' : x.etat === 'ferme' ? 'cadenas' : x.cours ? 'ensemble' : 'lecture'} /></svg>
  </svg>
);

// Le pas choisi : ce qu'il contient, et le bouton pour y aller. Sur ordinateur, elle est toujours là.
function Fiche({ m, x, p, etat, payant, choisie, score, fermer }) {
  const boite = useRef(null), partie = p.parties[x.partie], ferme = x.etat === 'ferme';
  useEffect(() => { if (choisie) boite.current?.focus({ preventScroll: true }); }, [choisie]);
  const exercices = { to: `/chapitre/${x.id}`, state: { exos: true } }, cours = { to: `/chapitre/${x.id}` }, va = versPas(m, x);
  return (
    <section className={`c-fiche ${choisie ? 'c-choisie' : ''}`} ref={boite} tabIndex={-1} aria-label="L'étape choisie" onKeyDown={(e) => e.key === 'Escape' && fermer()}>
      <button type="button" className="c-fermer" aria-label="Fermer" onClick={fermer}><Icone nom="fermer" /></button>
      <p>{partie.t}</p>
      <h2>{x.type === 'defi' ? 'Défi' : x.t}</h2>
      {payant ? <><p>{etat === 'attente' ? 'Ton paiement est en vérification.' : 'Cette étape fait partie de la matière complète.'}</p><Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>{etat === 'attente' ? 'Suivre mon paiement' : 'Débloquer la matière'}</Link></>
        : ferme ? <><p>Finis d'abord : <b>{p.ici.type === 'defi' ? `le défi ${p.parties[p.ici.partie].t}` : p.ici.t}</b>.</p><Link className="bouton s-jaune" {...versPas(m, p.ici)}>Y aller</Link>{!partie.ouverte && <Link className="c-lien" to={`/saut/${m.id}/${partie.n + 1}`}>J'en suis déjà là : passer le test</Link>}</>
          : x.type === 'defi' ? <><p>{DEFI.questions} questions sur toute la partie. {DEFI.justes} justes, et la suite s'ouvre.</p><Link className="bouton s-jaune" {...va}>{x.fini ? 'Refaire le défi' : 'Relever le défi'}</Link></>
            : <>
              <ol>
                <li className={x.cours || x.fini ? 'fait' : ''}><i aria-hidden="true">{x.cours || x.fini ? <Icone nom="coche" /> : 1}</i><span>Le cours</span>{(x.cours || x.fini) && <Link {...cours}>Revoir</Link>}</li>
                <li className={x.fini ? 'fait' : ''}><i aria-hidden="true">{x.fini ? <Icone nom="coche" /> : 2}</i><span>Les exercices</span>{x.fini ? <Etoiles n={score(x.id)} /> : <small>{x.bons} juste{s(x.bons)} sur {JUSTES}</small>}</li>
              </ol>
              <Link className="bouton s-jaune" {...(x.fini || x.cours ? exercices : cours)}>{x.fini ? 'Refaire des exercices' : x.cours ? 'Faire les exercices' : 'Commencer le cours'}</Link>
              {x.fini && !SANS_QUESTION.has(x.id) && <Link className="c-lien" to={`/entrainement/${x.id}`}>Comme au BEPC : 3 questions d'examen</Link>}
            </>}
    </section>
  );
}
