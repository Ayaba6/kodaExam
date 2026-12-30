import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icone from '../composants/Icone.jsx';
import { enPaires, ilYA, Initiale, jour, Matieres, nombre, s, Souci, useBase } from './commun.jsx';

const PAGE = 25; // comme dans supabase/migrations/0005_admin.sql
const FILTRES = [['tous', 'Tous'], ['nouveaux', 'Nouveaux'], ['actifs', 'Actifs'], ['absents', 'Absents 7 jours'], ['jamais', 'Pas commencé'], ['debloques', 'Matière ouverte'], ['suspendus', 'Suspendus']];

// Tous les élèves inscrits. La recherche, le filtre et la page restent dans l'adresse : le retour arrière les retrouve.
export default function Eleves() {
  const [q, setQ] = useSearchParams(), cherche = q.get('q') ?? '', filtre = q.get('filtre') ?? 'tous', tri = q.get('tri') ?? 'recents', page = Math.max(0, (+q.get('page') || 1) - 1);
  const [mot, setMot] = useState(cherche);
  const poser = (x) => setQ((avant) => { const n = new URLSearchParams(avant); n.delete('page'); for (const [k, v] of Object.entries(x)) if (v) n.set(k, v); else n.delete(k); return n; }, { replace: true });
  useEffect(() => { if (mot.trim() === cherche) return undefined; const t = setTimeout(() => poser({ q: mot.trim() }), 350); return () => clearTimeout(t); }, [mot]);
  const { data, erreur, attente, relire } = useBase('admin_eleves', { p_cherche: cherche, p_filtre: filtre, p_tri: tri, p_page: page });
  const pages = Math.ceil((data?.total ?? 0) / PAGE);
  return (
    <>
      <div className="a-haut"><div><h1>Élèves</h1><p role="status">{data ? `${nombre(data.total)} élève${s(data.total)}${cherche || filtre !== 'tous' ? ` trouvé${s(data.total)}` : ` inscrit${s(data.total)}`}` : ''}</p></div></div>
      <div className="a-outils">
        <input className="k-cherche" type="search" aria-label="Chercher un élève" placeholder="Prénom, école ou numéro" value={mot} onChange={(e) => setMot(e.target.value)} />
        <select className="liste" aria-label="Trier" value={tri} onChange={(e) => poser({ tri: e.target.value === 'recents' ? '' : e.target.value })}><option value="recents">Derniers inscrits</option><option value="activite">Dernière activité</option><option value="nom">Prénom, de A à Z</option></select>
      </div>
      <div className="k-filtres" role="group" aria-label="Montrer">{FILTRES.map(([k, t]) => <button key={k} aria-pressed={filtre === k} onClick={() => poser({ filtre: k === 'tous' ? '' : k })}>{t}</button>)}</div>
      {erreur && <Souci erreur={erreur} relire={relire} />}
      {!data ? !erreur && <p>Chargement…</p> : !data.lignes.length ? <p className="a-vide">{cherche || filtre !== 'tous' ? 'Aucun élève ne correspond.' : 'Aucun élève inscrit pour le moment.'}</p> : (
        <table className={`a-table ${attente ? 'attend' : ''}`}>
          <thead><tr><th>Élève</th><th>Numéro</th><th>Inscription</th><th>Dernière activité</th><th>Exercices</th><th>Matières</th></tr></thead>
          <tbody>{data.lignes.map((e) => (
            <tr key={e.id}>
              <td><Link to={`/admin/eleves/${e.id}`}><Initiale prenom={e.prenom} /><span><strong>{e.prenom}</strong>{e.ecole || 'École non indiquée'}{e.suspendu && <em>Suspendu</em>}</span><Icone nom="avant" /></Link></td>
              <td data-t="Numéro">{enPaires(e.numero) || 'Aucun'}</td><td data-t="Inscription">{jour(e.cree_le)}</td><td data-t="Activité">{ilYA(e.dernier)}</td>
              <td data-t="Exercices">{e.exercices ? `${nombre(e.exercices)}, ${Math.round((100 * e.reussis) / e.exercices)} % justes` : '0'}</td><td data-t="Matières">{e.matieres.length ? <Matieres ids={e.matieres} /> : 'Aucune'}</td>
            </tr>))}</tbody>
        </table>)}
      {pages > 1 && <nav className="a-pages" aria-label="Pages"><button disabled={!page} onClick={() => poser({ page: page > 1 ? String(page) : '' })}>Précédents</button><span>Page {page + 1} sur {pages}</span><button disabled={page + 1 >= pages} onClick={() => poser({ page: String(page + 2) })}>Suivants</button></nav>}
    </>
  );
}
