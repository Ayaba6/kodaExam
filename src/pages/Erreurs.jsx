import { useState } from 'react';
import { Link } from 'react-router-dom';
import { matiereDe, NOMS } from '../matieres/liste.js';
import Exercice from '../composants/Exercice.jsx';
import Marques from '../composants/Marques.jsx';
import { Couverture } from '../composants/Tissage.jsx';
import { useDonnees } from '../lib/Donnees.jsx';
import { aRefaire, PAR_SEANCE } from '../lib/revision.js';

// L'élève refait exactement les questions qu'il a ratées, quelques jours après.
export default function Erreurs() {
  const { cahier, chapitreOuvert, ajouter } = useDonnees();
  const prendre = () => aRefaire(cahier, chapitreOuvert).slice(0, PAR_SEANCE);
  const [file, setFile] = useState(prendre);
  const [i, setI] = useState(0);
  const [faits, setFaits] = useState([]);
  const e = file[i], reste = aRefaire(cahier, chapitreOuvert).length;
  const suivante = () => { setI(i + 1); scrollTo(0, 0); };
  if (!e) return (
    <div className="s-fini">
      <p className="retour"><Link to="/matieres">Accueil</Link></p>
      <h1>{faits.length ? `${faits.filter(Boolean).length} sur ${faits.length}` : 'Rien à refaire aujourd\'hui'}</h1>
      {faits.length > 0 && <p><Marques resultats={faits} texte="" /></p>}
      <p className="intro">{faits.length
        ? 'Une question réussie revient dans 3 jours, puis elle est réglée. Une question ratée revient demain.'
        : cahier.liste.length ? `${cahier.liste.length} question${cahier.liste.length > 1 ? 's' : ''} ratée${cahier.liste.length > 1 ? 's' : ''} t'attend${cahier.liste.length > 1 ? 'ent' : ''} dans les prochains jours.` : 'Quand tu rates une question, elle s\'inscrit ici et revient le lendemain.'}</p>
      <div className="rang">
        {reste > 0 && <button className="principal" onClick={() => { setFile(prendre()); setI(0); setFaits([]); }}>Continuer, il en reste {reste}</button>}
        <Link className={`bouton ${reste ? '' : 'principal'}`} to="/matieres">Voir mon programme</Link>
      </div>
    </div>
  );
  const m = matiereDe(e.chapitre);
  return (
    <>
      <p className="retour"><Link to="/matieres">Accueil</Link></p>
      <Couverture m={m} mince>
        <p>Erreur {i + 1} sur {file.length}</p>
        <h1>{NOMS[e.chapitre]}</h1>
      </Couverture>
      <p className="s-rappel">Tu avais raté cette question. <Link to={`/chapitre/${e.chapitre}`}>Relire le cours</Link></p>
      <Exercice key={`${e.chapitre}-${e.graine}`} id={e.chapitre} graine={e.graine}
        noter={(reussi, aides, graine) => { setFaits((l) => [...l, reussi]); ajouter([{ chapitre: e.chapitre, reussi, aides, graine }]); }}
        suite={{ texte: i + 1 < file.length ? 'Question suivante' : 'Terminer', action: suivante }} />
    </>
  );
}
