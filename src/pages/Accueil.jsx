import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { libre, MATIERES, unite } from '../matieres/liste.js';
import { BENEFICIAIRE, francs, MOYENS, PRIX, WHATSAPP } from '../lib/paiement.js';
import { calme, useApparitions, useNombre } from '../lib/mouvement.js';
import Perso from '../composants/Perso.jsx';
import Tissage, { Logo } from '../composants/Tissage.jsx';
import './accueil.css';

const Exercice = lazy(() => import('../composants/Exercice.jsx'));
const total = MATIERES.reduce((n, m) => n + m.chapitres.length, 0);

export default function Accueil() {
  const racine = useApparitions();
  return (
    <div className="v" ref={racine}>
      <section className="v-une">
        <div className="v-cadre">
          <div className="v-titre">
            <h1><Mots>Comprends tes</Mots> <span className="v-souligne v-mot" style={{ '--i': 2 }}>erreurs<Trait /></span> <Mots debut={3}>avant le jour du BEPC.</Mots></h1>
            <p>Le cours, des exercices corrigés étape par étape et des examens blancs dans {MATIERES.length} matières de 3e. Sur ton téléphone, même sans connexion.</p>
            <div className="v-actions">
              <Link className="bouton v-jaune" to="/matieres">Commencer gratuitement</Link>
              <Link className="bouton v-clair" to="/compte?suite=/matieres">Créer mon compte</Link>
            </div>
            <dl className="v-chiffres"><div><dt>leçons</dt><dd>{total}</dd></div><div><dt>examens blancs</dt><dd>{MATIERES.reduce((n, m) => n + (m.sujets ?? 0), 0)}</dd></div><div><dt>matières</dt><dd>{MATIERES.length}</dd></div></dl>
          </div>
        </div>
        <Troupe />
      </section>
      <section className="v-cadre v-section v-preuve">
        <div data-anime="monte"><h2>Tu te trompes ? Tu vois pourquoi.</h2><p>Kodaexam ne te dit pas seulement « faux ». Il montre l'erreur, puis la bonne méthode, une étape à la fois, comme un professeur à côté de toi.</p></div>
        <Copie />
      </section>
      <Cahiers />
      <Methode />
      <Parents />
      <Tarif />
      <Questions />
      <section className="v-fin">
        <Tissage echelle={1.2} />
        <div className="v-cadre" data-anime="monte">
          <h2>Ton BEPC commence ici.</h2>
          <p>Un chapitre de chaque matière est gratuit, sans compte.</p>
          <Link className="bouton v-jaune" to="/matieres">Commencer gratuitement</Link>
        </div>
      </section>
      <footer className="v-pied">
        <div className="v-cadre">
          <span><Logo />Kodaexam</span>
          <Link to="/parent">Suivi des parents</Link>
          <Link to="/compte?mode=connexion&suite=/matieres">Se connecter</Link>
          {WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Nous écrire sur WhatsApp</a>}
        </div>
      </footer>
    </div>
  );
}

const Mots = ({ children, debut = 0 }) => children.split(' ').map((m, i) => <span key={i}>{i > 0 && ' '}<span className="v-mot" style={{ '--i': debut + i }}>{m}</span></span>);

// Awa, Issa et Madame Zongo, les trois personnages des cours animés, devant le tissu.
const Troupe = () => (
  <div className="v-troupe" aria-hidden="true">
    <Tissage echelle={1.7} />
    <svg viewBox="-104 -158 208 166">
      <g transform="translate(-62 0) scale(.98)"><Perso qui="issa" pose="explique" /></g><g transform="translate(62 0) scale(1.08)"><Perso qui="prof" pose="explique" /></g><g transform="translate(0 4) scale(1.12)"><Perso qui="awa" pose="bravo" humeur="rit" /></g>
    </svg>
  </div>
);

const Trait = () => <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 10C40 4 96 3 197 7C140 7 80 9 42 14" /></svg>;

