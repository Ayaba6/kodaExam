import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { calme as sansMouvement } from '../lib/mouvement.js';

const VITESSE = 135; // longueur de trait écrite en une seconde
const voix = globalThis.speechSynthesis;
const voixFrancaise = () => {
  const l = voix?.getVoices().filter((v) => /^fr/i.test(v.lang)) || [];
  // Une voix déjà dans le téléphone marche sans connexion.
  return l.find((v) => v.localService && /^fr.FR/i.test(v.lang)) || l.find((v) => v.localService) || l[0];
};

function Main({ ref }) {
  const doigt = (d, l) => <><path d={d} stroke="#4a2c1c" strokeWidth={l + 2.4} /><path d={d} stroke="#8d5a3b" strokeWidth={l} /></>;
  return (
    <g ref={ref} className="p-main" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M58 66L104 128" stroke="#4a2c1c" strokeWidth="38" strokeLinecap="butt" /><path d="M58 66L104 128" stroke="#8d5a3b" strokeWidth="35.6" strokeLinecap="butt" />
      <path d="M82 98L302 398" stroke="#142c86" strokeWidth="50" strokeLinecap="butt" /><path d="M85 102L305 402" stroke="#2f57d6" strokeWidth="46" strokeLinecap="butt" />
      {doigt('M58 70L36 62L27 52', 14)}{doigt('M56 60L32 50L24 40', 14)}
      <path d="M40 34C56 24 74 38 80 58C86 78 74 92 60 88C44 82 36 66 34 52Z" fill="#8d5a3b" stroke="#4a2c1c" strokeWidth="1.4" />
      <path d="M9 9L74 26" stroke="#0d1c5c" strokeWidth="8" /><path d="M10 9.2L73 25.8" stroke="#f2c230" strokeWidth="5.6" />
      <path d="M0 0L10 5.4L8.2 12Z" fill="#0d1c5c" stroke="#0d1c5c" strokeWidth="1.2" />
      {doigt('M66 44L42 22L20 13', 13)}{doigt('M52 58L34 38L21 22', 13)}
      <path d="M15.5 10.5C18 8 22 9 23 11" stroke="#d9a98a" strokeWidth="2.6" />
    </g>
  );
}

