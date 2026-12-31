import { useEffect, useState } from 'react';
import { ANIMES } from '../anime/index.js';
import { Scene } from '../composants/Anime.jsx';
import { retoucherFilm } from '../anime/retoucher.js';
import { GENS } from '../composants/Perso.jsx';

const sansVides = (x) => Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined && !(v && typeof v === 'object' && !Object.values(v).some((y) => y !== undefined && y !== null))));

// Les phrases du cours animé, image par image. Les dessins ne changent pas.
export default function Histoire({ id, r, changer }) {
  const [film, setFilm] = useState(null), [panne, setPanne] = useState(false);
  useEffect(() => { let la = true; ANIMES[id]().then((m) => la && setFilm(m.default), () => la && setPanne(true)); return () => { la = false; }; }, [id]);
  if (panne) return <p>Le cours animé n'est pas chargé. Vérifiez la connexion.</p>;
  if (!film) return <p role="status">Chargement…</p>;
  const vu = retoucherFilm(film, r);
  // Une phrase égale à l'origine n'est plus une modification. Vidée, elle laisse parler celle d'origine.
  const poser = (x) => changer(sansVides({ ...x, cache: x.cache || undefined }));
  const scene = (i, x) => poser({ ...r, scenes: sansVides({ ...r.scenes, [i]: sansVides({ ...r.scenes?.[i], ...x }) }) });
  const ligne = (label, avant, valeur, mettre) => <label className="p-ligne">{label}{valeur !== undefined && <em>Modifié</em>}<textarea rows={1} value={valeur ?? avant} onChange={(e) => mettre(e.target.value === avant ? undefined : e.target.value)} /></label>;
  return (
    <>
      <section className="a-carte"><label className="p-case"><input type="checkbox" checked={!r.cache} onChange={(e) => poser({ ...r, cache: !e.target.checked })} />Montrer le cours animé aux élèves</label><p>Vous changez ce que disent les personnages. Les dessins restent les mêmes : vérifiez que la phrase va toujours avec l'image. Si vous changez le cours à lire, changez aussi l'histoire.</p></section>
      <ol className="p-scenes">{film.scenes.map((s, i) => { const x = r.scenes?.[i] ?? {}; return (
        <li className="a-carte" key={i}>
          <Scene film={vu} n={i} />
          <div>
            {ligne(`Image ${i + 1}, ${GENS[s.qui]?.nom ?? 'l\'objet qui parle'}`, s.dit, x.dit, (dit) => scene(i, { dit }))}
            {s.q && <>
              {s.q.choix.map((c, k) => <div key={k}>{ligne(k === s.q.bon ? 'La bonne réponse' : 'Une mauvaise réponse', c, x.choix?.[k] ?? undefined, (t) => scene(i, { choix: s.q.choix.map((_, j) => (j === k ? t ?? null : x.choix?.[j] ?? null)) }))}</div>)}
              {ligne('Si c\'est juste', s.q.oui, x.oui, (oui) => scene(i, { oui }))}{ligne('Si c\'est faux', s.q.non, x.non, (non) => scene(i, { non }))}</>}
          </div>
        </li>); })}</ol>
      <section className="a-carte p-forme"><h2>Les images à retenir</h2>{film.retiens.map(([, t], i) => <div key={i}>{ligne(`Phrase ${i + 1}`, t, r.retiens?.[i], (v) => poser({ ...r, retiens: sansVides({ ...r.retiens, [i]: v }) }))}</div>)}</section>
    </>
  );
}
