import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { NOMS } from '../matieres/liste.js';
import { ARRIVEE, LIEUX, voyage } from '../lib/voyage.js';
import { useDonnees } from '../lib/Donnees.jsx';
import CarteFaso from '../composants/CarteFaso.jsx';
import Icone from '../composants/Icone.jsx';
import { CartePostale, Paysage } from '../composants/Lieu.jsx';
import Tissage from '../composants/Tissage.jsx';
import Velo from '../composants/Velo.jsx';
import './parcours.css';

const s = (n) => (n > 1 ? 's' : '');

// L'album de l'élève : la carte du pays, et une carte postale par lieu.
export default function Tour() {
  const { journal, memo } = useDonnees(), { cartes, chemins, gagnees } = useMemo(() => voyage(journal, memo), [journal, memo]);
  // Le lieu montré d'abord : la dernière carte gagnée sur la route, sinon la prochaine à gagner.
  const [choisi, setChoisi] = useState(() => (cartes.filter((c) => c.gagnes.length).at(-1) ?? cartes[0]).id);
  const c = cartes.find((x) => x.id === choisi), voir = (id) => { setChoisi(id); document.getElementById('lieu')?.scrollIntoView({ block: 'nearest' }); };
  return (
    <div className="v-tour">
      <div className="v-une-tour">
        <div><h1>Mon Tour du Faso</h1><p>Chaque défi réussi te donne la carte postale d'un lieu du Burkina.</p><p className="v-compte"><strong>{gagnees}</strong> carte{s(gagnees)} sur {cartes.length}</p></div>
        <Tissage echelle={0.8} /><Velo humeur="rit" />
      </div>
      <div className="v-voir">
        <CarteFaso cartes={cartes} choisi={choisi} choisir={voir} />
        <div id="lieu" aria-live="polite">{c.gagnes.length ? <CartePostale key={c.id} id={c.id} matieres={tampons(c)} /> : <AGagner key={c.id} c={c} chemins={chemins} />}</div>
      </div>
      <h2>Mes cartes postales</h2>
      <ul className="v-album">{cartes.map((x) => (
        <li key={x.id}><button type="button" aria-pressed={x.id === choisi} className={x.gagnes.length ? 'v-gagne' : ''} onClick={() => voir(x.id)}>
          <span><Paysage id={x.id} />{!x.gagnes.length && <Icone nom="cadenas" />}</span><strong>{LIEUX[x.id][0]}</strong><small>{x.gagnes.length ? `${x.gagnes.length} tampon${s(x.gagnes.length)}` : 'À gagner'}</small>
        </button></li>))}</ul>
    </div>
  );
}
const tampons = (c) => c.gagnes.map((x) => x.m);

// Une carte pas encore gagnée : qui la donne, et le chemin pour y aller.
function AGagner({ c, chemins }) {
  const [nom, , , titre] = LIEUX[c.id];
  // On met d'abord la matière où l'élève est le plus près de ce lieu.
  const loin = ({ m, partie }) => { const p = chemins[m.id]; return p.pas.filter((x) => !x.fini && (!partie || x.partie <= partie.n)).length; };
  const portes = [...c.reste].sort((a, b) => loin(a) - loin(b)).slice(0, 3);
  return (
    <article className="v-postale v-vide">
      <div><Paysage id={c.id} /><Icone nom="cadenas" /></div>
      <h3>{nom}<span>{titre}</span></h3>
      <p>{c.id === ARRIVEE ? 'Finis tout le parcours d\'une matière pour arriver ici.' : 'Gagne ce défi pour recevoir la carte :'}</p>
      <ul>{portes.map((x) => { const n = loin(x); return <li key={x.m.id}><Link style={{ '--c': x.m.couleur }} to={`/matiere/${x.m.id}`}><strong>{x.m.nom}{x.partie && ` : ${x.partie.t}`}</strong><small>{n > 1 ? `Encore ${n} étapes` : chemins[x.m.id].ici?.type === 'defi' ? 'Le défi est ouvert' : `Encore 1 étape${chemins[x.m.id].ici ? ` : ${NOMS[chemins[x.m.id].ici.id] ?? ''}` : ''}`}</small><Icone nom="avant" /></Link></li>; })}</ul>
    </article>
  );
}
