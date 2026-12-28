import { useEffect, useMemo, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { Html } from './Maths.jsx';
import { calme } from '../lib/mouvement.js';
import { caler, IDEES, positions } from '../maths/idees/index.js';

const nu = (h) => h.replace(/<\/?[a-z][^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#160;/g, ' ');

// L'idée à toucher. Le dessin se montre d'abord tout seul, puis l'élève le prend en main et réussit quelques missions.
export default function Idee({ id, texte }) {
  const idee = IDEES[id], { intro, missions, reglages } = idee;
  const [v, setV] = useState(() => caler(idee, idee.depart));
  const [demo, setDemo] = useState(0); // la phrase de la démonstration, ou −1 quand c'est à l'élève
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
  const revoir = () => { ici.current = caler(idee, idee.depart); setV(ici.current); setM(0); setGagne(false); setRates(0); setDemo(0); };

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
