import { Fragment, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { composerExamen, composerSujetBepc, CONTENU, creer } from '../matieres/contenu.js';
import { BLANCS } from '../matieres/examens.js';
import { dureeBepc, matiere } from '../matieres/liste.js';
import { lieuExamen, origine } from '../matieres/lieux.js';
import { pointsDe } from '../matieres/points.js';
import { verifier } from '../maths/verifier.js';
import { Champs, Etapes, Html, Redaction } from '../composants/Maths.jsx';
import { AppelerProf } from '../composants/Prof.jsx';
import Dictee, { NoterDictee } from '../composants/Dictee.jsx';
import Corrige from '../composants/Corrige.jsx';
import Signaler from '../composants/Signaler.jsx';
import Grille from '../composants/Grille.jsx';
import Examens from './Examens.jsx';
import Verrou from '../composants/Verrou.jsx';
import { ecrire, lire } from '../lib/journal.js';
import { ecrireNote, lireNotes, noter } from '../lib/notes.js';
import { calme, useMontee } from '../lib/mouvement.js';
import { useDonnees } from '../lib/Donnees.jsx';
import { useLot } from '../lib/lot.js';

export default function Page() {
  const { id, sujet } = useParams(), m = matiere(id);
  const { eleve, etatMatiere } = useDonnees();
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  useLot(m.id);
  const cle = `kodaexam-examen-${eleve?.id ?? 'invite'}-${m.id}`, liste = m.bepc && !sujet, blanc = BLANCS[m.id]?.EXAMENS.find((x) => x.id === sujet && BLANCS[m.id].SUJETS[x.id]);
  if (sujet && !blanc && !(m.bepc && sujet === 'libre')) return <><h1>Ce sujet n'est pas encore prêt</h1><Link className="bouton" to={`/matiere/${m.id}/examen`}>Voir les examens</Link></>;
  return (
    <>
      <p className="retour">{sujet ? <Link to={`/matiere/${m.id}/examen`}>Examens blancs</Link> : <Link to={`/matiere/${m.id}`}>{m.nom}</Link>}</p>
      {etatMatiere(m.id) === 'ouverte'
        ? liste ? <Examens m={m} eleve={eleve} cle={cle} /> : <Examen key={`${m.id}-${eleve?.id}-${sujet}`} m={m} blanc={blanc} cle={blanc ? `${cle}-${blanc.id}` : cle} />
        : <><h1>Examen blanc</h1><Verrou m={m} quoi="L'examen blanc" /></>}
    </>
  );
}

// Un examen enregistré avant une mise à jour du contenu peut ne plus exister.
const relire = (cle) => {
  const x = lire(cle, null);
  try { return x?.sujets?.every((s) => CONTENU[s.id] && creer(s.id, s.graine).v) ? x : null; } catch { return null; }
};

// Les groupes du sujet type BEPC. L'« Exercice 2 » guidé n'existe plus que dans les examens commencés avant la situation d'intégration.
const GROUPES = [
  ['Questions courtes', 'Choisis la bonne réponse. 6 points.'], ['Questions courtes, suite', 'Calcule et écris le résultat. 6 points.'],
  ['Exercice 1', '4 points'], ['Exercice 2', '4 points'],
  ['Exercice 2 : situation d\'intégration', 'Aucune question ne te guide. 4 points.'],
];

function Examen({ m, cle, blanc }) {
  const { ajouter, eleve } = useDonnees(), { composerSujet, EXAMENS, SUJETS, POINTS_CHOISIS } = BLANCS[m.id] ?? {};
  const secondes = (examen) => (examen?.bepc ? blanc?.duree ?? m.bepc : m.duree) * 60;
  // Gardé sur le téléphone : fermer l'appli ne fait pas perdre l'examen, et le temps continue.
  const [x, setX] = useState(() => relire(cle));
  const [reste, setReste] = useState(() => (x && !x.fini ? Math.max(0, secondes(x) - Math.floor((Date.now() - x.debut) / 1000)) : 0));
  const DUREE = secondes(x), points = x?.bepc ? 1 : 2;
  const [avis, setAvis] = useState('');
  const maj = (n) => { ecrire(cle, n); setX(n); };
  const questions = useMemo(() => x?.sujets.map((s) => ({ ...s, ex: creer(s.id, s.graine) })) ?? [], [x?.debut]);
  // Une question à tracer se note soi-même, après la correction : x.traces garde les points que l'élève se donne.
  const maximum = (i) => questions[i].ex.points ?? points;
  // Une dictée ou une rédaction est réussie dès 70 % des points : personne n'a tout.
  const obtenus = (i) => (questions[i].ex.trace ? x.traces?.[i] ?? 0 : pointsDe(questions[i].ex, x.reponses[i], verifier, points)), juste = (i) => obtenus(i) >= maximum(i) * (questions[i].ex.sujets || questions[i].ex.dictee ? 0.7 : 1);

  function commencer(bepc) {
    const sujets = blanc ? composerSujet(blanc.id) : bepc ? composerSujetBepc(m) : composerExamen(m);
    setAvis(''); setReste(secondes({ bepc })); maj({ bepc, debut: Date.now(), sujets, reponses: sujets.map(() => []), fini: false }); scrollTo(0, 0);
  }
  function rendre() {
    if (x.fini) return;
    ajouter(questions.map((q, i) => ({ chapitre: q.id, type: 'examen', reussi: juste(i), graine: q.graine })).filter((_, i) => !questions[i].ex.trace));
    maj({ ...x, fini: true }); scrollTo(0, 0);
  }
  useEffect(() => {
    if (!x || x.fini) return undefined;
    const tic = () => { const r = DUREE - Math.floor((Date.now() - x.debut) / 1000); setReste(Math.max(0, r)); if (r <= 0) rendre(); };
    tic();
    const t = setInterval(tic, 1000);
    return () => clearInterval(t);
  });

  // En français, l'épreuve compte 60 ou 100 points, comme la vraie : la note est ramenée sur 20.
  const surCombien = blanc?.total ?? 20, brut = x?.fini ? questions.reduce((t, _, i) => t + obtenus(i), 0) : null;
  const note = brut === null || surCombien === 20 ? brut : Math.round(brut * 2000 / surCombien) / 100;
  useEffect(() => { if (blanc && note !== null) noter(eleve?.id, m.id, blanc.id, x.debut, note); }, [note, x?.debut]);

  if (!x && blanc) return (
    <div className="s-sujet">
      <h1>{blanc.t}</h1>
      <dl>
        <div><dt>Durée</dt><dd>{blanc.duree ? dureeBepc({ bepc: blanc.duree }) : `${dureeBepc(m)}, sans calculatrice`}</dd></div>
        {SUJETS[blanc.id].map((p) => <div key={p.titre}><dt>{p.titre}</dt><dd>{p.sous}</dd></div>)}
      </dl>
      <p>{blanc.type === 'melange' ? `Des questions de ${new Set(SUJETS[blanc.id].flatMap((p) => p.questions.map((q) => q.source.match(/\d{4}/)[0]))).size} années différentes, reprises ${EXAMENS.some((e) => e.vrai) ? 'des sujets du BEPC, avec les vrais nombres' : 'de nos sujets d\'après le BEPC'}. La correction te dit d'où vient chaque question.${blanc.avis ? ` ${blanc.avis}` : ''}` : blanc.type === 'kodaexam' ? `Un sujet créé par KodaExam, ${m.id === 'hg' ? 'sur le modèle du BEPC : cours, documents et situation' : m.id === 'francais' && blanc.duree === 90 ? 'au format du 2nd tour' : blanc.format ?? 'au format du BEPC 2026'}. Ses questions ne sont dans aucun autre examen.${blanc.avis ? ` ${blanc.avis}` : ''}` : blanc.vrai ? `Les mêmes questions, les mêmes nombres${POINTS_CHOISIS.includes(blanc.id) ? '' : ', les mêmes points'} et les mêmes réponses que le vrai sujet : tu peux vérifier avec ta feuille d'examen. Les phrases et les corrections sont écrites par KodaExam.${POINTS_CHOISIS.includes(blanc.id) ? ' Nous avons choisi les points de chaque question.' : ''}${blanc.avis ? ` ${blanc.avis}` : ''}` : <>{blanc.debut ?? (POINTS_CHOISIS.includes(blanc.id) ? 'Mêmes notions que le vrai sujet. Nous avons choisi les points de chaque question.' : 'Mêmes notions et mêmes points que le vrai sujet.')} {['francais', 'anglais'].includes(m.id) ? <>Les mots à transformer et les choix viennent du vrai sujet quand ils se comprennent sans son texte. Les textes d'étude{m.id === 'francais' && ', les dictées'} et les phrases sont de KodaExam. {blanc.avis}</> : 'Les énoncés et les nombres sont de KodaExam.'}</>}</p>
      {m.id === 'anglais' ? <p>Prends une feuille et un stylo. Réponds ici aux questions de langue. Écris le writing et les réponses en phrases complètes sur ta feuille, puis note-toi avec la grille.</p> : m.id === 'francais' ? <p>Prends des feuilles et un stylo. Réponds ici aux questions de langue. {blanc.dictee && 'Pour la dictée, mets le son : la voix du téléphone te la lit. '}Écris la rédaction ou l'avis sur ta feuille, puis note-toi avec la grille.</p> : <p>Prends une feuille, une règle{m.id === 'maths' ? ', un compas' : ''} et un stylo. {m.id === 'hg' ? 'Rédige d\'abord ta réponse sur la feuille, puis complète les phrases ici. La correction te donne un modèle de réponse.' : 'Les figures se font sur ta feuille : à la fin, tu les compares avec la correction et tu te donnes tes points.'}</p>}
      <p>Le temps continue même si tu fermes l'appli.</p>
      <button className="principal" onClick={() => commencer(true)}>Commencer</button>
      {blanc.corrige && <Corrige texte={blanc.corrige} />}
      <Essais essais={lireNotes(eleve?.id, m.id)[blanc.id]} />
    </div>
  );
  if (!x) return (
    <div className="s-sujet">
      <h1>Examen blanc</h1>
      <dl>
        <div><dt>Matière</dt><dd>{m.nom}</dd></div>
        {m.auHasard ? <>
          <div><dt>Sujet BEPC</dt><dd>{dureeBepc(m)}. 12 points de questions courtes, un exercice de 4 points, puis une situation d'intégration de 4 points, comme aux sujets de 2026.</dd></div>
          <div><dt>Examen rapide</dt><dd>{m.duree} minutes. 10 questions de 2 points.</dd></div>
        </> : <>
          <div><dt>Durée</dt><dd>{m.duree} minutes</dd></div>
          <div><dt>Questions</dt><dd>10, sur tous les chapitres</dd></div>
          <div><dt>Barème</dt><dd>2 points par question</dd></div>
        </>}
      </dl>
      <p>Prends une feuille et un stylo. {m.consigne} Il n'y a pas d'aide pendant l'examen : la correction expliquée arrive à la fin.</p>
      {m.auHasard && <p>Rédige sur ta feuille comme le jour du BEPC. KodaExam note tes résultats, pas ta rédaction : compare-la avec la correction.</p>}
      <p>Le temps continue même si tu fermes l'appli.</p>
      {m.auHasard
        ? <><button className="principal" onClick={() => commencer(true)}>Commencer le sujet de {dureeBepc(m)}</button><button onClick={() => commencer(false)}>Faire l'examen rapide</button></>
        : <button className="principal" onClick={() => commencer(false)}>Commencer</button>}
    </div>
  );
  // Une grille ou un compte de fautes : la note n'est gardée que quand tout est rempli.
  const seNoter = (i, grille, p) => { const { [i]: _, ...traces } = x.traces ?? {}; maj({ ...x, grilles: { ...x.grilles, [i]: grille }, traces: p === undefined ? traces : { ...traces, [i]: p } }); };
  const justes = x.fini ? questions.map((_, i) => juste(i)) : [];
  const notes = x.fini ? questions.map((_, i) => obtenus(i)) : [], total = note ?? 0, attente = (i) => questions[i].ex.trace && x.traces?.[i] === undefined;
  const groupes = blanc ? SUJETS[blanc.id].map((p) => [p.titre, p.sous]) : GROUPES, reste20 = x.fini ? questions.reduce((t, _, i) => t + (attente(i) ? maximum(i) : 0), 0) : 0;
  const pleines = questions.map((q, i) => q.ex.v.every((_, k) => String(x.reponses[i][k] ?? '').trim()));
  const vides = pleines.filter((p) => !p).length;
  const revoir = x.fini ? [...new Set(questions.filter((_, i) => !justes[i] && !attente(i)).map((q) => q.id))].map((id) => m.chapitres.find((c) => c.id === id)).filter(Boolean) : [];
  const aller = (i) => { const el = document.getElementById(`q${i + 1}`); el.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth' }); el.focus({ preventScroll: true }); };
  return (
    <div className={`s-examen ${x.bepc ? 's-bepc' : ''}`}>
      <h1>{x.fini ? 'Correction' : blanc ? blanc.t : x.bepc ? 'Sujet type BEPC' : 'Examen blanc'}</h1>
      {x.fini && <Resultat refaire={blanc ? 'Refaire ce sujet' : undefined} note={total} manque={reste20} detail={surCombien !== 20 && `${ecrireNote(brut)} points sur ${surCombien}`} quoi={['francais', 'anglais'].includes(m.id) ? 'relis ta feuille avec la correction' : 'compare tes figures avec la correction'} commencer={() => { if (m.bepc) { maj(null); scrollTo(0, 0); } else commencer(false); }} revoir={revoir} />}
      {x.fini && blanc?.corrige && <Corrige texte={blanc.corrige} />}
      <div className={`s-suivi ${!x.fini && reste < 300 ? 's-presse' : ''}`}>
        {!x.fini && <>
          <p role="timer"><span>Temps restant</span> <strong>{Math.floor(reste / 60)} min {String(reste % 60).padStart(2, '0')} s</strong></p>
          <i className="s-temps"><b style={{ scale: `${reste / DUREE} 1` }} /></i>
        </>}
        <div className="s-numeros">{questions.map((_, i) => {
          const trace = questions[i].ex.trace, etat = x.fini ? (attente(i) ? 'attente' : justes[i] ? 'oui' : 'non') : pleines[i] && !trace ? 'plein' : '';
          return <button key={i} className={etat} style={{ '--i': i }} onClick={() => aller(i)} aria-label={`Question ${i + 1}${{ oui: ', juste', non: ', fausse', plein: ', répondue', attente: ', à noter toi-même' }[etat] ?? (trace ? ', sur ta feuille' : '')}`}>{i + 1}</button>;
        })}</div>
      </div>
      {questions.map((q, i) => (
        <Fragment key={`${x.debut}-${i}`}>
        {x.bepc && q.groupe !== questions[i - 1]?.groupe && <div className="s-partie">
          <h2>{groupes[q.groupe][0]}</h2><p>{groupes[q.groupe][1]}</p>
          {q.ex.contexte && (questions.slice(0, i).some((y) => y.ex.contexte === q.ex.contexte)
            ? <details><summary>Relire le texte</summary><Html de="div" className="enonce" texte={q.ex.contexte} /></details>
            : <Html de="div" className="enonce" texte={q.ex.contexte} />)}
        </div>}
        <section className="feuille" id={`q${i + 1}`} tabIndex="-1">
          {x.bepc ? <h3>Question {i + 1}{blanc && <small className="s-points">{pointsEcrits(maximum(i))}{q.ex.place && `, vrai sujet : ${q.ex.place}`}</small>}</h3> : <h2>Question {i + 1}</h2>}
          <Html de="div" className="enonce" texte={q.ex.question ?? q.ex.q} />
          {q.ex.dictee && !x.fini && <Dictee morceaux={q.ex.dictee} />}
          {q.ex.trace ? !x.fini && <p className="s-papier">À faire sur ta feuille.</p> : <Champs ex={q.ex} valeurs={x.reponses[i]} bloque={x.fini} changer={(v) => { setAvis(''); maj({ ...x, reponses: x.reponses.map((r, k) => (k === i ? v : r)) }); }} />}
          {x.fini && <>{!q.ex.trace && <p className={`message ${justes[i] ? 'oui' : 'non'}`}><span>{justes[i] ? `Juste, ${pointsEcrits(notes[i])}` : !notes[i] ? 'Faux, 0 point' : q.ex.redaction && !q.ex.bareme ? `${notes[i]} points sur ${q.ex.points}. Ton calcul est juste, mais pas ta conclusion.` : `${pointsEcrits(notes[i])} sur ${ecrireNote(maximum(i))}. Une partie est juste.`}</span></p>}<AppelerProf id={q.id} ex={q.ex} /><Etapes etapes={q.ex.s} complet /><Redaction ex={q.ex} />{q.ex.source && <p className="s-source">Source : <Link to={`/matiere/${m.id}/examen/${q.ex.source}`}>{EXAMENS.find((e) => e.id === q.ex.source).t}</Link></p>}{q.ex.sujets ? <Grille ex={q.ex} etat={x.grilles?.[i]} choisir={(g, p) => seNoter(i, g, p)} /> : q.ex.dictee ? <NoterDictee fautes={x.grilles?.[i]} donnee={x.traces?.[i]} choisir={(g, p) => seNoter(i, g, p)} /> : q.ex.trace && <SeNoter max={maximum(i)} choisi={x.traces?.[i]} choisir={(p) => maj({ ...x, traces: { ...x.traces, [i]: p } })} />}<Signaler {...(blanc ? { lieu: lieuExamen(m.id, blanc.id) } : origine(q.id, q.graine))} titre={`Question ${i + 1}`} enonce={q.ex.question ?? q.ex.q} /></>}
        </section>
        </Fragment>
      ))}
      {!x.fini && <>
        <button className="principal" onClick={() => (vides && !avis ? setAvis(`${vides} question${vides > 1 ? 's' : ''} sans réponse complète. Appuie encore pour rendre quand même.`) : rendre())}>Rendre ma copie</button>
        <p className="message non" role="status">{avis && <span>{avis}</span>}</p>
      </>}
    </div>
  );
}

const pointsEcrits = (p) => `${ecrireNote(p)} point${p > 1 ? 's' : ''}`;

// L'élève compare sa figure avec la correction et se donne ses points.
function SeNoter({ max, choisi, choisir }) {
  const moitie = Math.floor(max * 2) / 4; // au quart de point, comme sur une copie
  return (
    <fieldset className="s-senoter">
      <legend>Compare avec ta feuille. Combien de points te donnes-tu ?</legend>
      <div className="rang">{[[max, 'Tout est juste'], ...(moitie && moitie < max ? [[moitie, 'En partie']] : []), [0, 'Pas réussi']].map(([p, t]) => <button type="button" key={p} aria-pressed={choisi === p} onClick={() => choisir(p)}>{t} : {ecrireNote(p)}</button>)}</div>
    </fieldset>
  );
}

const Essais = ({ essais }) => essais?.length > 0 && (
  <div className="s-essais"><h2>Tes notes</h2><ol>{essais.map((e) => <li key={e.debut}>{new Date(e.debut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })} : <b>{ecrireNote(e.note)} / 20</b></li>)}</ol></div>
);

// La note, entourée au stylo rouge comme sur une vraie copie.
function Resultat({ note, detail, quoi, manque, commencer, revoir, refaire = 'Refaire un examen' }) {
  const n = useMontee(note);
  return (
    <div className="s-resultat">
      <p className="s-note">
        <span className="cache">{ecrireNote(note)} sur 20</span>
        <span aria-hidden="true">{n === note ? ecrireNote(note) : Math.round(n)}<small> / 20</small></span>
        <svg viewBox="0 0 260 150" aria-hidden="true"><path pathLength="1" d="M188 14C120-4 22 20 12 76c-9 50 74 66 138 60 62-6 104-36 96-74C238 24 160 8 92 18" /></svg>
      </p>
      <div>
        <p className="s-mot">{note >= 16 ? 'Très bon travail.' : note >= 10 ? 'Tu as la moyenne.' : 'Reprends les chapitres ci-dessous, puis refais un examen.'}</p>
        {detail && <p>{detail}.</p>}
        {manque > 0 && <p>Il reste {pointsEcrits(manque)} à noter toi-même : {quoi}.</p>}
        {revoir.length > 0 && <><h2>À revoir</h2><div className="rang">{revoir.map((c) => <Link className="bouton" key={c.id} to={`/chapitre/${c.id}`}>{c.t}</Link>)}</div></>}
        <div className="rang"><button className="principal" onClick={commencer}>{refaire}</button></div>
      </div>
    </div>
  );
}
