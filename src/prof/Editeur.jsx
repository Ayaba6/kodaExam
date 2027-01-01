import { Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { matiereDe, MINIMUM, NOMS, NOUVELLES, prete } from '../matieres/liste.js';
import { ASTUCES, CONTENU } from '../matieres/lots.js';
import { METHODES } from '../matieres/methodes.js';
import { pareil, source } from '../matieres/retouches.js';
import { ANIMES } from '../anime/index.js';
import { useLot } from '../lib/lot.js';
import { ecrire, lire } from '../lib/journal.js';
import { demander } from '../lib/supabase.js';
import { poserIci } from '../lib/retouches.js';
import { date, erreurAdmin, Souci, useBase } from '../admin/commun.jsx';
import Icone from '../composants/Icone.jsx';
import { Champ, Liste } from './Champ.jsx';
import { Titre } from './Cours.jsx';
import Exercices, { compter, fautes } from './Exercices.jsx';
import Histoire from './Histoire.jsx';
import { Relu } from './Suivi.jsx';
import { ranger } from './publier.js';
import { retirer } from './rangement.js';

const tables = { CONTENU, METHODES, ASTUCES };
const vide = (x) => x === undefined || x === null || (typeof x === 'object' && !Object.keys(x).length);

export default function Editeur(props) {
  return <Suspense fallback={<p role="status">Chargement…</p>}><Charger {...props} /></Suspense>;
}
function Charger({ id, m }) {
  useLot(m.id);
  const { data, erreur, relire } = useBase('prof_lecon', { p_cle: id });
  if (!data) return <><Link className="a-retour" to="/professeur/cours">Tous les cours</Link>{erreur ? <Souci erreur={erreur} relire={relire} /> : <p role="status">Chargement…</p>}</>;
  return <Lecon id={id} m={m} data={data} relire={relire} />;
}

// Une leçon à corriger. Le travail en cours reste sur l'appareil tant qu'il n'est pas publié : une coupure ne le perd pas.
function Lecon({ id, m, data, relire }) {
  const cle = `kodaexam-brouillon-${id}`, o = useMemo(() => source(id, tables), [id]), [, refaire] = useState(0);
  const [garde] = useState(() => lire(cle, null)), [d, setD] = useState(garde?.d ?? data.donnees), [base, setBase] = useState(garde?.version ?? data.version);
  const exemple = useSearchParams()[0].has('exemple'), suivi = useBase('prof_suivi', { p_matiere: m.id }), [onglet, setOnglet] = useState(exemple ? 'exos' : 'cours'), [message, setMessage] = useState(null), [occupe, setOccupe] = useState(false);
  const neuve = !!NOUVELLES[id], publiee = !neuve || prete(data.donnees), exos = d.ajouts?.length ?? 0, manque = neuve && [[d.idee?.trim(), 'l\'idée'], [d.regles?.some((x) => x.trim()), 'une règle à savoir'], [exos >= MINIMUM, `${MINIMUM} exercices (${exos} pour le moment)`]].filter(([ok]) => !ok).map(([, t]) => t);
  const change = !pareil(d, data.donnees), retard = change && base !== data.version;
  useEffect(() => { ecrire(cle, change ? { d, version: base } : null); }, [d, base, change]);
  // On ne garde que ce qui diffère du cours d'origine.
  const mettre = (k, v, origine) => { setMessage(null); setD((x) => { const n = { ...x }; if (vide(v) || (origine !== undefined && pareil(v, origine))) delete n[k]; else n[k] = v; return n; }); };
  const commun = { id, tables }, ici = (k) => ({ ...commun, change: !neuve && d[k] !== undefined, origine: neuve ? undefined : o[k], changer: (v) => mettre(k, v, o[k]) });
  const methodes = d.methodes ?? o.methodes, methode = (i, f) => mettre('methodes', methodes.map((x, k) => (k === i ? f(x) : x)), o.methodes);

  async function publier() {
    const souci = [manque?.length > 0 && `Il manque encore : ${manque.join(', ')}.`, d.idee !== undefined && !d.idee.trim() && 'L\'idée est vide.', ...['regles', 'pieges'].map((k) => d[k]?.some((x) => !x.trim()) && 'Une ligne du cours est vide : remplissez-la ou enlevez-la.'), d.methodes?.some((x) => !x.quand.trim() || x.etapes.some((e) => !e.trim())) && 'Une étape de la méthode est vide.', fautes(d, o)].find(Boolean);
    if (souci) { setMessage({ non: true, t: souci }); return; }
    setOccupe(true); setMessage(null);
    const { data: version, error } = await demander((b) => b.rpc('prof_enregistrer', { p_cle: id, p_donnees: d, p_version: base }));
    setOccupe(false);
    if (error) { setMessage({ non: true, t: erreurAdmin(error) }); if (error.message === 'modifie_entretemps') relire(); return; }
    poserIci(id, d); setBase(version); suivi.relire(); setMessage({ t: neuve && !publiee ? 'Publié. La leçon est maintenant dans le parcours des élèves.' : 'Publié. Les élèves le verront à leur prochaine ouverture de l\'appli avec du réseau.' }); relire();
  }
  const ONGLETS = [['cours', 'Cours à lire'], ['anime', 'Cours animé'], ['exos', `Exercices (${compter(d, o)})`], ['avant', 'Versions']];
  return (
    <>
      <Link className="a-retour" to="/professeur/cours">Tous les cours</Link>
      <Titre grand m={m} genre="lecons" cle={id} t={NOMS[id]} sur={m.nom} fait={() => refaire((x) => x + 1)} />
      <p className="p-liens">{publiee && !NOUVELLES[id]?.retire && <Link to={`/chapitre/${id}`}>Voir la leçon comme un élève</Link>} <Link className="p-photo" to={`/professeur/photos?lieu=lecon:${id}`}><Icone nom="photo" />Envoyer des photos</Link></p>
      {neuve && !publiee && <p className="p-info"><strong>Nouvelle leçon : les élèves ne la voient pas encore.</strong><br />{manque.length ? `Il manque : ${manque.join(', ')}.` : 'Tout y est. Appuyez sur Publier.'}</p>}
      {suivi.data && publiee && <Relu cle={id} suivi={suivi.data} relire={suivi.relire} attend={change} />}
      {retard && <p className="p-info">Cette leçon a changé pendant votre travail. <button type="button" onClick={() => { setD(data.donnees); setBase(data.version); }}>Prendre la dernière version</button> <button type="button" onClick={() => setBase(data.version)}>Garder la mienne</button></p>}
      <div className="k-filtres" role="group" aria-label="Partie de la leçon">{ONGLETS.filter(([k]) => k !== 'anime' || ANIMES[id]).map(([k, t]) => <button key={k} aria-pressed={onglet === k} onClick={() => setOnglet(k)}>{t}</button>)}</div>
      {onglet === 'cours' && <div className="p-forme">
        <section className="a-carte"><Champ label="L'idée" valeur={d.idee ?? o.idee} {...ici('idee')} /><p>{neuve ? 'Ce que l\'élève doit comprendre, en une ou deux phrases simples.' : 'Si la leçon commence par un dessin à toucher, cette phrase s\'affiche après le dessin.'}</p></section>
        <section className="a-carte"><Liste titre="À savoir par cœur" mot="Règle" ajouter="Ajouter une règle" valeurs={d.regles ?? (neuve ? [''] : o.regles)} {...ici('regles')} /></section>
        <section className="a-carte"><h2>La méthode</h2><p>{neuve ? 'Les étapes que l\'élève suit à chaque fois, dans le même ordre.' : 'Le nombre d\'étapes est fixe : les corrections les suivent une par une.'}</p>
          {methodes.map((x, i) => <fieldset className="p-liste" key={i}><legend>Méthode {i + 1}</legend>
            <label className="p-ligne">Quand l'utiliser<input value={x.quand} onChange={(e) => methode(i, (y) => ({ ...y, quand: e.target.value }))} /></label>
            {neuve ? <Liste {...commun} titre="Les étapes" mot="Étape" ajouter="Ajouter une étape" min={2} max={8} valeurs={x.etapes} changer={(l) => methode(i, (y) => ({ ...y, etapes: l }))} /> : <ol>{x.etapes.map((e, j) => <li key={j}><Champ {...commun} nom={`Étape ${j + 1}`} valeur={e} changer={(t) => methode(i, (y) => ({ ...y, etapes: y.etapes.map((z, k) => (k === j ? t : z)) }))} /></li>)}</ol>}</fieldset>)}
          {d.methodes && !neuve && <button type="button" onClick={() => mettre('methodes')}>Texte d'origine</button>}</section>
        <section className="a-carte"><Champ label={neuve ? 'L\'astuce (facultatif)' : 'L\'astuce'} valeur={d.astuce ?? o.astuce} {...ici('astuce')} /><p>C'est aussi le premier indice des exercices : elle ne doit pas donner la réponse.</p></section>
        <section className="a-carte"><Liste titre={neuve ? 'Les pièges (facultatif)' : 'Les pièges'} min={neuve ? 0 : 1} mot="Piège" ajouter="Ajouter un piège" valeurs={d.pieges ?? o.pieges} {...ici('pieges')} /></section>
      </div>}
      {onglet === 'anime' && <Histoire id={id} r={d.anime ?? {}} changer={(v) => mettre('anime', v)} />}
      {onglet === 'exos' && <Exercices id={id} m={m} d={d} o={o} tables={tables} mettre={mettre} />}
      {onglet === 'avant' && <Versions neuve={neuve} id={id} data={data} reprendre={(x) => { setD(x); setBase(data.version); setMessage({ t: 'Version reprise. Vérifiez-la, puis publiez.' }); }} origine={!vide(d)} />}
      {neuve && !NOUVELLES[id].retire && <Retirer id={id} m={m} />}
      <div className="p-publier" data-change={change || undefined}>
        <p className={message?.non ? 'non' : ''} role="status">{message?.t ?? (change ? 'Modifications pas encore publiées.' : vide(d) ? (neuve ? 'Rien d\'écrit pour le moment.' : 'Cours d\'origine.') : 'Tout est publié.')}</p>
        {change && <button type="button" onClick={() => { setD(data.donnees); setBase(data.version); setMessage(null); }}>Abandonner</button>}
        <button type="button" className="principal" disabled={!change || occupe || retard} onClick={publier}>Publier</button>
      </div>
    </>
  );
}

// Retirer une leçon ajoutée : les élèves ne la voient plus, mais leur travail et le cours restent.
function Retirer({ id, m }) {
  const [sur, setSur] = useState(false), [souci, setSouci] = useState(''), [occupe, setOccupe] = useState(false), aller = useNavigate();
  async function faire() {
    setOccupe(true);
    const error = await ranger(m, (d) => retirer(d, id));
    if (error) { setSouci(erreurAdmin(error)); setOccupe(false); } else aller('/professeur/cours');
  }
  if (!sur) return <p className="p-retirer"><button type="button" onClick={() => setSur(true)}><Icone nom="corbeille" />Retirer cette leçon</button></p>;
  return <div className="p-info p-retirer" role="group" aria-label="Retirer cette leçon"><p><strong>Retirer cette leçon ?</strong> Les élèves ne la verront plus. Vous pourrez la remettre.</p><button type="button" disabled={occupe} onClick={faire}>Oui, retirer</button> <button type="button" onClick={() => setSur(false)}>Non</button><p className="message non" role="status">{souci}</p></div>;
}

function Versions({ neuve, id, data, reprendre, origine }) {
  const [erreur, setErreur] = useState('');
  async function prendre(v) {
    const { data: x, error } = await demander((b) => b.rpc('prof_version', { p_cle: id, p_version: v }));
    if (error) setErreur(erreurAdmin(error)); else reprendre(x ?? {});
  }
  return (
    <section className="a-carte"><h2>Versions publiées</h2><p>Rien n'est perdu : reprenez une ancienne version, puis publiez-la.</p>
      <ul className="a-ouvertes">
        {data.versions.map((v) => <li key={v.version}><span><strong>Version {v.version}{v.version === data.version && ', en ligne'}</strong>{date(v.cree_le)}, {v.auteur ?? 'compte supprimé'}{v.vide && ', retour au cours d\'origine'}</span>{v.version !== data.version && <button type="button" onClick={() => prendre(v.version)}>Reprendre</button>}</li>)}
        {!neuve && <li><span><strong>Cours d'origine</strong>Celui de KodaExam, sans aucun changement</span>{origine && <button type="button" onClick={() => reprendre({})}>Reprendre</button>}</li>}
      </ul>
      <p className="message non" role="status">{erreur}</p></section>
  );
}
