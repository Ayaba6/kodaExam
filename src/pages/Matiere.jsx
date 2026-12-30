import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { dureeBepc, gratuit, matiere, unite } from '../matieres/liste.js';
import { SANS_QUESTION } from '../matieres/bareme.js';
import { francs, PRIX } from '../lib/paiement.js';
import { charger } from '../matieres/lots.js';
import { useOuvrir } from '../lib/ouverture.js';
import { DEFI, JUSTES, parcours, versPas } from '../lib/parcours.js';
import Chemin, { Fiche, rendreLaMain, useAmener } from '../composants/Chemin.jsx';
import Etoiles, { etoiles } from '../composants/Etoiles.jsx';
import Icone from '../composants/Icone.jsx';
import { Couverture } from '../composants/Tissage.jsx';
import { CartePostale, Paysage } from '../composants/Lieu.jsx';
import { ARRIVEE, LIEUX, lieuDe } from '../lib/voyage.js';
import { useDonnees } from '../lib/Donnees.jsx';

const s = (n) => (n > 1 ? 's' : '');

// Une matière est un chemin : le cours, les exercices, et la leçon suivante s'ouvre. Un défi finit chaque partie.
export default function Matiere() {
  const m = matiere(useParams().id), { state } = useLocation();
  const { journal, memo, etatMatiere, chapitreOuvert } = useDonnees();
  const ouvrir = useOuvrir(), ici = useRef(null), [choisi, setChoisi] = useState(null);
  // On prépare le contenu pendant que l'élève choisit. Sans connexion, la page suivante réessaiera.
  useEffect(() => { if (m) charger(m.id).catch(() => {}); setChoisi(null); }, [m]);
  useAmener(ici, m, state?.ouverture ? 650 : 60);
  if (!m) return <><h1>Matière introuvable</h1><Link className="bouton" to="/matieres">Voir les matières</Link></>;
  const etat = etatMatiere(m.id), p = parcours(m, journal, memo);
  // Une matière pas encore payée : seule la leçon gratuite est ouverte.
  if (etat !== 'ouverte') for (const x of p.pas) x.etat = x.type === 'lecon' && gratuit(x.id) ? (x.fini ? 'fini' : 'ici') : 'ferme';
  const suivant = etat === 'ouverte' ? p.ici : p.pas.find((x) => x.etat === 'ici'), montre = p.pas.find((x) => x.id === choisi) ?? suivant;
  const score = (id) => etoiles(journal.filter((r) => r.chapitre === id).slice(0, 5).map((r) => r.reussi)), va = versPas(m, suivant);
  return (
    <div style={{ '--c': m.couleur }}>
      <p className="retour"><Link to="/matieres" onClick={ouvrir('/matieres', m.id)}>Accueil</Link></p>
      <Couverture m={m} data-cahier={m.id}>
        <h1>{m.nom}</h1>
        <p>{p.finis ? `${p.finis} étape${s(p.finis)} finie${s(p.finis)} sur ${p.pas.length}` : `${m.chapitres.length} ${unite(m)}s et ${p.parties.length} défis`}</p>
        <i className="s-jauge"><b style={{ width: `${(100 * p.finis) / p.pas.length}%` }} /></i>
        {etat === 'ouverte' ? <Link className="bouton s-jaune" to={va.to} state={va.state}>{!suivant ? 'Passer aux examens' : `${p.finis ? 'Continuer' : 'Commencer'} : ${suivant.type === 'defi' ? `défi ${p.parties[suivant.partie].t}` : suivant.t}`}</Link>
          : <Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>Tout débloquer pour {francs(PRIX)}</Link>}
      </Couverture>
      <div className="c-page">
        <div className="c-cote">
          {montre && <Etape key={montre.id} m={m} x={montre} p={p} etat={etat} payant={montre.type === 'lecon' ? !chapitreOuvert(montre.id) : etat !== 'ouverte'} choisie={!!choisi} score={score} fermer={() => { setChoisi(null); rendreLaMain(montre.id); }} />}
          {m.bepc && <Link className="c-examens" to={`/matiere/${m.id}/examen`}><Icone nom="copie" /><span><strong>Examens blancs</strong>{m.sujets} sujets de {dureeBepc(m)}</span><Icone nom="avant" /></Link>}
        </div>
        <div className="c-chemin">
          {p.parties.map((x) => <Partie key={x.premiere} m={m} x={x} ici={ici} gagne={state?.gagne} suivant={suivant} choisi={montre?.id} choisir={setChoisi} score={score} saut={etat === 'ouverte' && !x.ouverte} />)}
          <Link className="c-bout" to={`/matiere/${m.id}/examen`}><Paysage id={ARRIVEE} /><span><strong>Arrivée à Ouagadougou : le BEPC</strong>{p.finis === p.pas.length ? 'Tout est fini. Enchaîne les examens blancs.' : 'Quand tout est fini, enchaîne les examens blancs.'}</span></Link>
        </div>
      </div>
    </div>
  );
}

