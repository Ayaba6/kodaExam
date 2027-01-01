import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { matiere, matiereDe } from '../matieres/liste.js';
import { comptesActifs } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import { ecrire, lire } from '../lib/journal.js';
import { Souci, useBase } from '../admin/commun.jsx';
import Tableau from '../prof/Tableau.jsx';
import Eleves from '../prof/Eleves.jsx';
import Fiche from '../prof/Fiche.jsx';
import Cours from '../prof/Cours.jsx';
import Editeur from '../prof/Editeur.jsx';
import Examens, { Examen } from '../prof/Examens.jsx';
import { Erreurs } from '../prof/Suivi.jsx';
import Photos from '../prof/Photos.jsx';
import '../admin.css';
import '../prof.css';

// L'espace du professeur : ses élèves abonnés, et les cours de sa matière à corriger. La base vérifie les droits à chaque demande.
export default function Professeur() {
  const { eleve } = useDonnees();
  if (!comptesActifs || !['professeur', 'admin'].includes(eleve?.role)) return <><h1>Page réservée</h1><p className="intro">Cette page est pour les professeurs. Connectez-vous avec votre compte.</p><Link className="bouton" to="/compte?mode=connexion&suite=%2Fprofesseur">Se connecter</Link></>;
  return <div className="k-admin e-prof"><Espace admin={eleve.role === 'admin'} /></div>;
}

function Espace({ admin }) {
  const { data: ids, erreur, attente, relire } = useBase('prof_matieres'), { pathname } = useLocation(), aller = useNavigate(), voulue = useSearchParams()[0].get('lieu')?.split(':')[1], [choix, setChoix] = useState(() => lire('kodaexam-prof-matiere', null)), [, refaire] = useState(0);
  // Les cours d'un autre professeur, ou d'un autre appareil, arrivent après l'ouverture de la page.
  useEffect(() => { const f = () => refaire((x) => x + 1); addEventListener('kodaexam-cours', f); return () => removeEventListener('kodaexam-cours', f); }, []);
  if (!ids) return erreur ? <Souci erreur={erreur} relire={relire} /> : attente && <p role="status">Chargement…</p>;
  if (!ids.length) return <><h1>Bienvenue</h1><p className="intro">Aucune matière ne vous est encore confiée. Demandez à l'administrateur de KodaExam.</p><button onClick={relire}>Vérifier de nouveau</button></>;
  // Une leçon ouverte par son adresse dit elle-même sa matière.
  const lecon = pathname.match(/\/professeur\/cours\/([^/]+)/)?.[1], [, exMat, exam] = pathname.match(/\/professeur\/examens\/([^/]+)(?:\/([^/]+))?/) ?? [], id = [exMat, (lecon ?? voulue) && matiereDe(lecon ?? voulue)?.id, choix, ids[0]].find((x) => ids.includes(x)), m = matiere(id);
  const changer = (x) => { ecrire('kodaexam-prof-matiere', x); setChoix(x); if (exMat) aller(`/professeur/examens/${x}`, { replace: true }); else if (voulue) aller(pathname, { replace: true }); };
  const Choix = ids.length > 1 && <select className="liste p-matiere" aria-label="Matière" value={id} onChange={(e) => changer(e.target.value)}>{ids.map((x) => <option key={x} value={x}>{matiere(x)?.nom ?? x}</option>)}</select>;
  return (
    <Routes>
      <Route index element={admin ? <Navigate to="/professeur/cours" replace /> : <Tableau key={id} m={m} choix={Choix} />} />
      <Route path="eleves" element={<Eleves key={id} m={m} choix={Choix} />} />
      <Route path="eleves/:id" element={<Fiche key={id} m={m} />} />
      <Route path="erreurs" element={<Signalees key={id} m={m} choix={Choix} />} />
      <Route path="examens/:mat" element={exMat === id ? <Examens key={id} m={m} choix={Choix} /> : <Navigate to="/professeur/cours" replace />} />
      <Route path="examens/:mat/:sujet" element={exMat === id ? <Examen key={exam} m={m} id={exam} /> : <Navigate to="/professeur/cours" replace />} />
      <Route path="photos" element={<Photos key={id} m={m} choix={Choix} />} />
      <Route path="cours" element={<Cours key={id} m={m} choix={Choix} />} />
      <Route path="cours/:id" element={lecon && matiereDe(lecon)?.id === id ? <Editeur key={lecon} id={lecon} m={m} /> : <Navigate to="/professeur/cours" replace />} />
      <Route path="*" element={<Navigate to="/professeur" replace />} />
    </Routes>
  );
}

// Les erreurs signalées dans la matière.
function Signalees({ m, choix }) {
  const { data, erreur, relire } = useBase('prof_suivi', { p_matiere: m.id });
  return <><div className="a-haut"><div><h1>Erreurs signalées</h1><p>{m.nom}</p></div>{choix}</div>{erreur && <Souci erreur={erreur} relire={relire} />}{data ? <section className="a-carte"><Erreurs suivi={data} relire={relire} /></section> : !erreur && <p role="status">Chargement…</p>}</>;
}
