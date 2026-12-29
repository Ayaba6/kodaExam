import { useState } from 'react';
import { Link } from 'react-router-dom';
import { matiere, matiereDe, MATIERES, NOMS } from '../matieres/liste.js';
import { lire } from '../lib/journal.js';
import { usePlan } from '../lib/monPlan.js';
import { DERNIERE_LIGNE, enHeure, enSemaines, HEURES, horaire, REGLAGES, SEMAINE, TEMPS } from '../lib/plan.js';
import { cleJour, joursAvant } from '../lib/revision.js';
import Jour from '../composants/Jour.jsx';

const s = (n) => (n > 1 ? 's' : '');
const NOM_JOUR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const enDate = (jour) => new Date(`${jour}T12:00`);
const ecrit = (jour, options = { day: 'numeric', month: 'long' }) => enDate(jour).toLocaleDateString('fr-FR', options);
const pluriel = (n, mot) => `${n} ${mot}${s(n)}`;

// L'élève donne la date du BEPC, l'appli lui propose quoi faire chaque jour.
export default function Programme() {
  const { reglages, plan, regler } = usePlan(), [change, setChange] = useState(false);
  const n = joursAvant(reglages?.date), pret = plan && n >= 0;
  const garder = (r) => { regler(r); setChange(false); scrollTo(0, 0); };
  return (
    <div className="r-page">
      <p className="retour"><Link to="/matieres">Matières</Link></p>
      {!pret || change ? <Reglages depart={reglages} garder={garder} annuler={pret ? () => setChange(false) : undefined} />
        : <Calendrier plan={plan} reglages={reglages} modifier={() => { setChange(true); scrollTo(0, 0); }} />}
    </div>
  );
}

function Reglages({ depart, garder, annuler }) {
  const [r, setR] = useState(() => ({ ...REGLAGES, ...depart, date: depart?.date ?? lire('kodaexam-bepc', '') })), [avis, setAvis] = useState('');
  const maj = (x) => { setAvis(''); setR({ ...r, ...x }); }, basculer = (l, x) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);
  // On part de ce qui est déjà choisi, l'élève change seulement les jours différents.
  const parJour = () => r.semaine || maj({ semaine: Object.fromEntries(SEMAINE.map((j) => { const h = horaire(r, j); return [j, { temps: h.temps, heure: h.heure }]; })) });
  function valider(e) {
    e.preventDefault();
    const n = joursAvant(r.date);
    if (n === null || n < 0 || n > 400) return setAvis('Donne la date de ton prochain BEPC.');
    const jours = SEMAINE.filter((j) => horaire(r, j).temps);
    if (!jours.length) return setAvis('Choisis au moins un jour de travail.');
    if (!r.matieres.length) return setAvis('Choisis au moins une matière.');
    garder({ date: r.date, heure: r.heure, temps: r.temps, jours, semaine: r.semaine ?? null, matieres: MATIERES.map((m) => m.id).filter((id) => r.matieres.includes(id)) });
  }
  return (
    <form className="r-reglages" onSubmit={valider}>
      <h1>Ton programme jusqu'au BEPC</h1>
      <p className="intro">Donne la date de l'examen. L'appli te dit quoi réviser chaque jour.</p>
      <label className="r-date">Quand commence ton BEPC{'\u00a0'}?<input type="date" required value={r.date} min={cleJour(Date.now())} onChange={(e) => maj({ date: e.target.value })} /></label>
      <fieldset><legend>Quand peux-tu réviser{'\u00a0'}?</legend>
        <div className="r-choix"><button type="button" aria-pressed={!r.semaine} onClick={() => maj({ semaine: null })}>Pareil chaque jour</button><button type="button" aria-pressed={!!r.semaine} onClick={parJour}>Chaque jour différent</button></div></fieldset>
      {r.semaine ? <ul className="r-horaires">{SEMAINE.map((j) => {
        const { temps, heure } = r.semaine[j], change = (x) => maj({ semaine: { ...r.semaine, [j]: { temps, heure, ...x } } });
        return <li key={j} className={temps ? '' : 'repos'}><strong>{NOM_JOUR[j]}</strong><Temps repos nom={`Temps le ${NOM_JOUR[j].toLowerCase()}`} valeur={temps} choisir={(v) => change({ temps: v })} />{temps > 0 && <Heure nom={`Heure le ${NOM_JOUR[j].toLowerCase()}`} valeur={heure} choisir={(v) => change({ heure: v })} />}</li>;
      })}</ul> : <>
        <div className="r-listes">
          <label className="r-date">À quelle heure ?<Heure valeur={r.heure} choisir={(heure) => maj({ heure })} /></label>
          <label className="r-date">Combien de temps ?<Temps valeur={r.temps} choisir={(temps) => maj({ temps })} /></label>
        </div>
        <fieldset><legend>Quels jours travailles-tu ?</legend>
          <div className="r-choix r-jours">{SEMAINE.map((j) => <button type="button" key={j} aria-label={NOM_JOUR[j]} aria-pressed={r.jours.includes(j)} onClick={() => maj({ jours: basculer(r.jours, j) })}>{NOM_JOUR[j].slice(0, 3)}</button>)}</div></fieldset>
      </>}
      <fieldset><legend>Quelles matières ?</legend>
        <div className="r-choix r-matieres">{MATIERES.map((m) => <button type="button" key={m.id} style={{ '--c': m.couleur }} aria-pressed={r.matieres.includes(m.id)} onClick={() => maj({ matieres: basculer(r.matieres, m.id) })}>{m.nom}</button>)}</div></fieldset>
      <p className="message non" role="status">{avis && <span>{avis}</span>}</p>
      <div className="rang"><button className="principal">{depart ? 'Refaire mon programme' : 'Faire mon programme'}</button>{annuler && <button type="button" onClick={annuler}>Annuler</button>}</div>
    </form>
  );
}

