import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { Html } from './Maths.jsx';
import { leconDe } from '../maths/prof.js';
import { matiereDe } from '../matieres/liste.js';
import { calme as sansMouvement } from '../lib/mouvement.js';

const VITESSE = 135; // longueur de trait écrite en une seconde, quand rien ne presse
const HATE = 3.2; // la main ne va jamais plus de 3,2 fois plus vite pour suivre la voix
const lectureDe = (texte) => 0.8 + texte.length * 0.068; // secondes pour dire ou lire une phrase
const voix = globalThis.speechSynthesis;
export const voixFrancaise = () => {
  const l = voix?.getVoices().filter((v) => /^fr/i.test(v.lang)) || [];
  // Une voix déjà dans le téléphone marche sans connexion.
  return l.find((v) => v.localService && /^fr.FR/i.test(v.lang)) || l.find((v) => v.localService) || l[0];
};

const voixAnglaise = () => {
  const l = voix?.getVoices().filter((v) => /^en/i.test(v.lang)) || [];
  return l.find((v) => v.localService && /^en.GB/i.test(v.lang)) || l.find((v) => v.localService) || l.find((v) => /^en.GB/i.test(v.lang)) || l[0];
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

// Un geste : un trait de stylo, ou un morceau de dessin. « montrer(part) » le trace de 0 à 1, « lire(part) » dit où est le stylo.
function gestes(el, tr) {
  if (!tr.dessin) {
    const long = el.getTotalLength();
    return [{ d: Math.max(0.12, (long * tr.e) / VITESSE), ...tracer(el, long), lire: (part) => { const q = el.getPointAtLength(long * part); return [tr.x + q.x * tr.e, tr.y + q.y * tr.e]; } }];
  }
  const vers = el.parentNode.getScreenCTM().inverse();
  return [...el.querySelectorAll('path,circle,rect,ellipse,line,polygon,polyline,text')].map((f) => {
    const m = vers.multiply(f.getScreenCTM()), point = (x, y) => { const q = new DOMPoint(x, y).matrixTransform(m); return [q.x, q.y]; };
    if (f.tagName === 'text') {
      const b = f.getBBox();
      return { d: 0.3, montrer: (part) => { f.style.opacity = part; }, lire: (part) => point(b.x + b.width * part, b.y + b.height * 0.8) };
    }
    const long = f.getTotalLength();
    return { d: Math.min(0.9, Math.max(0.15, (long * tr.e) / 260)), ...tracer(f, long, true), lire: (part) => { const q = f.getPointAtLength(long * part); return point(q.x, q.y); } };
  });
}
// Les pointillés et la couleur de fond d'un dessin ne viennent qu'une fois le trait fini.
const tracer = (el, long, fond) => ({ montrer: (part) => {
  el.style.visibility = part ? 'visible' : 'hidden';
  el.style.strokeDasharray = part < 1 ? `${long * part} ${long + 9}` : '';
  if (fond) el.style.fillOpacity = part < 1 ? 0 : '';
} });

// Un morceau de la page : React ne le redessine jamais, sinon il effacerait ce que la main a déjà tracé.
const Morceau = memo(({ t }) => {
  const place = `translate(${t.x} ${t.y}) scale(${t.e})`;
  return t.dessin ? <g className="p-figure" transform={place} dangerouslySetInnerHTML={{ __html: t.dessin }} />
    : <path d={t.d} style={{ stroke: `var(--${t.couleur || 'ink'})`, strokeWidth: Math.max(1.9, 2 * t.e) / t.e }} transform={place} />;
});

// Le prof corrige : une main écrit pendant que la voix du téléphone explique. Le texte dit reste toujours lisible dessous.
function Prof({ lecon, fermer }) {
  const [n, setN] = useState(0), [joue, setJoue] = useState(true), [fini, setFini] = useState(false);
  const [lent, setLent] = useState(false), [son, setSon] = useState(true), [tour, setTour] = useState(0), [muette, setMuette] = useState(!voix), [sansAnglais, setSansAnglais] = useState(false);
  const p = lecon[n], pages = lecon.at(-1).page, pas = p.pas || 44;
  const traits = useMemo(() => lecon.flatMap((x, i) => (x.page === p.page ? x.traits.map((t) => ({ ...t, i })) : [])), [lecon, p.page]);
  const feuille = useRef(null), main = useRef(null), debut = useRef(0), panne = useRef(!voix), dessiner = useRef(null);

  // Prépare les gestes du passage n : ce qui est avant est déjà écrit, ce qui est après est caché.
  const preparer = () => {
    const els = feuille.current.children, file = [];
    let avant = null, quand = 0.45;
    traits.forEach((tr, k) => {
      const l = gestes(els[k], tr);
      if (tr.i !== n) { l.forEach((g) => g.montrer(tr.i < n ? 1 : 0)); if (tr.i < n && l.length) avant = l.at(-1).lire(1); } else file.push(...l);
    });
    // La main écrit plus vite quand la phrase est courte, pour finir à peu près avec la voix.
    const total = file.reduce((s, g) => s + g.d + 0.09, 0), k = 1 / Math.min(HATE, Math.max(1, total / Math.max(1.2, lectureDe(p.dit) - 0.8)));
    const depart = avant;
    avant = null;
    for (const g of file) {
      g.de = avant; g.a = g.lire(0); g.quand = quand;
      g.saut = avant ? Math.min(0.35, 0.07 + Math.hypot(g.a[0] - avant[0], g.a[1] - avant[1]) / 700) * k : 0;
      g.d *= k; quand += g.saut + g.d; avant = g.lire(1); g.part = -1;
    }
    // Montre la page au temps t (en secondes), et rend le moment où l'écriture finit.
    dessiner.current = (t) => {
      let stylo = file.length ? file[0].a : depart;
      for (const g of file) {
        const part = Math.min(1, Math.max(0, (t - g.quand - g.saut) / g.d));
        if (part !== g.part) { g.montrer(part); g.part = part; }
        if (part > 0) stylo = g.lire(part);
        else if (g.de && t > g.quand) { const r = (t - g.quand) / g.saut; stylo = [g.de[0] + (g.a[0] - g.de[0]) * r, g.de[1] + (g.a[1] - g.de[1]) * r - 5 * Math.sin(Math.PI * r)]; }
      }
      // Quand elle n'écrit pas, la main se recule un peu pour laisser voir.
      const repos = !file.length || t > quand, [x, y] = stylo || [150, 60];
      main.current.style.transform = `translate(${x + (repos ? 12 : 0)}px, ${y + (repos ? 14 : 0)}px)`;
      main.current.classList.toggle('repos', repos);
      return quand;
    };
  };
  useLayoutEffect(() => { preparer(); dessiner.current(fini ? 999 : 0); }, [n, tour, fini, lecon]);

  useEffect(() => {
    if (!joue || fini) return;
    dispatchEvent(new CustomEvent('prof-parle', { detail: feuille }));
    const calme = sansMouvement(), allure = lent ? 0.7 : 1, lecture = lectureDe(p.dit) / allure;
    const parler = son && voix, etat = { dit: false, commence: false };
    let image, attente, paroles = [], t0 = performance.now();
    debut.current = t0;
    // La voix ne répond pas : on continue sans elle, au rythme de la lecture. Si elle revient, on l'attend de nouveau.
    const sansVoix = () => { if (!panne.current) t0 = performance.now(); panne.current = true; etat.commence = false; setMuette(true); };
    if (parler) {
      voix.cancel();
      // Un court délai : certains téléphones avalent une phrase lancée juste après un arrêt.
      attente = setTimeout(() => {
        const v = voixFrancaise();
        if (voix.getVoices().length && !v) return sansVoix();
        const va = p.morceaux && voixAnglaise(), manque = p.morceaux?.some((x) => x.en) && voix.getVoices().length > 0 && !va;
        setSansAnglais(!!manque);
        // Sans voix anglaise, la voix française ne lit pas les mots anglais : elle les dirait mal. L'élève les lit.
        const bouts = (p.morceaux ?? [{ t: p.dit }]).filter((x) => !(manque && x.en));
        if (!bouts.length) { panne.current = true; etat.commence = false; return; }
        paroles = bouts.map(({ en, t }) => {
          const parole = new SpeechSynthesisUtterance(t), lui = en ? va : v;
          if (lui) parole.voice = lui;
          parole.lang = en ? 'en-GB' : 'fr-FR'; parole.rate = (lent ? 0.72 : 0.95) * (en ? 0.9 : 1); parole.onerror = sansVoix;
          return parole;
        });
        paroles[0].onstart = () => { etat.commence = true; t0 = performance.now(); };
        // Une phrase finie bien trop vite n'a pas été dite.
        paroles.at(-1).onend = () => { if (etat.commence && performance.now() - t0 > lecture * 350 * (bouts.reduce((s, x) => s + x.t.length, 0) / p.dit.length)) { etat.dit = true; panne.current = false; setMuette(false); } else sansVoix(); };
        paroles.forEach((x) => voix.speak(x));
      }, 80);
    }
    const avancer = () => {
      const s = (performance.now() - t0) / 1000;
      // La main attend que la voix commence. Au bout de 7 secondes, elle écrit quand même.
      if (parler && !etat.commence && !panne.current) { if (s > 7) sansVoix(); image = requestAnimationFrame(avancer); return; }
      const ecrit = dessiner.current(calme ? 999 : s * allure);
      if ((etat.dit || s > (etat.commence ? lecture * 2.5 + 3 : lecture)) && (calme || s * allure > ecrit + 0.5)) { if (n + 1 < lecon.length) setN(n + 1); else { setFini(true); setJoue(false); } return; }
      image = requestAnimationFrame(avancer);
    };
    image = requestAnimationFrame(avancer);
    return () => { cancelAnimationFrame(image); clearTimeout(attente); for (const x of paroles) x.onend = x.onstart = x.onerror = null; voix?.cancel(); };
  }, [n, tour, joue, fini, lent, son, lecon, p]);

  useEffect(() => {
    const cacher = () => { if (document.hidden) setJoue(false); };
    // Dans un examen corrigé, un seul prof parle à la fois.
    const ceder = (e) => { if (e.detail !== feuille) setJoue(false); };
    document.addEventListener('visibilitychange', cacher); addEventListener('prof-parle', ceder);
    return () => { document.removeEventListener('visibilitychange', cacher); removeEventListener('prof-parle', ceder); };
  }, []);

  // Le cahier s'ouvre sous les boutons : on descend jusqu'à lui.
  useEffect(() => { feuille.current.closest('.prof').scrollIntoView({ block: 'start', behavior: sansMouvement() ? 'auto' : 'smooth' }); }, []);

  const aller = (i) => { setFini(false); setN(i); setTour(tour + 1); setJoue(true); };
  // Comme sur un lecteur : un appui reprend la phrase, un deuxième appui remonte à celle d'avant.
  const reculer = () => aller(!fini && performance.now() - debut.current < 1500 ? Math.max(0, n - 1) : n);
  return (
    <div className="prof">
      <div className="p-haut"><Html de="p" className="p-titre" texte={p.titre} /><button type="button" className="p-fermer" aria-label="Fermer le prof" onClick={fermer}><Icone nom="fermer" /></button></div>
      <div className="p-cahier">
        <svg viewBox="0 0 320 334" role="img" aria-label={`Le prof écrit la correction, page ${p.page} sur ${pages}`}>
          {Array.from({ length: Math.floor(333 / pas) }, (_, i) => <path key={i} className="p-ligne" d={`M0 ${(i + 1) * pas}H320`} />)}
          <path className="p-marge" d="M30 0V334" />
          <g ref={feuille} key={p.page} className="p-encre">{traits.map((t, k) => <Morceau key={k} t={t} />)}</g>
          <Main ref={main} />
        </svg>
        <i className="p-temps"><b style={{ width: `${(100 * (n + (fini ? 1 : 0))) / lecon.length}%` }} /></i>
      </div>
      <Html de="p" className="p-dit" texte={p.ecrit ?? p.dit} />
      {muette && son && <p className="p-muette">La voix française ne marche pas sur cet appareil. Lis les phrases sous la page.</p>}
      {sansAnglais && !muette && son && <p className="p-muette">Il n'y a pas de voix anglaise sur cet appareil. Lis toi-même les mots en anglais, à voix haute.</p>}
      <div className="p-lecteur" role="group" aria-label="Lecture du prof">
        <button type="button" aria-pressed={lent} aria-label="Plus lent" onClick={() => setLent(!lent)}><Icone nom="lent" /><small>Lent</small></button>
        <button type="button" aria-label="Répéter la phrase" onClick={reculer}><Icone nom="repeter" /><small>Répéter</small></button>
        <button type="button" className="p-jouer" aria-label={fini ? 'Revoir depuis le début' : joue ? 'Pause' : 'Reprendre'} onClick={() => (fini ? aller(0) : setJoue(!joue))}><Icone nom={fini ? 'revoir' : joue ? 'pause' : 'lecture'} /></button>
        <button type="button" aria-label="Phrase suivante" disabled={fini || n + 1 >= lecon.length} onClick={() => aller(n + 1)}><Icone nom="suivant" /><small>Suivant</small></button>
        <button type="button" aria-label={son ? 'Couper le son' : 'Remettre le son'} onClick={() => setSon(!son)}><Icone nom={son ? 'son' : 'muet'} /><small>{son ? 'Son' : 'Muet'}</small></button>
      </div>
    </div>
  );
}

// Le bouton qui appelle le prof, sous une correction.
// « direct » : la leçon commence tout de suite, sans deuxième appui.
export const avecProf = (id) => !!matiereDe(id);
export function AppelerProf({ id, ex, lire, direct = false, children }) {
  const lecon = useMemo(() => (avecProf(id) ? leconDe(id, ex, lire) : null), [id, ex, lire]);
  const [ouvert, setOuvert] = useState(direct);
  if (ouvert) return <Prof lecon={lecon} fermer={() => setOuvert(false)} />;
  return <>{lecon && <button type="button" className="principal p-ouvrir" onClick={() => setOuvert(true)}>Regarder le prof corriger</button>}{children}</>;
}
