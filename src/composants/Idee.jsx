import { useEffect, useMemo, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { Html } from './Maths.jsx';
import { calme } from '../lib/mouvement.js';
import { caler, FILMS, IDEES, image, positions } from '../maths/idees/index.js';

const nu = (h) => h.replace(/<\/?[a-z][^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#160;/g, ' ');

// Trois styles, selon la leçon : le dessin se construit, il bouge, ou l'élève le touche tout de suite.
// Après un film, l'élève peut essayer lui-même : les missions restent les mêmes.
export default function Idee({ id, texte }) {
  const [film, setFilm] = useState(!!FILMS[id]);
  return film ? <Film id={id} texte={texte} essayer={() => setFilm(false)} /> : <Toucher id={id} texte={texte} revoirFilm={FILMS[id] && (() => setFilm(true))} />;
}

// Une phrase à la fois, et le dessin avance avec elle. Tout se comprend sans le son.
function Film({ id, texte, essayer }) {
  const film = FILMS[id], { phrases } = film, bout = phrases.length - 1;
  const [{ n, t }, setOu] = useState({ n: 0, t: 0 }), [joue, setJoue] = useState(true), [lent, setLent] = useState(false);
  const fini = n === bout && t >= phrases[n].d, marche = joue && !fini;
  useEffect(() => {
    if (!marche) return undefined;
    let avant = performance.now(), suivi = requestAnimationFrame(function pas(ici) {
      // Une trentaine d'images par seconde suffisent, et ménagent les petits téléphones.
      const dt = (ici - avant) / 1000;
      if (dt > 0.03) {
        avant = ici;
        setOu((o) => { const s = o.t + Math.min(dt, 0.25) * (lent ? 0.6 : 1); return s < phrases[o.n].d ? { n: o.n, t: s } : o.n < bout ? { n: o.n + 1, t: 0 } : { n: bout, t: phrases[bout].d }; });
      }
      suivi = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(suivi);
  }, [marche, lent, phrases, bout]);
  const aller = (i) => { setOu({ n: i, t: 0 }); setJoue(true); };
  // Sans animation (réglage du téléphone), chaque phrase montre tout de suite son dessin terminé.
  const html = image(id, film, n, calme() ? phrases[n].d : t);
  return (
    <div className="i-idee">
      <div className="i-surface i-film"><svg viewBox="0 0 320 190" role="img" aria-label={nu(phrases[n].dire)} dangerouslySetInnerHTML={{ __html: html }} /></div>
      <Html de="p" className="i-dit" aria-live="polite" texte={phrases[n].dire} />
      <div className="p-lecteur" role="group" aria-label="Lecture de l'animation">
        <button type="button" aria-pressed={lent} aria-label="Plus lent" onClick={() => setLent(!lent)}><Icone nom="lent" /><small>Lent</small></button>
        <button type="button" aria-label="Répéter la phrase" onClick={() => aller(!fini && t < 1.5 ? Math.max(0, n - 1) : n)}><Icone nom="repeter" /><small>Répéter</small></button>
        <button type="button" className="p-jouer" aria-label={fini ? 'Revoir depuis le début' : joue ? 'Pause' : 'Reprendre'} onClick={() => (fini ? aller(0) : setJoue(!joue))}><Icone nom={fini ? 'revoir' : joue ? 'pause' : 'lecture'} /></button>
        <button type="button" aria-label="Phrase suivante" disabled={fini} onClick={() => (n < bout ? aller(n + 1) : setOu({ n, t: phrases[n].d }))}><Icone nom="suivant" /><small>Avancer</small></button>
        <span aria-label={`Phrase ${n + 1} sur ${phrases.length}`}>{n + 1}/{phrases.length}</span>
      </div>
      {fini && <div className="i-retiens"><strong>Retiens</strong><Html de="p" texte={texte} /><button type="button" onClick={essayer}>À moi d'essayer</button></div>}
    </div>
  );
}

// Le dessin se montre d'abord tout seul, puis l'élève le prend en main et réussit quelques missions.
function Toucher({ id, texte, revoirFilm }) {
  const idee = IDEES[id], { intro, missions, reglages } = idee;
  const [v, setV] = useState(() => caler(idee, idee.depart));
  const [demo, setDemo] = useState(revoirFilm ? -1 : 0); // la phrase de la démonstration, ou −1 quand c'est à l'élève
  const [m, setM] = useState(0), [gagne, setGagne] = useState(false), [rates, setRates] = useState(0);
  const dessin = useRef(null), doigt = useRef(null), ici = useRef(v), avant = useRef(v);
  const mission = missions[m], dernier = m === missions.length - 1;

  const poser = (brut) => {
    const n = caler(idee, { ...ici.current, ...brut });
    if (Object.keys(n).some((k) => n[k] !== ici.current[k])) { ici.current = n; setV(n); }
  };
  useEffect(() => {
    if (demo < 0) return undefined;
    const de = ici.current, { d, vers } = intro[demo], sec = calme();
    let t0, image = requestAnimationFrame(function pas(t) {
      t0 ??= t;
      const s = (t - t0) / 1000, x = sec ? 1 : Math.min(1, Math.max(0, (s - 0.12 * d) / (0.6 * d))), p = x * x * (3 - 2 * x);
      poser(Object.fromEntries(Object.entries(vers).map(([k, a]) => [k, de[k] + (a - de[k]) * p])));
      if (s < d) image = requestAnimationFrame(pas); else if (demo + 1 < intro.length) setDemo(demo + 1); else commencer();
    });
    return () => cancelAnimationFrame(image);
  }, [demo, id]);

  const commencer = () => { avant.current = ici.current; setDemo(-1); };
  const verifier = () => {
    if (gagne) return;
    if (mission.ok(ici.current, avant.current)) { avant.current = ici.current; setGagne(true); } else setRates((x) => x + 1);
  };
  const montrer = () => { poser(positions(idee).find((x) => mission.ok(x, avant.current))); verifier(); };
  const suite = () => { setM(m + 1); setGagne(false); setRates(0); };
  const revoir = () => { if (revoirFilm) { revoirFilm(); return; } ici.current = caler(idee, idee.depart); setV(ici.current); setM(0); setGagne(false); setRates(0); setDemo(0); };

  const place = (e) => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(dessin.current.getScreenCTM().inverse()); return [q.x, q.y]; };
  const prendre = (e) => {
    if (e.button) return;
    if (demo >= 0) commencer();
    e.currentTarget.setPointerCapture(e.pointerId);
    doigt.current = place(e);
    poser(idee.toucher(...doigt.current, doigt.current, ici.current));
  };
  const bouger = (e) => { if (doigt.current) poser(idee.toucher(...place(e), doigt.current, ici.current)); };
  const lacher = () => { if (doigt.current) { doigt.current = null; verifier(); } };

  const svg = useMemo(() => ({ __html: idee.dessin(v, m) }), [idee, v, m]);
  return (
    <div className="i-idee">
      <div className={`i-surface ${idee.sens === 'libre' ? 'libre' : ''}`}>
        <svg ref={dessin} viewBox="0 0 320 190" role="img" aria-label={nu(idee.lire(v, m))} dangerouslySetInnerHTML={svg}
          onPointerDown={prendre} onPointerMove={bouger} onPointerUp={lacher} onPointerCancel={() => { doigt.current = null; }} />
        {/* Au clavier ou avec un lecteur d'écran : un curseur par nombre. */}
        {Object.entries(reglages).map(([k, [min, max, pas, nom]]) => (
          <input key={k} type="range" min={min} max={max} step={pas} value={v[k]} aria-label={nom} onChange={(e) => { if (demo >= 0) commencer(); poser({ [k]: +e.target.value }); verifier(); }} />
        ))}
      </div>
      <Html de="p" className={`i-lu ${demo < 0 ? '' : 'attend'}`} texte={idee.lire(v, m)} />
      <div className={`i-mission ${demo < 0 && gagne ? 'gagne' : ''}`}>
        <div aria-live="polite">
          <strong>{demo >= 0 ? 'Regarde' : gagne ? 'Bravo !' : `Mission ${m + 1} sur ${missions.length}`}</strong>
          <Html de="p" texte={demo >= 0 ? intro[demo].dire : gagne ? mission.bravo : mission.dire} />
        </div>
        {demo >= 0 ? <button type="button" onClick={commencer}>À moi !</button>
          : gagne ? (dernier ? <button type="button" onClick={revoir}><Icone nom="revoir" />Recommencer</button> : <button type="button" className="principal" onClick={suite}>Mission suivante</button>)
            : rates > 3 && <button type="button" onClick={montrer}>Montre-moi</button>}
      </div>
      {demo < 0 && gagne && dernier && <div className="i-retiens"><strong>Retiens</strong><Html de="p" texte={texte} /></div>}
    </div>
  );
}
