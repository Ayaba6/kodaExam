import { useEffect, useMemo, useRef, useState } from 'react';
import { ANIMES, places } from '../anime/index.js';
import { DECORS } from '../anime/outils.js';
import { matiereDe } from '../matieres/liste.js';
import { retoucheDe } from '../matieres/lots.js';
import { retoucherFilm } from '../anime/retoucher.js';
import { lectureDe, parler, voixDe } from '../lib/parler.js';
import Icone from './Icone.jsx';
import Perso, { GENS, Visage } from './Perso.jsx';

// Ni un « ! » seul au début d'une ligne, ni une égalité coupée en deux.
const colle = (t) => t.replace(/ (?=[!?:;»…=×+])|(?<=[«=×+]) /g, '\u00a0');
const svg = (h) => ({ __html: h });
export const duree = ({ scenes }) => Math.max(1, Math.round(scenes.reduce((s, x) => s + lectureDe(x.dit) + 0.6 + (x.q ? 8 : 0), 0) / 60));

// Le cours animé d'un chapitre : une petite histoire, avec des personnages, une voix, et des questions.
export default function Anime({ id, continuer, lire }) {
  const [film, setFilm] = useState(null), [panne, setPanne] = useState(false), [ouvert, setOuvert] = useState(false);
  useEffect(() => { let la = true; Promise.all([ANIMES[id](), voixDe(matiereDe(id).id)]).then(([m, dire]) => la && setFilm({ ...retoucherFilm(m.default, retoucheDe(id)?.anime), dire: m.default.aDire && dire }), () => la && setPanne(true)); return () => { la = false; }; }, [id]);
  if (panne) return <p className="message non"><span>Le cours animé n'est pas chargé. Vérifie ta connexion, ou lis le cours.</span></p>;
  if (!film) return <p>Chargement…</p>;
  return ouvert ? <Histoire film={film} continuer={continuer} lire={lire} /> : (
    <button type="button" className="a-affiche" onClick={() => setOuvert(true)}>
      <Scene film={film} n={0} />
      <span className="a-lancer"><Icone nom="lecture" /></span>
      <span className="a-invite">Regarder l'histoire<small>{duree(film)} min, avec le son</small></span>
    </button>
  );
}

// La scène n : le décor, les objets, puis les personnages. Tout glisse d'une place à l'autre.
export function Scene({ film, n, dit = film.scenes[n], parle, fete }) {
  const ou = useMemo(() => places(film, n), [film, n]), s = film.scenes[n];
  const decor = film.scenes.slice(0, n + 1).findLast((x) => x.decor).decor;
  const noms = Object.keys(ou), poser = ({ x, y, e, la }) => ({ transform: `translate(${x}px, ${y}px) scale(${la ? e : e * 0.4})`, opacity: la ? 1 : 0 });
  const air = (nom) => (dit.qui === nom ? [dit.humeur, dit.pose ?? 'explique'] : s.autres?.[nom] ?? []);
  return (
    <svg className="a-scene" viewBox="0 0 320 210" aria-hidden="true">
      <g key={decor} className="a-decor" dangerouslySetInnerHTML={svg(`${film.decors?.[decor] ?? DECORS[decor]}${film.aDire && decor !== 'tableau' ? '<rect width="320" height="210" fill="#fff" opacity=".42"/>' : ''}`)} />
      {noms.filter((x) => !GENS[x]).map((x) => {
        const o = film.objets[x], v = o.visage;
        return <g key={x} className="a-place" style={poser(ou[x])}><g className={`${o.effet ? `a-${o.effet}` : ''} ${s.remue === x ? 'a-remue' : ''} ${dit.qui === x && parle ? 'a-cause' : ''}`}>
          <g dangerouslySetInnerHTML={svg(o.svg)} />{v?.[2] > 0 && <g transform={`translate(${v[0]} ${v[1]}) scale(${v[2]})`}><Visage humeur={air(x)[0]} parle={dit.qui === x && parle} /></g>}</g></g>;
      })}
      {noms.filter((x) => GENS[x]).map((x) => <g key={x} className="a-place" style={poser(ou[x])}><g className={dit.qui === x && parle ? 'a-cause' : ''}><Perso qui={x} humeur={air(x)[0]} pose={air(x)[1]} parle={dit.qui === x && parle} /></g></g>)}
      {fete && Array.from({ length: 22 }, (_, i) => <rect key={i} className="a-confetti" x={8 + ((i * 53) % 304)} y="-10" width="6" height="9" rx="1.5" fill={['#ffc933', '#d7263d', '#3cb46b', '#2545e0', '#7a35c9'][i % 5]} style={{ animationDelay: `${(i % 7) * 0.09}s` }} />)}
    </svg>
  );
}

