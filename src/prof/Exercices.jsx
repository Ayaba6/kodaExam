import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { creer } from '../matieres/contenu.js';
import { apercu, pareil, rendre } from '../matieres/retouches.js';
import { MINIMUM as MIN } from '../matieres/liste.js';
import { tirage } from '../maths/nombres.js';
import { ecrite } from '../maths/verifier.js';
import { Champs, Etapes, Html } from '../composants/Maths.jsx';
import { demander } from '../lib/supabase.js';
import { erreurAdmin } from '../admin/commun.jsx';
import { Champ, Liste } from './Champ.jsx';

const nouveau = () => ({ id: `x${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, q: '', mots: '', s: ['', ''], choix: ['', '', '', ''] });
export const compter = (d, o) => { const a = d.ajouts?.length ?? 0; return o.exercices ? o.exercices.filter((_, i) => d.exercices?.[i] !== null).length + a : d.auto === false ? a : a ? `au hasard + ${a}` : 'au hasard'; };

// Ce qui manque à un exercice, dit simplement. Rien quand il est complet.
function manque(x) {
  if (!x.q.trim()) return 'la question est vide';
  if (x.s.some((t) => !t.trim())) return 'une ligne de l\'explication est vide';
  const l = (x.choix ?? x.reponses).map((t) => t.trim());
  if (l.some((t) => !t)) return x.choix ? 'un choix est vide' : 'une réponse acceptée est vide';
  if (x.choix && new Set(l).size < l.length) return 'deux choix sont pareils';
  return '';
}
export function fautes(d, o) {
  for (const [i, x] of Object.entries(d.exercices ?? {})) if (x && manque(x)) return `Exercice ${+i + 1} : ${manque(x)}.`;
  for (const [i, x] of (d.ajouts ?? []).entries()) if (manque(x)) return `Exercice ajouté ${i + 1} : ${manque(x)}.`;
  const n = compter(d, o);
  return typeof n === 'number' && n < MIN ? `Il faut au moins ${MIN} exercices par leçon.` : '';
}

export default function Exercices({ id, d, o, tables, mettre }) {
  const [ouvert, setOuvert] = useState(null), ajouts = d.ajouts ?? [], commun = { id, tables };
  const poser = (i, x) => { const n = { ...d.exercices }; if (x === undefined || pareil(x, o.exercices[i])) delete n[i]; else n[i] = x; mettre('exercices', n); };
  const ajouter = () => { const x = nouveau(); mettre('ajouts', [...ajouts, x]); setOuvert(x.id); };
  return (
    <>
      {o.exercices?.length === 0 ? null : o.exercices ? <section className="a-carte"><h2>Les exercices de la leçon</h2><p>La question est tirée au hasard dans cette liste.</p>
        <ul className="p-exos">{o.exercices.map((avant, i) => {
          const x = d.exercices?.[i], cache = x === null;
          return <Ligne key={i} {...commun} n={i + 1} x={x ?? avant} avant={i} etat={cache ? 'Caché' : x ? 'Modifié' : ''} ouvert={ouvert === i} ouvrir={() => setOuvert(ouvert === i ? null : i)} changer={(v) => poser(i, v)}
            boutons={cache ? <button type="button" onClick={() => poser(i)}>Remettre</button> : <>{x && <button type="button" onClick={() => poser(i)}>Texte d'origine</button>}<button type="button" onClick={() => { poser(i, null); setOuvert(null); }}>Cacher</button></>} />;
        })}</ul></section>
        : <section className="a-carte"><h2>Exercices tirés au hasard</h2>
          <p>Ici, l'appli invente les nombres : l'élève a un nouvel exercice à chaque fois, avec sa correction. Leur texte ne se modifie pas un par un. Vous pouvez ajouter les vôtres, qui sortiront avec eux.</p>
          <Hasard id={id} />
          {ajouts.length > 0 && <label className="p-case"><input type="checkbox" checked={d.auto === false} onChange={(e) => mettre('auto', e.target.checked ? false : undefined)} />N'utiliser que mes exercices (il en faut au moins {MIN})</label>}</section>}
      <section className="a-carte"><h2>{o.exercices?.length === 0 ? 'Les exercices de la leçon' : 'Exercices ajoutés'}</h2>{!ajouts.length && <p>Aucun pour le moment.{o.exercices?.length === 0 && ` Il en faut au moins ${MIN}.`}</p>}
        <ul className="p-exos">{ajouts.map((x, i) => <Ligne key={x.id} {...commun} n={i + 1} x={x} etat="Ajouté" ouvert={ouvert === x.id} ouvrir={() => setOuvert(ouvert === x.id ? null : x.id)} changer={(v) => mettre('ajouts', ajouts.map((y) => (y.id === x.id ? { ...v, id: x.id } : y)))}
          boutons={<button type="button" onClick={() => { const l = ajouts.filter((y) => y.id !== x.id); mettre('ajouts', l); if (!l.length) mettre('auto'); }}>Enlever</button>} />)}</ul>
        <button type="button" className="principal" onClick={ajouter}>Ajouter un exercice</button></section>
    </>
  );
}

function Ligne({ id, tables, n, x, avant, etat, ouvert, ouvrir, changer, boutons }) {
  return (
    <li data-etat={etat || undefined}>
      <div className="p-exo"><b>{n}</b><Html de="div" texte={x.q.trim() ? rendre(id, x.q, tables) : 'Nouvelle question'} />{etat && <em>{etat}</em>}</div>
      <div className="rang">{etat !== 'Caché' && <button type="button" aria-expanded={ouvert} onClick={ouvrir}>{ouvert ? 'Fermer' : 'Modifier'}</button>}{boutons}</div>
      {ouvert && etat !== 'Caché' && <Formulaire id={id} tables={tables} x={x} avant={avant} changer={changer} />}
    </li>
  );
}

function Formulaire({ id, tables, x, avant, changer }) {
  const mettre = (k, v) => changer({ ...x, [k]: v }), commun = { id, tables }, souci = manque(x);
  const ecrit = !!x.reponses;
  // La bonne réponse passe d'un genre à l'autre ; le reste est à écrire.
  const genre = (e) => { const { choix, reponses, ...y } = x; if (e !== ecrit) changer(e ? { ...y, reponses: [choix[0]] } : { ...y, choix: [reponses[0], '', '', ''] }); };
  const vu = useMemo(() => { if (souci) return null; try { return apercu(id, x, tables, avant === undefined ? undefined : premier(id, avant, tables), tirage(5)[0]); } catch { return null; } }, [x, souci]);
  return (
    <div className="p-forme p-edite">
      <Champ {...commun} label="La question" valeur={x.q} changer={(v) => mettre('q', v)} />
      <div className="k-filtres" role="group" aria-label="Genre de réponse"><button type="button" aria-pressed={!ecrit} onClick={() => genre(false)}>Choisir une réponse</button><button type="button" aria-pressed={ecrit} onClick={() => genre(true)}>Écrire la réponse</button></div>
      {ecrit ? <Liste {...commun} titre="Réponses acceptées" aide="Écrivez toutes les formes justes, la meilleure en premier. Les majuscules et le point final ne comptent pas." mot="Réponse" ajouter="Accepter une autre réponse" valeurs={x.reponses} changer={(v) => mettre('reponses', v)} />
        : <><Champ {...commun} label="La bonne réponse" valeur={x.choix[0]} changer={(v) => mettre('choix', [v, ...x.choix.slice(1)])} />
          <Liste {...commun} titre="Les mauvaises réponses" aide="L'ordre est mélangé pour l'élève." mot="Mauvaise réponse" ajouter="Ajouter une mauvaise réponse" max={5} valeurs={x.choix.slice(1)} changer={(v) => mettre('choix', [x.choix[0], ...v])} /></>}
      <Liste {...commun} titre="L'explication, étape par étape" aide="La dernière ligne est la conclusion." mot="Étape" ajouter="Ajouter une étape" max={8} valeurs={x.s} changer={(v) => mettre('s', v)} />
      <Champ {...commun} label="Mots importants de la question (facultatif)" valeur={x.mots ?? ''} changer={(v) => mettre('mots', v)} />
      <div className="p-vu"><small>{vu ? 'L\'élève verra' : `Il manque encore quelque chose : ${souci || 'relisez l\'exercice'}.`}</small>{vu && <Correction ex={vu} />}</div>
    </div>
  );
}
// L'exercice d'origine garde son dessin et sa place dans la méthode.
const premier = (id, i, { CONTENU }) => CONTENU[id].g.origine?.[i] ?? CONTENU[id].g.liste?.[i];

export const Correction = ({ ex }) => <><Html de="div" className="enonce" texte={ex.question ?? ex.q} />{!ex.trace && <Champs ex={ex} valeurs={ex.v.map(ecrite)} bloque changer={() => {}} />}<Etapes etapes={ex.s} /></>;

// Un exemple tiré au hasard, avec sa correction, et une remarque pour l'administrateur.
function Hasard({ id }) {
  const signale = +useSearchParams()[0].get('exemple'), [graine, setGraine] = useState(Number.isSafeInteger(signale) && signale > 0 ? signale : 1), [texte, setTexte] = useState(''), [message, setMessage] = useState(''), ex = useMemo(() => creer(id, graine), [id, graine]);
  async function envoyer(e) {
    e.preventDefault();
    if (!texte.trim()) return;
    const { error } = await demander((b) => b.rpc('signaler', { p_lieu: id, p_graine: graine, p_detail: 'Exemple au hasard', p_texte: texte }));
    setMessage(error ? erreurAdmin(error) : 'Remarque envoyée à l\'administrateur.');
    if (!error) setTexte('');
  }
  return (
    <div className="p-vu"><Correction ex={ex} />
      <button type="button" onClick={() => { setGraine(Math.floor(Math.random() * 2 ** 31)); setMessage(''); }}>Voir un autre exemple</button>
      <form className="p-forme" onSubmit={envoyer}><label className="p-ligne">Une erreur dans cet exemple ?<textarea rows={1} maxLength={1000} value={texte} onChange={(e) => setTexte(e.target.value)} /></label><button disabled={!texte.trim()}>La signaler</button><p className="message" role="status">{message}</p></form></div>
  );
}