// Une partie se passe dans un lieu du Burkina. Son défi donne la carte postale du lieu.
function Partie({ m, x, ici, gagne, suivant, choisi, choisir, score, saut }) {
  const lieu = lieuDe(m, x.n), nom = LIEUX[lieu][0], pas = [...x.lecons, x.defi], faits = pas.filter((y) => y.fini).length;
  const dessine = pas.map((y) => {
    const defi = y.type === 'defi', cours = y.fini || y.cours;
    return { id: y.id, etat: y.etat, grand: defi, nom: defi ? `Défi : ${x.t}` : y.t, tour: [cours ? 1 : 0, y.fini ? 1 : (y.bons ?? 0) / JUSTES], icone: defi ? 'coupe' : y.etat === 'fini' ? 'coche' : y.etat === 'ferme' ? 'cadenas' : y.cours ? 'ensemble' : 'lecture',
      dessous: y.etat === 'ici' ? <small>{defi ? 'Gagne la carte postale' : y.cours ? `Exercices, ${y.bons} sur ${JUSTES}` : 'Commence ici'}</small> : defi ? (y.fini ? 'Carte postale gagnée' : 'Une carte postale à gagner') : y.touchee && <Etoiles n={score(y.id)} /> };
  });
  return (
    <section className={x.ouverte ? '' : 'c-loin'}>
      <div className="c-partie">
        <div className="c-lieu"><Paysage id={lieu} /><b>{nom}</b></div>
        <div><p>{x.periode ? `${x.periode}, chapitre ${x.n + 1}` : `Partie ${x.n + 1}`}</p><h2>{x.t}</h2></div>
        {saut ? <Link to={`/saut/${m.id}/${x.n + 1}`}>J'en suis déjà là</Link> : <span>{x.finie ? <Icone nom="coche" /> : `${faits} sur ${pas.length}`}<span className="cache"> étapes finies</span></span>}
      </div>
      <Chemin pas={dessine} miroir={x.n % 2 === 1} choisi={choisi} choisir={choisir} ici={suivant?.id} refIci={ici} neuf={gagne} />
    </section>
  );
}

// Le pas choisi : ce qu'il contient, et le bouton pour y aller. Sur ordinateur, elle est toujours là.
function Etape({ m, x, p, etat, payant, choisie, score, fermer }) {
  const partie = p.parties[x.partie], ferme = x.etat === 'ferme';
  const exercices = { to: `/chapitre/${x.id}`, state: { exos: true } }, cours = { to: `/chapitre/${x.id}` }, va = versPas(m, x);
  return (
    <Fiche choisie={choisie} fermer={fermer}>
      <p>{partie.t}</p>
      <h2>{x.type === 'defi' ? 'Défi' : x.t}</h2>
      {payant ? <><p>Cette étape fait partie de la matière complète.</p><Link className="bouton s-jaune" to={`/debloquer/${m.id}`}>Débloquer la matière</Link></>
        : ferme ? <><p>Finis d'abord : <b>{p.ici.type === 'defi' ? `le défi ${p.parties[p.ici.partie].t}` : p.ici.t}</b>.</p><Link className="bouton s-jaune" {...versPas(m, p.ici)}>Y aller</Link>{!partie.ouverte && <Link className="c-lien" to={`/saut/${m.id}/${partie.n + 1}`}>J'en suis déjà là : passer le test</Link>}</>
          : x.type === 'defi' ? <>{x.fini && <CartePostale id={lieuDe(m, x.partie)} matieres={[m]} />}<p>{x.fini ? '' : `La carte postale à gagner : ${LIEUX[lieuDe(m, x.partie)][0]}. `}{DEFI.questions} questions sur toute la partie. {DEFI.justes} justes, et la suite s'ouvre.</p><Link className="bouton s-jaune" {...va}>{x.fini ? 'Refaire le défi' : 'Relever le défi'}</Link></>
            : <>
              <ol>
                <li className={x.cours || x.fini ? 'fait' : ''}><i aria-hidden="true">{x.cours || x.fini ? <Icone nom="coche" /> : 1}</i><span>Le cours</span>{(x.cours || x.fini) && <Link {...cours}>Revoir</Link>}</li>
                <li className={x.fini ? 'fait' : ''}><i aria-hidden="true">{x.fini ? <Icone nom="coche" /> : 2}</i><span>Les exercices</span>{x.fini ? <Etoiles n={score(x.id)} /> : <small>{x.bons} juste{s(x.bons)} sur {JUSTES}</small>}</li>
              </ol>
              <Link className="bouton s-jaune" {...(x.fini || x.cours ? exercices : cours)}>{x.fini ? 'Refaire des exercices' : x.cours ? 'Faire les exercices' : 'Commencer le cours'}</Link>
              {x.fini && !SANS_QUESTION.has(x.id) && <Link className="c-lien" to={`/entrainement/${x.id}`}>Comme au BEPC : 3 questions d'examen</Link>}
            </>}
    </Fiche>
  );
}
