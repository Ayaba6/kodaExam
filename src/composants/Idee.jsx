import { useEffect, useState } from 'react';
import Icone from './Icone.jsx';
import { Html } from './Maths.jsx';
import { calme } from '../lib/mouvement.js';
import { CARREAUX, IDEES, mesures, sur, TRIANGLE } from '../maths/idees.js';

// Où en est un geste qui va de la seconde a à la seconde b : 0 avant, 1 après, en douceur entre les deux.
const part = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const virgule = (x) => String(x).replace('.', ',').replace('-', '−');

// Le signe √ avec sa barre au-dessus du nombre.
const Rac = ({ x, y, texte, l }) => <g transform={`translate(${x} ${y})`}><path className="i-trait" d={`M0 -8L4 -10L9 2L15 -21H${17 + l}`} /><text x="17" y="0">{texte}</text></g>;

function Racines({ n, t }) {
  const compte = n > 2 ? 7 : n === 2 ? Math.min(7, Math.max(0, Math.floor((t - 0.6) / 0.38) + 1)) : 0;
  const haut = n > 2 || (n === 2 && t > 4.6), plein = n === 4 ? part(t, 0, 1) : 0;
  return <>
    {CARREAUX.map(({ vrac, range }, i) => {
      const p = n === 0 ? 0 : n === 1 ? part(t, 0.3 + i * 0.045, 1.2 + i * 0.045) : 1, [x, y] = sur(vrac, range, p);
      const vif = (i % 7 === 0 && i / 7 < compte) || (haut && i < 7);
      return <rect key={i} x={x} y={y} width="18" height="18" rx="3" className={vif ? 'i-vif' : 'i-case'} opacity={(n ? 1 : part(t, i * 0.05, i * 0.05 + 0.3)) * (1 - plein)} />;
    })}
    {n === 0 && <text x="160" y="176" textAnchor="middle" className="i-gros">{Math.min(49, Math.floor(t / 0.05) + 1)}</text>}
    {compte > 0 && !plein && <text x="32" y="111" textAnchor="middle" className="i-gros i-rouge">{compte}</text>}
    {haut && !plein && <text x="121" y="25" textAnchor="middle" className="i-gros i-rouge">7</text>}
    {n === 2 && <text x="208" y="111" className="i-gros" opacity={part(t, 5, 5.5)}>7 × 7 = 49</text>}
    {n === 3 && <g className="i-gros" opacity={part(t, 0.2, 0.8)}><Rac x={210} y={111} texte="49" l={25} /><text x="258" y="111">= 7</text></g>}
    {n === 4 && <g opacity={plein} className="i-gros">
      <rect x="52" y="34" width="138" height="138" rx="4" className="i-vif" fillOpacity=".25" /><text x="121" y="111" textAnchor="middle">aire a</text>
      <g className="i-rouge"><Rac x={14} y={113} texte="a" l={12} /><Rac x={106} y={26} texte="a" l={12} /></g>
    </g>}
  </>;
}

