import { Fragment, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { composerExamen, composerSujetBepc, CONTENU, creer } from '../matieres/contenu.js';
import { matiere } from '../matieres/liste.js';
import { verifier } from '../maths/verifier.js';
import { Champs, Etapes, Html } from '../composants/Maths.jsx';
import { AppelerProf } from '../composants/Prof.jsx';
import Verrou from '../composants/Verrou.jsx';
import { ecrire, lire } from '../lib/journal.js';
import { calme, useMontee } from '../lib/mouvement.js';
import { useDonnees } from '../lib/Donnees.jsx';

export default function Page() {
  const m = matiere(useParams().id);
  const { eleve, etatMatiere } = useDonnees();
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  return (
    <>
      <p className="retour"><Link to={`/matiere/${m.id}`}>{m.nom}</Link></p>
      {etatMatiere(m.id) === 'ouverte'
        ? <Examen key={`${m.id}-${eleve?.id}`} m={m} cle={`kodaexam-examen-${eleve?.id ?? 'invite'}-${m.id}`} />
        : <><h1>Examen blanc</h1><Verrou m={m} quoi="L'examen blanc" /></>}
    </>
  );
}

// Un examen enregistré avant une mise à jour du contenu peut ne plus exister.
const relire = (cle) => {
  const x = lire(cle, null);
  try { return x?.sujets?.every((s) => CONTENU[s.id] && creer(s.id, s.graine).v) ? x : null; } catch { return null; }
};

// Les quatre groupes du sujet type BEPC.
const GROUPES = [
  ['Questions courtes', 'Choisis la bonne réponse. 6 points.'], ['Questions courtes, suite', 'Calcule et écris le résultat. 6 points.'],
  ['Exercice 1', '4 points'], ['Exercice 2', '4 points'],
];

function Examen({ m, cle }) {
  const { ajouter } = useDonnees();
  const secondes = (examen) => (examen?.bepc ? m.bepc : m.duree) * 60;
  // Gardé sur le téléphone : fermer l'appli ne fait pas perdre l'examen, et le temps continue.
  const [x, setX] = useState(() => relire(cle));
  const [reste, setReste] = useState(() => (x && !x.fini ? Math.max(0, secondes(x) - Math.floor((Date.now() - x.debut) / 1000)) : 0));
  const DUREE = secondes(x), points = x?.bepc ? 1 : 2;
  const [avis, setAvis] = useState('');
  const maj = (n) => { ecrire(cle, n); setX(n); };
  const questions = useMemo(() => x?.sujets.map((s) => ({ ...s, ex: creer(s.id, s.graine) })) ?? [], [x?.debut]);
  const juste = (i) => verifier(questions[i].ex, x.reponses[i]).etat === 'juste';

  function commencer(bepc) {
    const sujets = bepc ? composerSujetBepc(m) : composerExamen(m);
    setAvis(''); setReste((bepc ? m.bepc : m.duree) * 60); maj({ bepc, debut: Date.now(), sujets, reponses: sujets.map(() => []), fini: false }); scrollTo(0, 0);
  }
  function rendre() {
    if (x.fini) return;
    ajouter(questions.map((q, i) => ({ chapitre: q.id, type: 'examen', reussi: juste(i), graine: q.graine })));
    maj({ ...x, fini: true }); scrollTo(0, 0);
  }
  useEffect(() => {
    if (!x || x.fini) return undefined;
    const tic = () => { const r = DUREE - Math.floor((Date.now() - x.debut) / 1000); setReste(Math.max(0, r)); if (r <= 0) rendre(); };
    tic();
    const t = setInterval(tic, 1000);
    return () => clearInterval(t);
  });

  if (!x) return (
    <div className="s-sujet">
      <h1>Examen blanc</h1>
      <dl>
        <div><dt>Matière</dt><dd>{m.nom}</dd></div>
        {m.bepc ? <>
          <div><dt>Sujet BEPC</dt><dd>{m.bepc / 60} heures. 12 points de questions courtes, puis 2 exercices de 4 points, sur le modèle des sujets de 2022 à 2026.</dd></div>
          <div><dt>Examen rapide</dt><dd>{m.duree} minutes. 10 questions de 2 points.</dd></div>
        </> : <>
          <div><dt>Durée</dt><dd>{m.duree} minutes</dd></div>
          <div><dt>Questions</dt><dd>10, sur tous les chapitres</dd></div>
          <div><dt>Barème</dt><dd>2 points par question</dd></div>
        </>}
      </dl>
      <p>Prends une feuille et un stylo. {m.consigne} Il n'y a pas d'aide pendant l'examen : la correction expliquée arrive à la fin.</p>
      {m.bepc && <p>Rédige sur ta feuille comme le jour du BEPC. Kodaexam note tes résultats, pas ta rédaction : compare-la avec la correction.</p>}
      <p>Le temps continue même si tu fermes l'appli.</p>
      {m.bepc
        ? <><button className="principal" onClick={() => commencer(true)}>Commencer le sujet de {m.bepc / 60} heures</button><button onClick={() => commencer(false)}>Faire l'examen rapide</button></>
        : <button className="principal" onClick={() => commencer(false)}>Commencer</button>}
    </div>
  );
  const justes = x.fini ? questions.map((_, i) => juste(i)) : [];
  const total = justes.filter(Boolean).length * points;
  const pleines = questions.map((q, i) => q.ex.v.every((_, k) => String(x.reponses[i][k] ?? '').trim()));
  const vides = pleines.filter((p) => !p).length;
  const revoir = x.fini ? [...new Set(questions.filter((_, i) => !justes[i]).map((q) => q.id))].map((id) => m.chapitres.find((c) => c.id === id)).filter(Boolean) : [];
  const aller = (i) => { const el = document.getElementById(`q${i + 1}`); el.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth' }); el.focus({ preventScroll: true }); };
  return (
    <div className={`s-examen ${x.bepc ? 's-bepc' : ''}`}>
      <h1>{x.fini ? 'Correction' : x.bepc ? 'Sujet type BEPC' : 'Examen blanc'}</h1>
      {x.fini && <Resultat note={total} commencer={() => { if (m.bepc) { maj(null); scrollTo(0, 0); } else commencer(false); }} revoir={revoir} />}
      <div className={`s-suivi ${!x.fini && reste < 300 ? 's-presse' : ''}`}>
        {!x.fini && <>
          <p role="timer"><span>Temps restant</span> <strong>{Math.floor(reste / 60)} min {String(reste % 60).padStart(2, '0')} s</strong></p>
          <i className="s-temps"><b style={{ scale: `${reste / DUREE} 1` }} /></i>
        </>}
        <div className="s-numeros">{questions.map((_, i) => {
          const etat = x.fini ? (justes[i] ? 'oui' : 'non') : pleines[i] ? 'plein' : '';
          return <button key={i} className={etat} style={{ '--i': i }} onClick={() => aller(i)} aria-label={`Question ${i + 1}${{ oui: ', juste', non: ', fausse', plein: ', répondue' }[etat] ?? ''}`}>{i + 1}</button>;
        })}</div>
      </div>
      {questions.map((q, i) => (
        <Fragment key={`${x.debut}-${i}`}>
        {x.bepc && q.groupe !== questions[i - 1]?.groupe && <div className="s-partie">
          <h2>{GROUPES[q.groupe][0]}</h2><p>{GROUPES[q.groupe][1]}</p>
          {q.ex.contexte && <Html de="div" className="enonce" texte={q.ex.contexte} />}
        </div>}
        <section className="feuille" id={`q${i + 1}`} tabIndex="-1">
          {x.bepc ? <h3>Question {i + 1}</h3> : <h2>Question {i + 1}</h2>}
          <Html de="div" className="enonce" texte={q.ex.question ?? q.ex.q} />
          <Champs ex={q.ex} valeurs={x.reponses[i]} bloque={x.fini} changer={(v) => { setAvis(''); maj({ ...x, reponses: x.reponses.map((r, k) => (k === i ? v : r)) }); }} />
          {x.fini && <><p className={`message ${justes[i] ? 'oui' : 'non'}`}><span>{justes[i] ? `Juste, ${points} point${points > 1 ? 's' : ''}` : 'Faux, 0 point'}</span></p><AppelerProf id={q.id} ex={q.ex} /><Etapes etapes={q.ex.s} complet /></>}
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

// La note, entourée au stylo rouge comme sur une vraie copie.
function Resultat({ note, commencer, revoir }) {
  const n = useMontee(note);
  return (
    <div className="s-resultat">
      <p className="s-note">
        <span className="cache">{note} sur 20</span>
        <span aria-hidden="true">{Math.round(n)}<small> / 20</small></span>
        <svg viewBox="0 0 260 150" aria-hidden="true"><path pathLength="1" d="M188 14C120-4 22 20 12 76c-9 50 74 66 138 60 62-6 104-36 96-74C238 24 160 8 92 18" /></svg>
      </p>
      <div>
        <p className="s-mot">{note >= 16 ? 'Très bon travail.' : note >= 10 ? 'Tu as la moyenne.' : 'Reprends les chapitres ci-dessous, puis refais un examen.'}</p>
        {revoir.length > 0 && <><h2>À revoir</h2><div className="rang">{revoir.map((c) => <Link className="bouton" key={c.id} to={`/chapitre/${c.id}`}>{c.t}</Link>)}</div></>}
        <div className="rang"><button className="principal" onClick={commencer}>Refaire un examen</button></div>
      </div>
    </div>
  );
}