function Histoire({ film, continuer, lire }) {
  const { scenes, objets } = film;
  const [n, setN] = useState(0), [tour, setTour] = useState(0), [joue, setJoue] = useState(true), [parle, setParle] = useState(false);
  const [lent, setLent] = useState(false), [son, setSon] = useState(true), [muette, setMuette] = useState(false);
  // La question de la scène : null avant, puis « attend », « non » ou « oui ».
  const [rep, setRep] = useState(null), [faux, setFaux] = useState([]), [fin, setFin] = useState(false);
  const boite = useRef(null), s = scenes[n], bout = n === scenes.length - 1;
  const mot = rep === 'oui' ? { ...s, dit: s.q.oui, voix: s.q.ouiVoix, humeur: 'rit', pose: 'bravo' } : rep === 'non' ? { ...s, dit: s.q.non, voix: s.q.nonVoix, humeur: 'pense', pose: 'explique' } : s;
  const nomme = GENS[mot.qui] ?? objets[mot.qui], ici = places(film, n)[mot.qui];

  const aller = (i) => { setRep(null); setFaux([]); setFin(false); setN(i); setTour((x) => x + 1); setJoue(true); };
  useEffect(() => {
    if (!joue || fin || rep === 'attend') return undefined;
    let suite;
    setParle(true);
    dispatchEvent(new CustomEvent('prof-parle', { detail: boite }));
    const arreter = parler(mot.voix ?? (film.dire ? film.dire(mot.dit) : null) ?? mot.dit, { ton: nomme.ton, lent, son, muet: setMuette, fini: () => {
      setParle(false);
      if (s.q && rep !== 'oui') { setRep('attend'); return; }
      suite = setTimeout(() => { if (bout) { setFin(true); return; } setRep(null); setFaux([]); setN(n + 1); }, rep === 'oui' ? 900 : 550);
    } });
    return () => { arreter(); clearTimeout(suite); setParle(false); };
  }, [n, tour, joue, lent, son, rep, fin]);
  useEffect(() => {
    const cacher = () => { if (document.hidden) setJoue(false); }, ceder = (e) => { if (e.detail !== boite) setJoue(false); };
    document.addEventListener('visibilitychange', cacher); addEventListener('prof-parle', ceder);
    boite.current.scrollIntoView({ block: 'start' });
    return () => { document.removeEventListener('visibilitychange', cacher); removeEventListener('prof-parle', ceder); };
  }, []);

  const repondre = (i) => { setJoue(true); if (i === s.q.bon) setRep('oui'); else { setFaux([...faux, i]); setRep('non'); } };
  const demande = s.q && (rep === 'attend' || rep === 'non');
  return (
    <div className="a-histoire" ref={boite}>
      <div className="a-pas" role="img" aria-label={`Image ${n + 1} sur ${scenes.length}`}>{scenes.map((x, i) => <i key={i} className={i < n || fin ? 'vu' : i === n ? 'ici' : ''} data-q={x.q ? '' : undefined} />)}</div>
      {fin ? (
        <div className="a-fin">
          <h2>Retiens 3 images</h2>
          <ul>{film.retiens.map(([o, t, r = 50], i) => <li key={o} style={{ '--i': i }}><svg viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} aria-hidden="true"><g dangerouslySetInnerHTML={svg(objets[o].svg)} />{objets[o].visage?.[2] > 0 && <g transform={`translate(${objets[o].visage[0]} ${objets[o].visage[1]}) scale(${objets[o].visage[2]})`}><Visage /></g>}</svg><p>{colle(t)}</p></li>)}</ul>
          <button type="button" className="principal" onClick={continuer}>Faire les exercices</button>
          <div className="rang"><button type="button" onClick={() => aller(0)}><Icone nom="revoir" />Revoir</button><button type="button" onClick={lire}>Lire le cours</button></div>
        </div>
      ) : <>
        <div className="a-bulle" style={{ '--x': `${Math.min(92, Math.max(8, ((ici?.x ?? 160) / 320) * 100))}%` }} aria-live="polite"><p key={`${n}${rep === 'oui' || rep === 'non' ? rep : ''}`}>{colle(mot.dit)}</p></div>
        <Scene film={film} n={n} dit={mot} parle={parle} fete={rep === 'oui'} />
        {demande
          ? <div className="a-choix">{s.q.choix.map((c, i) => <button type="button" key={c} disabled={faux.includes(i)} onClick={() => repondre(i)}>{c}</button>)}</div>
          : <div className="p-lecteur" role="group" aria-label="Lecture de l'histoire">
            <button type="button" aria-pressed={lent} aria-label="Plus lent" onClick={() => setLent(!lent)}><Icone nom="lent" /><small>Lent</small></button>
            <button type="button" aria-label="Image d'avant" onClick={() => aller(Math.max(0, n - 1))}><Icone nom="repeter" /><small>Retour</small></button>
            <button type="button" className="p-jouer" aria-label={joue ? 'Pause' : 'Reprendre'} onClick={() => setJoue(!joue)}><Icone nom={joue ? 'pause' : 'lecture'} /></button>
            <button type="button" aria-label="Image suivante" onClick={() => (s.q && rep !== 'oui' ? (setRep('attend'), setParle(false)) : bout ? setFin(true) : aller(n + 1))}><Icone nom="suivant" /><small>Suivant</small></button>
            <button type="button" aria-label={son ? 'Couper le son' : 'Remettre le son'} onClick={() => setSon(!son)}><Icone nom={son ? 'son' : 'muet'} /><small>{son ? 'Son' : 'Muet'}</small></button>
          </div>}
        {muette && son && <p className="p-muette">Une voix manque sur ce téléphone. Lis les bulles.</p>}
      </>}
    </div>
  );
}
