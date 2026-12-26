import { useEffect, useState } from 'react';
import { Barres } from '../composants/Maths.jsx';
import { comptesActifs, demander, erreurLisible } from '../lib/supabase.js';
import { NOMS } from '../matieres/liste.js';

export default function Parent() {
  const [code, setCode] = useState(() => location.hash.slice(1));
  const [b, setB] = useState(null);
  const [message, setMessage] = useState('');
  async function chercher(c) {
    setB(null);
    if (!comptesActifs) return setMessage('Le suivi des parents n\'est pas encore activé.');
    setMessage('Recherche…');
    const { data, error } = await demander((s) => s.rpc('bilan_parent', { code: c }));
    if (error) return setMessage(erreurLisible(error));
    setMessage(data ? '' : 'Ce code ne correspond à aucun élève. Demandez un nouveau lien à votre enfant.');
    setB(data);
  }
  useEffect(() => { if (code) chercher(code); }, []);
  return (
    <>
      <h1>{b ? `Le travail de ${b.prenom}` : 'Suivi des parents'}</h1>
      {!b && <form className="formulaire" onSubmit={(e) => { e.preventDefault(); if (code.trim()) chercher(code); }}>
        <label>Code reçu de votre enfant<input value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" /></label>
        <button className="principal">Voir le bilan</button>
      </form>}
      <p className="message" role="status">{message}</p>
      {b && (b.total ? <>
        <p className="grand">{b.reussis} sur {b.total}</p>
        <p>exercices réussis ces 7 derniers jours, sur {b.jours} jour{b.jours > 1 ? 's' : ''} de travail</p>
        <Barres chapitres={b.chapitres} noms={NOMS} />
      </> : <p>Aucun exercice terminé ces 7 derniers jours.</p>)}
    </>
  );
}
