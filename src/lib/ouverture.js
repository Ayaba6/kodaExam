import { useNavigate } from 'react-router-dom';
import { calme } from './mouvement.js';

let fini = null;
// Appelé par App dès que la nouvelle page est à l'écran.
export const pageAffichee = () => { fini?.(); fini = null; };

// Le cahier touché s'agrandit pour devenir la couverture de la matière, et inversement.
// Sans prise en charge par le navigateur, c'est un lien ordinaire.
export function useOuvrir() {
  const naviguer = useNavigate();
  return (vers, id) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !document.startViewTransition || calme()) return;
    const nommer = (nom) => { const el = document.querySelector(`[data-cahier="${id}"]`); if (el) el.style.viewTransitionName = nom; };
    e.preventDefault();
    nommer('cahier');
    const t = document.startViewTransition(async () => {
      await new Promise((ok) => { fini = ok; setTimeout(ok, 800); naviguer(vers, { state: { ouverture: true } }); });
      nommer('cahier');
    });
    t.ready.catch(() => {});
    t.finished.catch(() => {}).then(() => nommer(''));
  };
}
