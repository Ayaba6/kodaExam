import { Fragment, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { cours, creer, nouvelleGraine } from '../matieres/contenu.js';
import { matiere, MATIERES } from '../matieres/liste.js';
import { Champs, Etapes, Html } from '../composants/Maths.jsx';
import { ecrite } from '../maths/verifier.js';
import { comptesActifs, demander, erreurLisible } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import { useLot } from '../lib/lot.js';

const tirer = (m) => matiere(m).chapitres.map((c) => nouvelleGraine(c.id));

export default function Professeur() {
  const { eleve } = useDonnees();
  const [m, setM] = useState('maths');
  const [serie, setSerie] = useState(0);
  // Cette page montre le contenu payant : elle est réservée à l'équipe.
  if (comptesActifs && !['professeur', 'admin'].includes(eleve?.role)) return <><h1>Page réservée</h1><p className="intro">Seuls les professeurs peuvent contrôler les corrigés.</p><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  return (
    <>
      <h1>Contrôle des corrigés</h1>
      <p className="intro">Un exemple par chapitre, avec la correction que verra l'élève. Tirez plusieurs séries et relisez aussi les cours.</p>
      <div className="rang">
        <select className="liste" aria-label="Matière" value={m} onChange={(e) => setM(e.target.value)}>{MATIERES.map((x) => <option key={x.id} value={x.id}>{x.nom}</option>)}</select>
        <button className="principal" onClick={() => setSerie(serie + 1)}>Tirer d'autres exemples</button>
      </div>
      <Suspense fallback={<p>Chargement…</p>}><Exemples key={`${m}-${serie}`} m={m} /></Suspense>
    </>
  );
}

function Exemples({ m }) {
  useLot(m);
  const [graines] = useState(() => tirer(m));
  return (
    <>
      {matiere(m).chapitres.map((c, i) => {
        const ex = creer(c.id, graines[i]), p = cours(c.id);
        return (
          <section className="controle" key={c.id}>
            <h2>{c.t}</h2>
            <details><summary>Relire le cours</summary><Html de="p" texte={p.idee} />{['regles', 'exemple', 'pieges'].map((k) => <ul key={k}>{p[k].map((t, j) => <Html de="li" key={j} texte={t} />)}</ul>)}{p.methodes.map((m) => <Fragment key={m.quand}><strong>{m.quand}</strong><ol>{m.etapes.map((t) => <li key={t}>{t}</li>)}</ol></Fragment>)}</details>
            <Html de="div" className="enonce" texte={ex.q} />
            <Champs ex={ex} valeurs={ex.v.map(ecrite)} bloque changer={() => {}} />
            <Etapes etapes={ex.s} />
            {comptesActifs && <Remarque key={graines[i]} chapitre={c.id} graine={graines[i]} />}
          </section>
        );
      })}
    </>
  );
}

function Remarque({ chapitre, graine }) {
  const [texte, setTexte] = useState('');
  const [message, setMessage] = useState('');
  async function envoyer(e) {
    e.preventDefault();
    if (!texte.trim()) return;
    const { error } = await demander((s) => s.from('remarques').insert({ chapitre, graine, texte: texte.trim() }));
    setMessage(error ? erreurLisible(error) : 'Remarque enregistrée.');
    if (!error) setTexte('');
  }
  return (
    <form className="formulaire" onSubmit={envoyer}>
      <label>Votre remarque<textarea rows="2" maxLength="1000" value={texte} onChange={(e) => setTexte(e.target.value)} /></label>
      <button>Enregistrer</button><p className="message" role="status">{message}</p>
    </form>
  );
}
