import { Link } from 'react-router-dom';
import { MATIERES } from '../matieres/liste.js';
import { EXAMENS_PAR_MATIERE } from '../matieres/lieux.js';
import { bons, Erreurs } from '../prof/Suivi.jsx';
import { ilYA, nombre, s, Souci, useBase } from './commun.jsx';
import '../prof.css';

// Combien de leçons et d'examens sont relus, sur combien.
export function avancer(suivi) {
  const ok = bons(suivi), l = MATIERES.map((m) => ({ m, lecons: m.chapitres.filter((c) => ok.has(c.id)).length, examens: [...ok].filter((x) => x.startsWith(`examen-${m.id}-`)).length, total: m.chapitres.length + EXAMENS_PAR_MATIERE }));
  return { l, faits: l.reduce((t, x) => t + x.lecons + x.examens, 0), total: l.reduce((t, x) => t + x.total, 0) };
}

// Où en est la relecture, et les erreurs signalées par les élèves et les professeurs.
export default function Relecture() {
  const { data, erreur, relire } = useBase('admin_suivi');
  if (!data) return <><h1>Relecture</h1>{erreur ? <Souci erreur={erreur} relire={relire} /> : <p role="status">Chargement…</p>}</>;
  const { l, faits, total } = avancer(data), barre = (n, sur) => <><i><b style={{ width: `${(100 * n) / sur}%` }} /></i><strong>{n} sur {sur}</strong></>;
  return (
    <>
      <Link className="a-retour" to="/admin/professeurs">Professeurs</Link>
      <div className="a-haut"><div><h1>Relecture</h1><p>{nombre(faits)} sur {nombre(total)} leçons et examens relus par les professeurs</p></div></div>
      {erreur && <Souci erreur={erreur} relire={relire} />}
      <section className="a-carte"><h2>Par matière</h2>
        <ul className="r-parmat">{l.map(({ m, lecons, examens, total: sur }) => { const r = data.relus.filter((x) => x.matiere === m.id), qui = [...new Set(r.map((x) => x.auteur).filter(Boolean))]; return (
          <li key={m.id}><div><strong>{m.nom}</strong><span>{lecons + examens === sur ? 'Tout est relu' : r.length ? `${qui.join(', ') || 'Compte supprimé'}, ${ilYA(r[0].cree_le).toLowerCase()}` : 'Pas encore commencé'}</span></div>
            <Link to={`/professeur/cours?lieu=lecon:${m.chapitres[0].id}`}>Leçons{barre(lecons, m.chapitres.length)}</Link><Link to={`/professeur/examens/${m.id}`}>Examens{barre(examens, EXAMENS_PAR_MATIERE)}</Link></li>); })}</ul></section>
      <section className="a-carte"><h2>{data.nombre ? `${nombre(data.nombre)} erreur${s(data.nombre)} signalée${s(data.nombre)}` : 'Erreurs signalées'}</h2><Erreurs suivi={data} relire={relire} toutes /></section>
    </>
  );
}
