import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icone from '../composants/Icone.jsx';
import { ilYA, Initiale, jour, nombre, s, Souci, useBase } from '../admin/commun.jsx';

const PAGE = 25; // comme dans supabase/migrations/0006_professeur.sql
const FILTRES = [['tous', 'Tous'], ['actifs', 'Actifs'], ['absents', 'Absents 7 jours'], ['jamais', 'Pas commencé'], ['difficulte', 'En difficulté']];

// Les élèves abonnés à la matière. La recherche et le filtre restent dans l'adresse.
export default function Eleves({ m, choix }) {
  const [q, setQ] = useSearchParams(), cherche = q.get('q') ?? '', filtre = q.get('filtre') ?? 'tous', tri = q.get('tri') ?? 'activite', page = Math.max(0, (+q.get('page') || 1) - 1), [mot, setMot] = useState(cherche);
  const poser = (x) => setQ((avant) => { const n = new URLSearchParams(avant); n.delete('page'); for (const [k, v] of Object.entries(x)) if (v) n.set(k, v); else n.delete(k); return n; }, { replace: true });
  useEffect(() => { if (mot.trim() === cherche) return undefined; const t = setTimeout(() => poser({ q: mot.trim() }), 350); return () => clearTimeout(t); }, [mot]);
  const { data, erreur, attente, relire } = useBase('prof_eleves', { p_matiere: m.id, p_cherche: cherche, p_filtre: filtre, p_tri: tri, p_page: page }), pages = Math.ceil((data?.total ?? 0) / PAGE), tous = !cherche && filtre === 'tous';
  return (
    <>
      <div className="a-haut"><div><h1>Mes élèves</h1><p role="status">{data ? `${nombre(data.total)} ${tous ? `abonné${s(data.total)} en ${m.nom}` : `trouvé${s(data.total)}`}` : m.nom}</p></div>{choix}</div>
      <div className="a-outils">
        <input className="k-cherche" type="search" aria-label="Chercher un élève" placeholder="Prénom ou école" value={mot} onChange={(e) => setMot(e.target.value)} />
        <select className="liste" aria-label="Trier" value={tri} onChange={(e) => poser({ tri: e.target.value === 'activite' ? '' : e.target.value })}><option value="activite">Dernière activité</option><option value="recents">Derniers abonnés</option><option value="nom">Prénom, de A à Z</option></select>
      </div>
      <div className="k-filtres" role="group" aria-label="Montrer">{FILTRES.map(([k, t]) => <button key={k} aria-pressed={filtre === k} onClick={() => poser({ filtre: k === 'tous' ? '' : k })}>{t}</button>)}</div>
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!data ? !erreur && <p>Chargement…</p> : !data.lignes.length ? <p className="a-vide">{tous ? `Aucun élève abonné en ${m.nom} pour le moment.` : 'Aucun élève ne correspond.'}</p> : (
        <table className={`a-table ${attente ? 'attend' : ''}`}>
          <thead><tr><th>Élève</th><th>Abonné depuis</th><th>Dernière activité</th><th>Leçons vues</th><th>Exercices</th><th>Justes</th></tr></thead>
          <tbody>{data.lignes.map((e) => (
            <tr key={e.id}>
              <td><Link to={`/professeur/eleves/${e.id}`}><Initiale prenom={e.prenom} /><span><strong>{e.prenom}</strong>{e.ecole || 'École non indiquée'}</span><Icone nom="avant" /></Link></td>
              <td data-t="Abonné depuis">{jour(e.depuis)}</td><td data-t="Activité">{ilYA(e.dernier)}</td><td data-t="Leçons vues">{e.lecons} sur {m.chapitres.length}</td><td data-t="Exercices">{nombre(e.total)}</td><td data-t="Justes">{e.total ? `${Math.round((100 * e.reussis) / e.total)} %` : 'Aucun exercice'}</td>
            </tr>))}</tbody>
        </table>)}
      {pages > 1 && <nav className="a-pages" aria-label="Pages"><button disabled={!page} onClick={() => poser({ page: page > 1 ? String(page) : '' })}>Précédents</button><span>Page {page + 1} sur {pages}</span><button disabled={page + 1 >= pages} onClick={() => poser({ page: String(page + 2) })}>Suivants</button></nav>}
    </>
  );
}