function Thales({ n, t }) {
  const { A, B, C } = TRIANGLE;
  // (MN) part du milieu, remonte vers A, redescend vers (BC), puis revient au milieu.
  const k = n === 3 ? 0.5 - 0.15 * part(t, 0.5, 2.8) + 0.45 * part(t, 3.2, 6.4) - 0.3 * part(t, 7.4, 9) : 0.5;
  const M = sur(A, B, k), N = sur(A, C, k), m = mesures(k);
  const vuM = n ? 1 : part(t, 2.2, 2.7), vuN = n ? 1 : part(t, 3.6, 4.1), droite = n > 1 ? 1 : n ? part(t, 0, 1.2) : 0;
  const ligne = ([a, b], [c, d], cl, p = 1) => <path d={`M${a} ${b}L${a + (c - a) * p} ${b + (d - b) * p}`} className={cl} />;
  const lignes = [['AM / AB', m.AM, 10, 'i-c1', 1.6], ['AN / AC', m.AN, 8, 'i-c2', 3], ['MN / BC', m.MN, 12, 'i-c3', 4.4]];
  return <>
    <path d={`M${A}L${B}L${C}Z`} pathLength="1" className="i-trait" strokeDasharray={n ? undefined : `${part(t, 0, 1.8)} 2`} />
    {n > 1 && ligne(A, M, 'i-c1 i-epais')}{n > 1 && ligne(A, N, 'i-c2 i-epais')}
    {droite > 0 && ligne(M, N, 'i-c3 i-epais', droite)}{n === 1 && ligne(B, C, 'i-c3 i-epais', part(t, 1.4, 2.4))}
    <text x={A[0]} y={A[1] - 9} textAnchor="middle">A</text><text x={B[0] - 2} y={B[1] + 20}>B</text><text x={C[0] - 6} y={C[1] + 20}>C</text>
    <g opacity={vuM}><circle cx={M[0]} cy={M[1]} r="5" className="i-point" /><text x={M[0] - 9} y={M[1] + 3} textAnchor="end">M</text></g>
    <g opacity={vuN}><circle cx={N[0]} cy={N[1]} r="5" className="i-point" /><text x={N[0] + 9} y={N[1] + 3}>N</text></g>
    {n > 1 && lignes.map(([nom, a, b, c, quand], i) => (
      <g key={nom} transform={`translate(236 ${26 + 56 * i})`} opacity={n > 2 ? 1 : part(t, quand, quand + 0.5)}>
        <text className="i-petit">{nom}</text>
        <rect y="6" width="76" height="9" rx="4.5" className="i-fond" /><rect y="6" width={76 * k} height="9" rx="4.5" className={`${c} i-barre`} />
        <text y="32" className="i-petit">{n === 2 && t < 6 ? `${virgule(a)} / ${b}` : `= ${virgule(m.k)}`}</text>
      </g>
    ))}
    {n > 1 && n < 4 && <g className="i-petit">
      <text x={(A[0] + M[0]) / 2 - 10} y={(A[1] + M[1]) / 2 - 2} textAnchor="end">{virgule(m.AM)}</text>
      <text x={(A[0] + N[0]) / 2 + 9} y={(A[1] + N[1]) / 2 - 2}>{virgule(m.AN)}</text>
      <text x={(M[0] + N[0]) / 2} y={M[1] + 17} textAnchor="middle">{virgule(m.MN)}</text>
    </g>}
  </>;
}

const X = (v) => 160 + 23 * v;
// Les pas de 0 jusqu'à « v » : un petit saut par unité, « p » dit combien sont déjà faits.
function Pas({ v, p = Math.abs(v), c }) {
  const s = Math.sign(v);
  return Array.from({ length: Math.ceil(Math.min(p, Math.abs(v))) }, (_, i) => (
    <path key={i} d={`M${X(s * i)} 112q${s * 11.5} -34 ${s * 23} 0`} pathLength="1" strokeDasharray={`${Math.min(1, p - i)} 2`} className={`${c} i-saut`} />
  ));
}
const Droite = () => <>
  <path d="M6 116H312M306 111L313 116L306 121" className="i-trait" />
  {Array.from({ length: 13 }, (_, i) => i - 6).map((v) => <g key={v}><path d={`M${X(v)} 111V121`} className="i-trait" /><text x={X(v)} y="139" textAnchor="middle" className={v ? 'i-petit' : 'i-petit i-rouge'}>{virgule(v)}</text></g>)}
</>;
function Absolue({ n, t }) {
  const p1 = n ? 5 : 5 * Math.min(1, Math.max(0, (t - 0.8) / 3.4)), p2 = n > 1 ? 5 : n ? 5 * Math.min(1, Math.max(0, (t - 0.8) / 3.4)) : 0;
  const nombre = (x, v, c) => <text x={x} y="66" textAnchor="middle" className={`i-gros ${c}`}>{v}</text>;
  return <>
    <Droite />
    <Pas v={5} p={p1} c="i-c1" />{n > 0 && <Pas v={-5} p={p2} c="i-c2" />}
    {n === 0 && p1 > 0 && nombre(X(2.5), Math.floor(p1), 'i-t1')}{n === 1 && nombre(X(2.5), 5, 'i-t1')}{n === 1 && p2 > 0 && nombre(X(-2.5), Math.floor(p2), 'i-t2')}
    {n > 1 && <g opacity={n > 2 ? 1 : part(t, 3.2, 3.7)}>{nombre(X(2.5), '|5| = 5', 'i-t1')}</g>}{n > 1 && <g opacity={n > 2 ? 1 : part(t, 4.4, 4.9)}>{nombre(X(-2.5), '|−5| = 5', 'i-t2')}</g>}
    <circle cx={X(n === 1 || n === 0 ? (n ? -p2 : p1) : 5)} cy="116" r="7" className="i-point" />{n > 1 && <circle cx={X(-5)} cy="116" r="7" className="i-point" />}
  </>;
}

