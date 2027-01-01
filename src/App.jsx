import { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Accueil from './pages/Accueil.jsx';
import Matieres from './pages/Matieres.jsx';
import Matiere from './pages/Matiere.jsx';
import Bilan from './pages/Bilan.jsx';
import Compte from './pages/Compte.jsx';
import Parent from './pages/Parent.jsx';
import Debloquer, { Code } from './pages/Debloquer.jsx';
import { useDonnees } from './lib/Donnees.jsx';
import { pageAffichee } from './lib/ouverture.js';
import { comptesActifs } from './lib/supabase.js';
import Icone from './composants/Icone.jsx';
import Tissage, { Marque } from './composants/Tissage.jsx';
import Secours from './composants/Secours.jsx';
import './espace.css';
import './tissu.css';
import './tour.css';
import './codes.css';

// Ces écrans chargent le contenu des cours, ou ne servent qu'à l'équipe.
const Chapitre = lazy(() => import('./pages/Chapitre.jsx'));
const Examen = lazy(() => import('./pages/Examen.jsx'));
const Programme = lazy(() => import('./pages/Programme.jsx'));
const Tour = lazy(() => import('./pages/Tour.jsx'));
const Inviter = lazy(() => import('./pages/Inviter.jsx'));
const Invitation = lazy(() => import('./pages/Inviter.jsx').then((m) => ({ default: m.Invitation })));
const Entrainement = lazy(() => import('./pages/Entrainement.jsx'));
const Defi = lazy(() => import('./pages/Defi.jsx'));
const Erreurs = lazy(() => import('./pages/Erreurs.jsx'));
const Professeur = lazy(() => import('./pages/Professeur.jsx'));
const Admin = lazy(() => import('./pages/Admin.jsx'));

export default function App() {
  const { pathname } = useLocation();
  const { eleve } = useDonnees();
  useLayoutEffect(() => { scrollTo(0, 0); pageAffichee(); }, [pathname]);
  // Pendant l'entrée, l'écran reste en place le temps de l'animation.
  const [retenu, setRetenu] = useState(false);
  const vitrine = pathname === '/' && !eleve;
  const entree = pathname === '/compte' && comptesActifs && (!eleve || retenu);
  const dansMatieres = /^\/(matiere|chapitre|debloquer|entrainement|defi|saut|tour)/.test(pathname), dansRevision = /^\/(programme|erreurs)/.test(pathname), dansExamens = /^\/matiere\/[^/]+\/examen/.test(pathname);
  // L'administrateur gère, il n'étudie pas : il ne voit que son tableau de bord, son compte et les cours à relire.
  // Le professeur part de son espace ; il peut ouvrir une leçon pour la voir comme un élève.
  const bureau = eleve?.role === 'admin', prof = eleve?.role === 'professeur';
  const ailleurs = bureau ? !/^\/(admin|compte|professeur|chapitre)(\/|$)/.test(pathname) && '/admin' : prof && /^\/(matieres)?$/.test(pathname) && '/professeur';
  return (
    <>
      <header className={vitrine || entree ? 'vitrine' : ''}>
        <NavLink to="/" className="marque"><Marque /></NavLink>
        {vitrine ? <nav className="v-liens" aria-label="Menu">
          <a className="v-ancre" href="#cahiers">Matières</a>
          <a className="v-ancre" href="#methode">Méthode</a>
          <a className="v-ancre" href="#parents">Parents</a>
          <a className="v-ancre" href="#tarif">Tarif</a>
          <NavLink to="/compte?mode=connexion&suite=/matieres">Se connecter</NavLink>
        </nav> : entree ? <nav className="v-liens" aria-label="Menu"><NavLink to="/matieres">Voir les matières</NavLink></nav> : bureau ? <nav aria-label="Menu de l'administrateur">
          <NavLink to="/admin" end><Icone nom="bilan" />Tableau</NavLink>
          <NavLink to="/admin/eleves"><Icone nom="amis" />Élèves</NavLink>
          <NavLink to="/admin/codes"><Icone nom="paiement" />Codes</NavLink>
          <NavLink to="/admin/professeurs" className={/^\/(professeur|chapitre|admin\/(photos|relecture))/.test(pathname) ? 'active' : undefined}><Icone nom="cahier" />Profs</NavLink>
          <NavLink to="/compte"><Icone nom="compte" />Compte</NavLink>
        </nav> : prof ? <nav aria-label="Menu du professeur">
          <NavLink to="/professeur" end><Icone nom="bilan" />Tableau</NavLink>
          <NavLink to="/professeur/eleves"><Icone nom="amis" />Élèves</NavLink>
          <NavLink to="/professeur/cours" className={dansMatieres || /^\/professeur\/(examens|erreurs)/.test(pathname) ? 'active' : undefined}><Icone nom="cahier" />Cours</NavLink>
          <NavLink to="/professeur/photos"><Icone nom="photo" />Photos</NavLink>
          <NavLink to="/compte"><Icone nom="compte" />Compte</NavLink>
        </nav> : pathname !== '/parent' && <nav aria-label="Menu">
          <NavLink to="/matiere/maths/examen" className={dansExamens ? 'active' : ''}><Icone nom="copie" />Examens</NavLink>
          <NavLink to="/programme" className={dansRevision ? 'active' : ''}><Icone nom="calendrier" />Révision</NavLink>
          <NavLink to="/matieres" className={({ isActive }) => `n-accueil ${isActive || (dansMatieres && !dansExamens) ? 'active' : ''}`}><Icone nom="maison" />Accueil</NavLink>
          <NavLink to="/bilan"><Icone nom="bilan" />Bilan</NavLink>
          <NavLink to="/compte"><Icone nom="compte" />Compte</NavLink>
        </nav>}
        {!vitrine && !entree && <span className="h-tissu"><Tissage echelle={0.7} /></span>}
      </header>
      <main className={vitrine || entree ? 'pleine' : ''}>
        <Secours lieu={pathname}><Suspense fallback={<p>Chargement…</p>}>
          {ailleurs ? <Navigate to={ailleurs} replace /> : <Routes>
            <Route path="/" element={eleve ? <Navigate to="/matieres" replace /> : <Accueil />} />
            <Route path="/matieres" element={<Matieres />} />
            <Route path="/matiere/:id" element={<Matiere />} />
            <Route path="/matiere/:id/examen" element={<Examen />} />
            <Route path="/matiere/:id/examen/:sujet" element={<Examen />} />
            <Route path="/chapitre/:id" element={<Chapitre />} />
            <Route path="/tour" element={<Tour />} />
            <Route path="/programme" element={<Programme />} />
            <Route path="/entrainement/:id" element={<Entrainement />} />
            <Route path="/defi/:id/:n" element={<Defi key={pathname} />} />
            <Route path="/saut/:id/:n" element={<Defi key={pathname} saut />} />
            <Route path="/erreurs" element={<Erreurs />} />
            <Route path="/debloquer/:id" element={<Debloquer />} />
            <Route path="/code" element={<Code />} />
            <Route path="/inviter" element={<Inviter />} />
            <Route path="/invitation" element={<Invitation />} />
            <Route path="/bilan" element={<Bilan />} />
            <Route path="/compte" element={<Compte retenu={retenu} retenir={setRetenu} />} />
            <Route path="/parent" element={<Parent />} />
            <Route path="/professeur/*" element={<Professeur />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>}
        </Suspense></Secours>
      </main>
    </>
  );
}
