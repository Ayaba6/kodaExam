import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { matiere, matiereDe, MATIERES, NOMS } from '../matieres/liste.js';
import { lire } from '../lib/journal.js';
import { usePlan } from '../lib/monPlan.js';
import { DERNIERE_LIGNE, enHeure, enSemaines, HEURES, horaire, REGLAGES, SEMAINE, TEMPS } from '../lib/plan.js';
import { cleJour, joursAvant } from '../lib/revision.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Chemin, { Fiche, rendreLaMain, useAmener } from '../composants/Chemin.jsx';
import Icone from '../composants/Icone.jsx';
import { useJour } from '../composants/Jour.jsx';
import Tissage, { Couverture } from '../composants/Tissage.jsx';

const NOM = 'Ma route vers la réussite', PAGNE = { id: 'kodaexam', couleur: '#2a1a66' };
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
    <div className={!pret || change ? 'r-page' : ''}>
      <p className="retour"><Link to="/matieres">Accueil</Link></p>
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
      <h1>{NOM}</h1>
      <p className="intro">Donne la date de l'examen. L'appli trace ton chemin, jour par jour, jusqu'au BEPC.</p>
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
      <div className="rang"><button className="principal">{depart ? 'Refaire ma route' : 'Tracer ma route'}</button>{annuler && <button type="button" onClick={annuler}>Annuler</button>}</div>
    </form>
  );
}

const Heure = ({ nom, valeur, choisir }) => <select aria-label={nom} value={valeur} onChange={(e) => choisir(+e.target.value)}>{HEURES.map((h) => <option key={h} value={h}>{enHeure(h)}</option>)}</select>;
const Temps = ({ nom, valeur, choisir, repos }) => <select aria-label={nom} value={valeur} onChange={(e) => choisir(+e.target.value)}>{repos && <option value={0}>Repos</option>}{TEMPS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>;

// Les trois temps du parcours, avec leur couleur.
const TEMPS_FORTS = { apprendre: ['Apprendre', '#4a2be0'], entrainer: ['S\'entraîner comme au BEPC', '#b8330c'] };
const tempsFort = (l) => TEMPS_FORTS[l[0].reste > DERNIERE_LIGNE ? 'apprendre' : 'entrainer'];
const ICONES = { erreurs: 'revoir', revoir: 'revoir', commencer: 'lecture', entretenir: 'revoir', epreuve: 'ensemble', blanc: 'copie', examen: 'copie' };

// Le chemin jusqu'au BEPC : les jours passés de la semaine, ce qu'il y a à faire aujourd'hui, puis chaque jour à venir.
function Calendrier({ plan, reglages, modifier }) {
  const { total, jours, chapitres, finis, laisses, examens } = plan, prevus = chapitres - finis - laisses;
  const { journal } = useDonnees(), { taches, finies, prochaine, heure } = useJour(plan);
  const [choisi, setChoisi] = useState(null), ici = useRef(null);
  useAmener(ici, reglages);
  const passes = joursPasses(journal), demain = jours.slice(1).find((j) => j.type !== 'repos'), n = finies + passes.length;
  const pasDuJour = taches.map((t) => {
    const f = Math.min(1, t.fait / t.but);
    return { id: t.id, tache: t, couleur: t.m?.couleur ?? '#c3272b', etat: t.fini ? 'fini' : t === prochaine ? 'ici' : 'ouvert', icone: t.fini ? 'coche' : ICONES[t.type], grand: t.type === 'blanc' || t.type === 'examen', nom: t.titre,
      tour: [Math.min(1, 2 * f), Math.max(0, 2 * f - 1)], dessous: t === prochaine ? <small>{heure ? `Aujourd'hui, à ${heure}` : 'Aujourd\'hui'}</small> : <Sujets l={[t.m?.nom ?? 'Tes erreurs']} /> };
  });
  if (!taches.length) pasDuJour.push({ id: 'repos', repos: true, etat: 'ici', icone: 'lune', nom: 'Aujourd\'hui, repos', dessous: <small>Profite bien</small> });
  const semaines = enSemaines(jours).map((l, i) => {
    const avenir = l.filter((j) => j !== jours[0]);
    return { l, pas: [...(i ? [] : [...passes, ...pasDuJour]), ...avenir.map((j) => pasDe(j))] };
  }), tous = semaines.flatMap((x) => x.pas), courant = prochaine?.id ?? (taches.length ? null : 'repos'), montre = tous.find((x) => x.id === choisi) ?? tous.find((x) => x.id === courant);
  const fermer = () => { setChoisi(null); rendreLaMain(montre?.id); };
  return (
    <>
      <Couverture m={PAGNE}>
        <h1>{NOM}</h1>
        <p>{total ? <><b className="r-reste">{total}</b> jour{s(total)} avant le BEPC, le {ecrit(reglages.date, { weekday: 'long', day: 'numeric', month: 'long' })}</> : 'C\'est aujourd\'hui. Courage !'}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * finis) / chapitres}%` }} /></i>
        <p>{finis} chapitre{s(finis)} fini{s(finis)} sur {chapitres}</p>
        {total > 0 && !prochaine && taches.length > 0 && <p><b>C'est fini pour aujourd'hui. Bravo !</b></p>}
        {prochaine && <Link className="bouton s-jaune" to={prochaine.lien} state={prochaine.etat}>{prochaine.fait || finies ? 'Continuer' : 'Commencer'} : {prochaine.titre}</Link>}
      </Couverture>
      {total > 0 && <div className="c-page">
        <div className="c-cote">
          {montre ? <Fiche key={montre.id} choisie={!!choisi} fermer={fermer}><Contenu x={montre} demain={demain} /></Fiche>
            : <Fiche><h2>C'est fini pour aujourd'hui</h2><p>{demain?.type === 'veille' ? 'Demain, repos et petite révision.' : 'Bravo. Repose-toi, la suite t\'attend.'}</p></Fiche>}
          <button type="button" className="c-examens" onClick={modifier}><Icone nom="calendrier" /><span><strong>Changer mes horaires</strong>Date, heure, jours, matières</span><Icone nom="avant" /></button>
        </div>
        <div className="c-chemin">
          {semaines.map(({ l, pas }, i) => pas.length > 0 && <Semaine key={l[0].jour} l={l} rang={i} faits={i ? 0 : n}><Chemin pas={pas} miroir={i % 2 === 1} choisi={montre?.id} choisir={setChoisi} ici={courant} refIci={ici} /></Semaine>)}
          <div className="c-bout"><Icone nom="coupe" /><span><strong>Le BEPC, {ecrit(reglages.date, { weekday: 'long', day: 'numeric', month: 'long' })}</strong>{prevus > 0 && `${pluriel(prevus, 'chapitre')} et ${pluriel(examens, 'examen')} blanc${s(examens)} t'y mènent. `}Si tu manques un jour, la route se refait toute seule.</span></div>
          {laisses > 0 && <p className="r-note">Tout ne tient pas en {total} jour{s(total)}. La route garde {prevus > 0 ? `les ${pluriel(prevus, 'chapitre')} qui rapportent` : 'ce qui rapporte'} le plus de points dans les années passées. {SEMAINE.some((j) => horaire(reglages, j).temps < TEMPS.length) ? 'Pour en voir plus, ajoute du temps ou des jours.' : ''}</p>}
        </div>
      </div>}
    </>
  );
}