// À la fin de « Valeur absolue », l'élève déplace le point et cherche les deux nombres qui conviennent.
function Toucher() {
  const [v, setV] = useState(0), [vus, setVus] = useState([]), fini = vus.length === 2;
  const bouger = (x) => { setV(x); if (Math.abs(x) === 4 && !vus.includes(x)) setVus([...vus, x]); };
  return (
    <div className="i-toucher">
      <div className="i-surface"><svg viewBox="0 40 320 108" role="img" aria-label={`Le point est sur ${virgule(v)}, à ${Math.abs(v)} pas de 0`}>
        <Droite /><Pas v={v} c={v < 0 ? 'i-c2' : 'i-c1'} />
        {vus.map((x) => <circle key={x} cx={X(x)} cy="116" r="14" className="i-trouve" />)}
        <circle cx={X(v)} cy="116" r="10" className="i-point" />
        <text x="160" y="66" textAnchor="middle" className="i-gros">|{virgule(v)}| = {Math.abs(v)}</text>
      </svg>
      {/* Un curseur invisible couvre tout le dessin : le doigt, la souris et le clavier déplacent le point. */}
      <input type="range" min="-6" max="6" step="1" value={v} aria-label="Déplace le point" aria-valuetext={virgule(v)} onChange={(e) => bouger(+e.target.value)} /></div>
      <p aria-live="polite">{fini ? <><b>Bravo !</b> 4 et −4 sont tous les deux à 4 pas de 0.</> : vus.length ? `Oui, |${virgule(vus[0])}| = 4. Trouve l'autre nombre.` : 'À toi : glisse le point rouge. Trouve les deux nombres qui ont 4 pour valeur absolue.'}</p>
    </div>
  );
}

const DESSINS = { racines: Racines, thales: Thales, absolue: Absolue };

// Le lecteur : une phrase à la fois, et le dessin avance avec elle. Tout se comprend sans le son.
export default function Idee({ id }) {
  const { phrases, resume } = IDEES[id], Dessin = DESSINS[id], bout = phrases.length - 1;
  const [{ n, t }, setOu] = useState({ n: 0, t: 0 }), [joue, setJoue] = useState(true), [lent, setLent] = useState(false);
  const fini = n === bout && t >= phrases[n].d, marche = joue && !fini;
  useEffect(() => {
    if (!marche) return undefined;
    let avant = performance.now(), image = requestAnimationFrame(function pas(ici) {
      // Une trentaine d'images par seconde suffisent, et ménagent les petits téléphones.
      const dt = (ici - avant) / 1000;
      if (dt > 0.03) {
        avant = ici;
        setOu((o) => { const s = o.t + Math.min(dt, 0.25) * (lent ? 0.6 : 1); return s < phrases[o.n].d ? { n: o.n, t: s } : o.n < bout ? { n: o.n + 1, t: 0 } : { n: bout, t: phrases[bout].d }; });
      }
      image = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(image);
  }, [marche, lent, phrases, bout]);

  const aller = (i) => { setOu({ n: i, t: 0 }); setJoue(true); };
  // Sans animation (réglage du téléphone), chaque phrase montre tout de suite son dessin terminé.
  const vu = calme() ? phrases[n].d : t;
  return (
    <div className="i-idee">
      {fini && id === 'absolue' ? <Toucher /> : <>
        <svg viewBox={id === 'absolue' ? '0 40 320 108' : '0 0 320 188'} role="img" aria-label={resume}><Dessin n={n} t={vu} /></svg>
        <p className="i-dit" aria-live="polite">{phrases[n].mots.map(([quand, mot]) => <span key={`${n}-${quand}`} className={vu >= quand ? 'vu' : ''}><Html texte={mot} />{' '}</span>)}</p>
      </>}
      <div className="p-lecteur" role="group" aria-label="Lecture de l'animation">
        <button type="button" aria-pressed={lent} aria-label="Plus lent" onClick={() => setLent(!lent)}><Icone nom="lent" /><small>Lent</small></button>
        <button type="button" aria-label="Répéter la phrase" onClick={() => aller(!fini && t < 1.5 ? Math.max(0, n - 1) : n)}><Icone nom="repeter" /><small>Répéter</small></button>
        <button type="button" className="p-jouer" aria-label={fini ? 'Revoir depuis le début' : joue ? 'Pause' : 'Reprendre'} onClick={() => (fini ? aller(0) : setJoue(!joue))}><Icone nom={fini ? 'revoir' : joue ? 'pause' : 'lecture'} /></button>
        <button type="button" aria-label="Phrase suivante" disabled={fini} onClick={() => (n < bout ? aller(n + 1) : setOu({ n, t: phrases[n].d }))}><Icone nom="suivant" /><small>Avancer</small></button>
        <span aria-label={`Phrase ${n + 1} sur ${phrases.length}`}>{n + 1}/{phrases.length}</span>
      </div>
    </div>
  );
}
