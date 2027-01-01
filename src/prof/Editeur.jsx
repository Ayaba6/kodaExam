import { Suspense, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { matiereDe, NOMS } from '../matieres/liste.js';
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
  const [onglet, setOnglet] = useState('cours'), [message, setMessage] = useState(null), [occupe, setOccupe] = useState(false);
  const change = !pareil(d, data.donnees), retard = change && base !== data.version;
  useEffect(() => { ecrire(cle, change ? { d, version: base } : null); }, [d, base, change]);
  // On ne garde que ce qui diffère du cours d'origine.
  const mettre = (k, v, origine) => { setMessage(null); setD((x) => { const n = { ...x }; if (vide(v) || (origine !== undefined && pareil(v, origine))) delete n[k]; else n[k] = v; return n; }); };
  const commun = { id, tables }, ici = (k) => ({ ...commun, change: d[k] !== undefined, origine: o[k], changer: (v) => mettre(k, v, o[k]) });
  const methodes = d.methodes ?? o.methodes, methode = (i, f) => mettre('methodes', methodes.map((x, k) => (k === i ? f(x) : x)), o.methodes);

  async function publier() {
    const souci = [d.idee !== undefined && !d.idee.trim() && 'L\'idée est vide.', ...['regles', 'pieges'].map((k) => d[k]?.some((x) => !x.trim()) && 'Une ligne du cours est vide : remplissez-la ou enlevez-la.'), d.methodes?.some((x) => !x.quand.trim() || x.etapes.some((e) => !e.trim())) && 'Une étape de la méthode est vide.', fautes(d, o)].find(Boolean);
    if (souci) { setMessage({ non: true, t: souci }); return; }
    setOccupe(true); setMessage(null);
    const { data: version, error } = await demander((b) => b.rpc('prof_enregistrer', { p_cle: id, p_donnees: d, p_version: base }));
    setOccupe(false);
    if (error) { setMessage({ non: true, t: erreurAdmin(error) }); if (error.message === 'modifie_entretemps') relire(); return; }
    poserIci(id, d); setBase(version); setMessage({ t: 'Publié. Les élèves le verront à leur prochaine ouverture de l\'appli avec du réseau.' }); relire();
  }
  const ONGLETS = [['cours', 'Cours à lire'], ['anime', 'Cours animé'], ['exos', `Exercices (${compter(d, o)})`], ['avant', 'Versions']];
  return (
    <>
      <Link className="a-retour" to="/professeur/cours">Tous les cours</Link>
      <Titre grand m={m} genre="lecons" cle={id} t={NOMS[id]} sur={m.nom} fait={() => refaire((x) => x + 1)} />
      <p className="p-liens"><Link to={`/chapitre/${id}`}>Voir la leçon comme un élève</Link> <Link className="p-photo" to={`/professeur/photos?lieu=lecon:${id}`}><Icone nom="photo" />Envoyer des photos</Link></p>
      {retard && <p className="p-info">Cette leçon a changé pendant votre travail. <button type="button" onClick={() => { setD(data.donnees); setBase(data.version); }}>Prendre la dernière version</button> <button type="button" onClick={() => setBase(data.version)}>Garder la mienne</button></p>}
      <div className="k-filtres" role="group" aria-label="Partie de la leçon">{ONGLETS.filter(([k]) => k !== 'anime' || ANIMES[id]).map(([k, t]) => <button key={k} aria-pressed={onglet === k} onClick={() => setOnglet(k)}>{t}</button>)}</div>
      {onglet === 'cours' && <div className="p-forme">
        <section className="a-carte"><Champ label="L'idée" valeur={d.idee ?? o.idee} {...ici('idee')} /><p>Si la leçon commence par un dessin à toucher, cette phrase s'affiche après le dessin.</p></section>
        <section className="a-carte"><Liste titre="À savoir par cœur" mot="Règle" ajouter="Ajouter une règle" valeurs={d.regles ?? o.regles} {...ici('regles')} /></section>
        <section className="a-carte"><h2>La méthode</h2><p>Le nombre d'étapes est fixe : les corrections les suivent une par une.</p>
          {methodes.map((x, i) => <fieldset className="p-liste" key={i}><legend>Méthode {i + 1}</legend>
            <label className="p-ligne">Quand l'utiliser<input value={x.quand} onChange={(e) => methode(i, (y) => ({ ...y, quand: e.target.value }))} /></label>
            <ol>{x.etapes.map((e, j) => <li key={j}><Champ {...commun} nom={`Étape ${j + 1}`} valeur={e} changer={(t) => methode(i, (y) => ({ ...y, etapes: y.etapes.map((z, k) => (k === j ? t : z)) }))} /></li>)}</ol></fieldset>)}
          {d.methodes && <button type="button" onClick={() => mettre('methodes')}>Texte d'origine</button>}</section>
        <section className="a-carte"><Champ label="L'astuce" valeur={d.astuce ?? o.astuce} {...ici('astuce')} /><p>C'est aussi le premier indice des exercices : elle ne doit pas donner la réponse.</p></section>
        <section className="a-carte"><Liste titre="Les pièges" mot="Piège" ajouter="Ajouter un piège" valeurs={d.pieges ?? o.pieges} {...ici('pieges')} /></section>
      </div>}
      {onglet === 'anime' && <Histoire id={id} r={d.anime ?? {}} changer={(v) => mettre('anime', v)} />}
      {onglet === 'exos' && <Exercices id={id} m={m} d={d} o={o} tables={tables} mettre={mettre} />}
      {onglet === 'avant' && <Versions id={id} data={data} reprendre={(x) => { setD(x); setBase(data.version); setMessage({ t: 'Version reprise. Vérifiez-la, puis publiez.' }); }} origine={!vide(d)} />}
      <div className="p-publier" data-change={change || undefined}>
        <p className={message?.non ? 'non' : ''} role="status">{message?.t ?? (change ? 'Modifications pas encore publiées.' : vide(d) ? 'Cours d\'origine.' : 'Tout est publié.')}</p>
        {change && <button type="button" onClick={() => { setD(data.donnees); setBase(data.version); setMessage(null); }}>Abandonner</button>}
        <button type="button" className="principal" disabled={!change || occupe || retard} onClick={publier}>Publier</button>
      </div>
    </>
  );
}

function Versions({ id, data, reprendre, origine }) {
  const [erreur, setErreur] = useState('');
  async function prendre(v) {
    const { data: x, error } = await demander((b) => b.rpc('prof_version', { p_cle: id, p_version: v }));
    if (error) setErreur(erreurAdmin(error)); else reprendre(x ?? {});
  }
  return (
    <section className="a-carte"><h2>Versions publiées</h2><p>Rien n'est perdu : reprenez une ancienne version, puis publiez-la.</p>
      <ul className="a-ouvertes">
        {data.versions.map((v) => <li key={v.version}><span><strong>Version {v.version}{v.version === data.version && ', en ligne'}</strong>{date(v.cree_le)}, {v.auteur ?? 'compte supprimé'}{v.vide && ', retour au cours d\'origine'}</span>{v.version !== data.version && <button type="button" onClick={() => prendre(v.version)}>Reprendre</button>}</li>)}
        <li><span><strong>Cours d'origine</strong>Celui de KodaExam, sans aucun changement</span>{origine && <button type="button" onClick={() => reprendre({})}>Reprendre</button>}</li>
      </ul>
      <p className="message non" role="status">{erreur}</p></section>
  );
}