// Les jours déjà travaillés cette semaine. Un jour manqué n'est pas montré : le programme l'a déjà réparti.
function joursPasses(journal) {
  const lundi = new Date(); lundi.setHours(0, 0, 0, 0); const matin = +lundi; lundi.setDate(lundi.getDate() - ((lundi.getDay() + 6) % 7));
  const l = new Map();
  for (const r of journal) { const d = new Date(r.fait_le); if (d >= lundi && +d < matin) { const j = cleJour(d), x = l.get(j) ?? { n: 0, bons: 0 }; x.n++; x.bons += r.reussi ? 1 : 0; l.set(j, x); } }
  return [...l].sort(([a], [b]) => (a < b ? -1 : 1)).map(([jour, x]) => ({ id: `passe-${jour}`, passe: x, jour, etat: 'fini', icone: 'coche', tour: [1, 1], nom: nomDuJour(jour), dessous: <Sujets l={[pluriel(x.n, 'question')]} /> }));
}
const nomDuJour = (jour) => NOM_JOUR[enDate(jour).getDay()];

// Un jour à venir : sa date dans le losange, ses matières à côté.
function pasDe(j) {
  const base = { id: j.jour, venir: j, etat: 'venir', nom: nomDuJour(j.jour), texte: String(enDate(j.jour).getDate()) };
  if (j.type === 'veille') return { ...base, grand: true, texte: null, icone: 'lune', nom: `${base.nom}, la veille`, dessous: <Sujets l={['Petite révision et repos']} /> };
  if (j.type === 'repos') return { ...base, dessous: <Sujets l={['Repos']} /> };
  if (j.examen) return { ...base, grand: true, texte: null, icone: 'copie', nom: 'Examen blanc', dessous: <Sujets l={[matiere(j.examen.matiere)]} avant={`${base.nom} ${base.texte}`} /> };
  return { ...base, dessous: <Sujets l={[...new Set(j.seances.map((x) => matiereDe(x.chapitre)))]} /> };
}
const Sujets = ({ l, avant }) => <span className="c-sujets">{avant && <span>{avant}</span>}{l.map((m) => (typeof m === 'string' ? <span key={m}>{m}</span> : <span key={m.id} style={{ '--c': m.couleur }}><i />{m.nom}</span>))}</span>;