// Le prof corrige : une main écrit pendant que la voix du téléphone explique. Le texte dit reste toujours lisible dessous.
export default function Prof({ lecon, fermer }) {
  const [n, setN] = useState(0), [joue, setJoue] = useState(true), [fini, setFini] = useState(false);
  const [lent, setLent] = useState(false), [son, setSon] = useState(true), [tour, setTour] = useState(0), [muette, setMuette] = useState(!voix);
  const p = lecon[n], pages = lecon.at(-1).page;
  const traits = useMemo(() => lecon.flatMap((x, i) => (x.page === p.page ? x.traits.map((t) => ({ ...t, i })) : [])), [lecon, p.page]);
  const feuille = useRef(null), main = useRef(null), debut = useRef(0), panne = useRef(!voix);

  // Montre la page au temps t (en secondes) du passage n, et donne la durée de l'écriture.
  const dessiner = useRef(null);
  dessiner.current = (t) => {
    let quand = 0.45, stylo = null, avant = null;
    const els = feuille.current.children;
    traits.forEach((tr, k) => {
      const el = els[k], long = el.getTotalLength(), d = Math.max(0.12, (long * tr.e) / VITESSE);
      const lire = (part) => { const q = el.getPointAtLength(long * part); return [tr.x + q.x * tr.e, tr.y + q.y * tr.e]; };
      let part = tr.i < n ? 1 : 0;
      if (tr.i === n) {
        const depart = lire(0), saut = avant ? Math.min(0.35, 0.07 + Math.hypot(depart[0] - avant[0], depart[1] - avant[1]) / 700) : 0;
        if (avant && t > quand && t < quand + saut) { const r = (t - quand) / saut; stylo = [avant[0] + (depart[0] - avant[0]) * r, avant[1] + (depart[1] - avant[1]) * r - 5 * Math.sin(Math.PI * r)]; }
        quand += saut;
        part = Math.min(1, Math.max(0, (t - quand) / d));
        if (part > 0 || !avant) stylo = lire(part);
        quand += d;
        avant = lire(1);
      } else if (part) stylo = lire(1);
      el.style.visibility = part ? 'visible' : 'hidden';
      el.style.strokeDasharray = part < 1 ? `${long * part} ${long + 9}` : 'none';
    });
    // Quand elle n'écrit pas, la main se recule un peu pour laisser voir.
    const repos = t > quand || !p.traits.length, [x, y] = stylo || [150, 60];
    main.current.style.transform = `translate(${x + (repos ? 12 : 0)}px, ${y + (repos ? 14 : 0)}px)`;
    main.current.classList.toggle('repos', repos);
    return quand;
  };
  useLayoutEffect(() => { dessiner.current(fini ? 999 : 0); }, [n, tour, fini]);

  useEffect(() => {
    if (!joue || fini) return;
    const calme = sansMouvement(), allure = lent ? 0.7 : 1, lecture = (0.8 + p.dit.length * 0.068) / allure;
    const parler = son && voix, etat = { dit: false, commence: false };
    let image, attente, parole, t0 = performance.now();
    debut.current = t0;
    // La voix ne répond pas : on continue sans elle, au rythme de la lecture. Si elle revient, on l'attend de nouveau.
    const sansVoix = () => { if (!panne.current) t0 = performance.now(); panne.current = true; etat.commence = false; setMuette(true); };
    if (parler) {
      voix.cancel();
      // Un court délai : certains téléphones avalent une phrase lancée juste après un arrêt.
      attente = setTimeout(() => {
        const v = voixFrancaise();
        if (voix.getVoices().length && !v) return sansVoix();
        parole = new SpeechSynthesisUtterance(p.dit);
        if (v) parole.voice = v;
        parole.lang = 'fr-FR'; parole.rate = lent ? 0.72 : 0.95;
        parole.onstart = () => { etat.commence = true; t0 = performance.now(); };
        parole.onerror = sansVoix;
        // Une phrase finie bien trop vite n'a pas été dite.
        parole.onend = () => { if (etat.commence && performance.now() - t0 > lecture * 350) { etat.dit = true; panne.current = false; setMuette(false); } else sansVoix(); };
        voix.speak(parole);
      }, 80);
    }
    const avancer = () => {
      const s = (performance.now() - t0) / 1000;
      // La main attend que la voix commence. Au bout de 5 secondes, elle écrit quand même.
      if (parler && !etat.commence && !panne.current) { if (s > 5) sansVoix(); image = requestAnimationFrame(avancer); return; }
      const ecrit = dessiner.current(calme ? 999 : s * allure);
      if ((etat.dit || s > (etat.commence ? lecture * 2.5 + 3 : lecture)) && (calme || s * allure > ecrit + 0.5)) { if (n + 1 < lecon.length) setN(n + 1); else { setFini(true); setJoue(false); } return; }
      image = requestAnimationFrame(avancer);
    };
    image = requestAnimationFrame(avancer);
    return () => { cancelAnimationFrame(image); clearTimeout(attente); if (parole) parole.onend = parole.onstart = parole.onerror = null; voix?.cancel(); };
  }, [n, tour, joue, fini, lent, son, lecon, p]);

  useEffect(() => {
    const cacher = () => { if (document.hidden) setJoue(false); };
    document.addEventListener('visibilitychange', cacher);
    return () => document.removeEventListener('visibilitychange', cacher);
  }, []);

  const aller = (i) => { setFini(false); setN(i); setTour(tour + 1); setJoue(true); };
  // Comme sur un lecteur : un appui reprend la phrase, un deuxième appui remonte à celle d'avant.
  const reculer = () => aller(!fini && performance.now() - debut.current < 1500 ? Math.max(0, n - 1) : n);
  return (
    <div className="prof">
      <div className="p-cahier">
        <svg viewBox="0 0 320 334" role="img" aria-label={`Le prof écrit la correction, page ${p.page} sur ${pages}`}>
          {[1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} className="p-ligne" d={`M0 ${i * 44}H320`} />)}
          <path className="p-marge" d="M30 0V334" />
          <g ref={feuille} key={p.page} className="p-encre">{traits.map((t, k) => <path key={k} d={t.d} style={{ stroke: `var(--${t.couleur || 'ink'})`, strokeWidth: 2.7 / t.e }} transform={`translate(${t.x} ${t.y}) scale(${t.e})`} />)}</g>
          <Main ref={main} />
        </svg>
        <i className="p-temps"><b style={{ width: `${(100 * (n + (fini ? 1 : 0))) / lecon.length}%` }} /></i>
      </div>
      <p className="p-dit">{p.dit}</p>
      {muette && son && <p className="p-muette">La voix française ne marche pas sur cet appareil. Lis les phrases sous la page.</p>}
      <div className="rang">
        <button className="principal" onClick={() => (fini ? aller(0) : setJoue(!joue))}>{fini ? 'Revoir depuis le début' : joue ? 'Pause' : 'Continuer'}</button>
        <button onClick={reculer}>Répéter</button>
        <button aria-pressed={lent} onClick={() => setLent(!lent)}>Plus lent</button>
        <button onClick={() => setSon(!son)}>{son ? 'Couper le son' : 'Remettre le son'}</button>
        <button onClick={fermer}>Lire la correction</button>
      </div>
    </div>
  );
}
