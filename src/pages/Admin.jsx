import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { comptesActifs } from '../lib/supabase.js';
import { useDonnees } from '../lib/Donnees.jsx';
import Codes from '../admin/Codes.jsx';
import Eleves from '../admin/Eleves.jsx';
import Fiche from '../admin/Fiche.jsx';
import Photos from '../admin/Photos.jsx';
import Professeurs from '../admin/Professeurs.jsx';
import Relecture from '../admin/Relecture.jsx';
import Tableau from '../admin/Tableau.jsx';
import '../admin.css';

// L'espace de l'administrateur. La base vérifie aussi le rôle à chaque demande.
export default function Admin() {
  const { eleve } = useDonnees();
  if (!comptesActifs || eleve?.role !== 'admin') return <><h1>Page réservée</h1><p className="intro">Cette page est pour l'administrateur. Connectez-vous avec son compte.</p><Link className="bouton" to="/compte?mode=connexion&suite=%2Fadmin">Se connecter</Link></>;
  return (
    <div className="k-admin">
      <Routes>
        <Route index element={<Tableau />} />
        <Route path="eleves" element={<Eleves />} />
        <Route path="eleves/:id" element={<Fiche />} />
        <Route path="codes" element={<Codes />} />
        <Route path="relecture" element={<Relecture />} />
        <Route path="photos" element={<Photos />} />
        <Route path="professeurs" element={<Professeurs />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </div>
  );
}