// Une semaine du chemin. Les deux premières sont ouvertes, les autres se déplient.
function Semaine({ l, rang, faits, children }) {
  const nouveaux = l.flatMap((j) => j.seances).filter((x) => !x.revoir).length, blancs = l.filter((j) => j.examen).length, [temps, couleur] = tempsFort(l);
  const resume = [nouveaux && pluriel(nouveaux, 'chapitre'), blancs && `${pluriel(blancs, 'examen')} blanc${s(blancs)}`].filter(Boolean).join(', ') || 'Révision';
  return (
    <details className="r-semaine" open={rang < 2} style={{ '--c': couleur }}>
      <summary className="c-partie"><Tissage echelle={0.7} /><div><p>{temps}</p><h2>{rang ? `Semaine du ${ecrit(l[0].jour)}` : 'Cette semaine'}</h2><p>{resume}</p></div>{faits > 0 && <span>{faits} fait{s(faits)}</span>}<Icone nom="avant" /></summary>
      {children}
    </details>
  );
}

// Ce que montre la fiche : une tâche du jour, un jour passé, un jour à venir ou un repos.
function Contenu({ x, demain }) {
  if (x.tache) {
    const t = x.tache;
    return <><p>{[t.m?.nom, t.action].filter(Boolean).join(' · ')}</p><h2>{t.titre}</h2><p>{t.resume ?? t.detail}{t.duree ? ` Durée : ${t.duree}.` : t.fait ? ` ${t.fait} sur ${t.but}.` : ''}</p>{!(t.fini && t.type === 'erreurs') && <Link className="bouton s-jaune" to={t.lien} state={t.etat}>{t.fini ? 'Refaire' : t.fait ? 'Continuer' : 'Commencer'}</Link>}</>;
  }
  if (x.passe) return <><p>{ecrit(x.jour, { weekday: 'long', day: 'numeric', month: 'long' })}</p><h2>Jour travaillé</h2><p>{pluriel(x.passe.n, 'question')}, dont {pluriel(x.passe.bons, 'juste')}.</p></>;
  if (x.repos) return <><h2>Aujourd'hui, repos</h2><p>Ton cerveau range ce que tu as appris.</p>{demain && <><p className="r-avance">Envie de prendre de l'avance ?</p><Lignes j={demain} /></>}</>;
  const j = x.venir;
  return (
    <><p>{ecrit(j.jour, { weekday: 'long', day: 'numeric', month: 'long' })}{j.temps > 0 && j.heure && j.type !== 'veille' ? `, à ${enHeure(j.heure)}` : ''}</p>
      <h2>{j.type === 'veille' ? 'La veille du BEPC' : j.type === 'repos' ? 'Repos' : j.examen ? 'Examen blanc' : pluriel(j.seances.length, 'chapitre')}</h2>
      {j.type === 'veille' ? <p>Prépare tes affaires et couche-toi tôt.</p> : j.type === 'repos' && <p>Rien de prévu. Repose-toi bien.</p>}
      <Lignes j={j} /></>
  );
}
const Lignes = ({ j }) => (
  <ul className="r-lignes">
    {j.examen && <Ligne m={matiere(j.examen.matiere)} vers={`/matiere/${j.examen.matiere}/examen/${j.examen.sujet}`} t={j.examen.t} />}
    {j.seances.map((x) => <Ligne key={x.chapitre} m={matiereDe(x.chapitre)} vers={x.revoir ? `/entrainement/${x.chapitre}` : `/chapitre/${x.chapitre}`} t={`${x.revoir ? 'Revoir : ' : ''}${NOMS[x.chapitre]}`} />)}
  </ul>
);
const Ligne = ({ m, vers, t }) => <li><Link to={vers} style={{ '--c': m.couleur }}><strong>{t}</strong><small>{m.nom}</small><Icone nom="avant" /></Link></li>;