// Une copie d'élève : l'erreur barrée, puis la correction qui s'écrit.
function Copie() {
  const el = useRef(null);
  // Sur ordinateur, la feuille s'incline un peu vers la souris.
  useEffect(() => {
    if (calme() || !matchMedia('(hover: hover) and (min-width: 961px)').matches) return undefined;
    const bouger = (e) => {
      el.current.style.setProperty('--ry', `${((e.clientX / innerWidth - 0.5) * 9).toFixed(2)}deg`);
      el.current.style.setProperty('--rx', `${((0.5 - e.clientY / innerHeight) * 7).toFixed(2)}deg`);
    };
    addEventListener('pointermove', bouger, { passive: true });
    return () => removeEventListener('pointermove', bouger);
  }, []);
  return (
    <figure className="v-copie" ref={el} aria-label="Exemple : une erreur corrigée étape par étape">
      <div className="v-enonce">
        <p>ABC rectangle en A<br />AB = 6 cm<br />AC = 8 cm<br /><strong>Calcule BC.</strong></p>
        <svg viewBox="0 0 150 112" aria-hidden="true"><path d="M24 14V92H136Z" /><path className="v-angle" d="M24 80h12v12" /><text x="8" y="106">A</text><text x="8" y="16">B</text><text x="138" y="106">C</text><text x="8" y="58">6</text><text x="72" y="108">8</text><text x="86" y="46">?</text></svg>
      </div>
      <p className="v-faux"><del>BC = 6 + 8 = 14 cm</del></p>
      <p className="v-rouge">On additionne les carrés, pas les longueurs !</p>
      <ol>
        <li>BC² = AB² + AC²</li>
        <li>BC² = 36 + 64 = 100</li>
        <li className="v-juste">BC = 10 cm</li>
      </ol>
    </figure>
  );
}