const Heure = ({ nom, valeur, choisir }) => <select aria-label={nom} value={valeur} onChange={(e) => choisir(+e.target.value)}>{HEURES.map((h) => <option key={h} value={h}>{enHeure(h)}</option>)}</select>;
const Temps = ({ nom, valeur, choisir, repos }) => <select aria-label={nom} value={valeur} onChange={(e) => choisir(+e.target.value)}>{repos && <option value={0}>Repos</option>}{TEMPS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>;

function Calendrier({ plan, reglages, modifier }) {
  const { total, jours, chapitres, finis, laisses, examens } = plan, prevus = chapitres - finis - laisses;
  const debutFin = jours.find((j) => j.reste <= DERNIERE_LIGNE), veille = jours.at(-1);
  return (
    <>
      <div className="r-tete">
        <p className="s-jours"><strong>{total}</strong><span>{total ? `jour${s(total)} avant le BEPC` : 'C\'est aujourd\'hui. Courage !'}<small>{ecrit(reglages.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</small></span></p>
        <button onClick={modifier}>Modifier</button>
      </div>
      {total > 0 && <>
        <p className="r-compte"><span>{finis} chapitre{s(finis)} fini{s(finis)} sur {chapitres}</span><i><b style={{ width: `${(100 * finis) / chapitres}%` }} /></i></p>
        <Jour plan={plan} />
        <h2>Les étapes</h2>
        <ol className="r-etapes">
          {total > DERNIERE_LIGNE && <li><strong>Apprendre</strong><small>Jusqu'au {ecrit(debutFin.jour)}</small><p>Chaque chapitre : le cours, 3 exercices, puis 3 questions d'examen. Un examen blanc par semaine quand tu en sais assez.</p></li>}
          {total > 2 && <li><strong>S'entraîner comme au BEPC</strong><small>{total > DERNIERE_LIGNE ? 'Les 3 dernières semaines' : 'Dès maintenant'}</small><p>Surtout des examens blancs complets, et les chapitres à renforcer.</p></li>}
          <li><strong>La veille</strong><small>{ecrit(veille.jour)}</small><p>Une petite révision, puis du repos.</p></li>
        </ol>
        {laisses > 0 && <p className="r-note">Tout ne tient pas en {total} jour{s(total)}. Le programme garde {prevus > 0 ? `les ${pluriel(prevus, 'chapitre')} qui rapportent` : 'ce qui rapporte'} le plus de points dans les années passées. {SEMAINE.some((j) => horaire(reglages, j).temps < TEMPS.length) ? 'Pour en voir plus, ajoute du temps ou des jours.' : ''}</p>}
        <h2>Jour par jour</h2>
        <p>{pluriel(prevus, 'chapitre')} et {pluriel(examens, 'examen')} blanc{s(examens)}. Si tu manques un jour, le programme se refait tout seul.</p>
        {enSemaines(jours).map((l, i) => <Semaine key={l[0].jour} l={l} ouverte={!i} />)}
      </>}
    </>
  );
}

function Semaine({ l, ouverte }) {
  const nouveaux = l.flatMap((j) => j.seances).filter((x) => !x.revoir).length, blancs = l.filter((j) => j.examen).length;
  const resume = [nouveaux && pluriel(nouveaux, 'chapitre'), blancs && `${pluriel(blancs, 'examen')} blanc${s(blancs)}`].filter(Boolean).join(', ') || 'Révision';
  return (
    <details className="r-semaine" open={ouverte}>
      <summary><strong>{ouverte ? 'Cette semaine' : `Semaine du ${ecrit(l[0].jour)}`}</strong><small>{resume}</small></summary>
      <ol>{l.map((j) => (
        <li key={j.jour} className={j.type}>
          <span className="r-quand">{ecrit(j.jour, { weekday: 'short' })}<b>{enDate(j.jour).getDate()}</b></span>
          <div>
            {j.examen && <Ligne m={matiere(j.examen.matiere)} vers={`/matiere/${j.examen.matiere}/examen/${j.examen.sujet}`} t={`Examen blanc : ${j.examen.t}`} heure={j.temps > 0 && j.heure} />}
            {j.seances.map((x, i) => <Ligne key={x.chapitre} m={matiereDe(x.chapitre)} vers={x.revoir ? `/entrainement/${x.chapitre}` : `/chapitre/${x.chapitre}`} t={`${x.revoir ? 'Revoir : ' : ''}${NOMS[x.chapitre]}`} heure={j.temps > 0 && j.heure && j.heure + 30 * i} />)}
            {j.type === 'repos' && <p>Repos</p>}
          </div>
        </li>
      ))}</ol>
    </details>
  );
}
const Ligne = ({ m, vers, t, heure }) => <Link className="r-ligne" style={{ '--c': m.couleur }} to={vers}><strong>{t}</strong><small>{heure ? `${enHeure(heure)}, ` : ''}{m.nom}</small></Link>;