function Cahiers() {
  const [m, setM] = useState(MATIERES[0]);
  const page = useRef(null);
  const [tourne, setTourne] = useState(false);
  function ouvrir(x) {
    if (x.id === m.id) return;
    setM(x); setTourne(true);
    // Sur téléphone, la page ouverte est sous les matières : on y amène l'élève.
    requestAnimationFrame(() => { if (page.current.getBoundingClientRect().top > innerHeight * 0.7) page.current.scrollIntoView({ block: 'start' }); });
  }
  return (
    <section className="v-cadre v-section" id="cahiers">
      <h2 data-anime="monte">Choisis une matière et essaie.</h2>
      <p className="v-chapeau">{total} leçons dans {MATIERES.length} matières. L'exercice ci-dessous est un vrai : réponds, ou demande une étape.</p>
      <div className="v-pile" data-anime="distribue">
        {MATIERES.map((x, i) => (
          <button key={x.id} className="v-cahier" style={{ '--c': x.couleur, '--i': i }} aria-pressed={x.id === m.id} onClick={() => ouvrir(x)}>
            <Tissage theme={x.id} echelle={0.7} /><strong>{x.nom}</strong><small>{x.chapitres.length} {unite(x)}s</small>
          </button>
        ))}
      </div>
      <div className={`v-ouvert ${tourne ? 'v-tourne' : ''}`} key={m.id} ref={page} style={{ '--c': m.couleur }}>
        <div className="v-sommaire">
          <h3>{m.nom}</h3>
          <ol>{m.chapitres.map((c) => <li key={c.id}>{c.t}{c.id === libre(m).id && <b>Gratuit</b>}</li>)}</ol>
          <Link className="bouton" to={`/matiere/${m.id}`}>Ouvrir la matière</Link>
        </div>
        <div className="v-exercice">
          <h3>{libre(m).t}</h3>
          <Suspense fallback={<p>L'exercice arrive…</p>}><Exercice key={m.id} id={libre(m).id} /></Suspense>
        </div>
      </div>
    </section>
  );
}

function Methode() {
  return (
    <section className="v-methode" id="methode">
      <div className="v-cadre v-section">
        <h2 data-anime="monte">Du cours à la note, sans te perdre.</h2>
        <ol className="v-etapes">
          <li data-anime="regle">
            <div className="v-extrait v-regle"><strong>À savoir par cœur</strong><span>U = R × I</span><small>U en volts, R en ohms, I en ampères</small></div>
            <h3>Lis le cours</h3>
            <p>L'idée, les règles, la méthode, un exemple et les pièges. Tout tient sur une page.</p>
          </li>
          <li data-anime="pas">
            <div className="v-extrait v-pas"><span>U = 200 × 0,03</span><span className="v-juste">U = 6 V</span><i>Étape suivante</i></div>
            <h3>Fais les exercices</h3>
            <p>L'appli vérifie ta réponse. Si tu bloques, la correction avance une étape à la fois.</p>
          </li>
          <li data-anime="note">
            <div className="v-extrait v-note"><span><Note /><small> / 20</small></span><p>À revoir : Loi d'Ohm</p></div>
            <h3>Passe l'examen blanc</h3>
            <p>10 questions en temps limité. En maths, tu as aussi un sujet de 2 heures sur le modèle du BEPC. Tu reçois ta note, la correction expliquée et les chapitres à revoir.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

// La note monte de 0 à 16 quand la carte arrive à l'écran.
function Note() {
  const el = useRef(null);
  const [cible, setCible] = useState(() => (calme() || !('IntersectionObserver' in window) ? 16 : 0));
  useEffect(() => {
    if (cible) return undefined;
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setCible(16); o.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' });
    o.observe(el.current);
    return () => o.disconnect();
  }, [cible]);
  return <b ref={el}><span aria-hidden="true">{Math.round(useNombre(cible, 1100))}</span><span className="cache">16</span></b>;
}

function Parents() {
  return (
    <section className="v-cadre v-section v-parents" id="parents">
      <div data-anime="monte">
        <h2>Les parents voient le travail, pas seulement la note.</h2>
        <p>L'élève envoie son bilan par WhatsApp. Le lien montre les exercices réussis des 7 derniers jours et les chapitres travaillés.</p>
        <p>Il s'ouvre sans compte et sans mot de passe. L'élève peut le changer quand il veut.</p>
      </div>
      <figure className="v-message" data-anime="message" aria-label="Exemple de bilan envoyé à un parent">
        <p><strong>Bilan 3e de Awa</strong></p>
        <p>18 exercices réussis sur 24 en 7 jours.</p>
        <p>Jours de travail : 5 sur 7.</p>
        <p>À revoir : Théorème de Thalès.</p>
        <figcaption>Exemple de message</figcaption>
      </figure>
    </section>
  );
}

function Tarif() {
  const [choix, setChoix] = useState(['maths']);
  const n = choix.length;
  const montant = Math.round(useNombre(n * PRIX, 350) / 100) * 100;
  const ids = MATIERES.map((m) => m.id).filter((id) => choix.includes(id));
  return (
    <section className="v-cadre v-section" id="tarif">
      <div className="v-tarif" data-anime="tarif">
        <div>
          <h2>{francs(PRIX)} par matière. Une seule fois.</h2>
          <p>Prends seulement ce dont tu as besoin. Pas d'abonnement.</p>
          <ul>
            <li>Tous les chapitres et leurs cours</li>
            <li>Des exercices corrigés, autant que tu veux</li>
            <li>Des examens blancs avec correction expliquée</li>
            <li>Le bilan à partager avec tes parents</li>
          </ul>
        </div>
        <div className="v-calcul">
          <fieldset>
            <legend>Mes matières</legend>
            {MATIERES.map((m) => (
              <label key={m.id} style={{ '--c': m.couleur }}>
                <input type="checkbox" checked={choix.includes(m.id)} onChange={() => setChoix(choix.includes(m.id) ? choix.filter((x) => x !== m.id) : [...choix, m.id])} />{m.nom}
              </label>
            ))}
          </fieldset>
          <p className="v-total"><span>Total</span><strong aria-hidden="true">{francs(montant)}</strong><span className="cache" aria-live="polite">{francs(n * PRIX)}</span></p>
          <Link className="bouton principal" to={n ? `/debloquer/${ids[0]}?avec=${ids.join(',')}` : '/matieres'}>{n > 1 ? `Débloquer ${n} matières` : n ? 'Débloquer cette matière' : 'Voir les chapitres gratuits'}</Link>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="v-cadre v-section v-questions" id="questions">
      <h2>Questions fréquentes</h2>
      <div>
        <details><summary>Comment payer ?</summary><p>{MOYENS.length ? `Par ${MOYENS.map((m) => m.nom).join(' ou ')}${BENEFICIAIRE ? `, au nom de ${BENEFICIAIRE}` : ''}. ` : 'Par Mobile Money. '}Tu envoies l'argent, tu recopies la référence du SMS dans l'appli, et la matière s'ouvre après vérification.</p></details>
        <details><summary>Faut-il une connexion ?</summary><p>Il en faut une pour créer ton compte, payer et envoyer tes résultats. Le reste marche sans connexion, une fois l'appli ouverte une première fois sur ton téléphone.</p></details>
        <details><summary>Faut-il une adresse e-mail ?</summary><p>Non. Un numéro de téléphone et un code secret à 6 chiffres suffisent.</p></details>
        <details><summary>Et si je change de téléphone ?</summary><p>Connecte-toi avec le même numéro. Tes matières et tes résultats envoyés sont dans ton compte.</p></details>
        <details><summary>Puis-je essayer avant de payer ?</summary><p>Oui. Un chapitre de chaque matière est gratuit : le cours et tous ses exercices.</p></details>
      </div>
    </section>
  );
}
