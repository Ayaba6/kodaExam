import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Certaines personnes coupent les animations dans les réglages de leur téléphone.
export const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Marque « data-vu » sur chaque [data-anime] quand il arrive à l'écran. Sans animation, tout reste visible.
export function useApparitions() {
  const racine = useRef(null);
  useLayoutEffect(() => {
    const el = racine.current;
    if (calme() || !('IntersectionObserver' in window)) return undefined;
    el.dataset.mouvement = '';
    const o = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { x.target.dataset.vu = ''; o.unobserve(x.target); } }), { rootMargin: '0px 0px -14% 0px' });
    el.querySelectorAll('[data-anime]').forEach((x) => o.observe(x));
    return () => o.disconnect();
  }, []);
  return racine;
}

// Fait défiler un nombre jusqu'à sa nouvelle valeur.
export function useNombre(cible, duree = 500) {
  const [n, setN] = useState(cible);
  const actuel = useRef(cible);
  useEffect(() => {
    const depart = actuel.current, t0 = performance.now();
    if (depart === cible) return undefined;
    if (calme()) { actuel.current = cible; setN(cible); return undefined; }
    let id = requestAnimationFrame(function pas(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / duree));
      actuel.current = k === 1 ? cible : depart + (cible - depart) * (1 - (1 - k) ** 3);
      setN(actuel.current);
      if (k < 1) id = requestAnimationFrame(pas);
    });
    return () => cancelAnimationFrame(id);
  }, [cible, duree]);
  return n;
}

// Un nombre qui monte depuis zéro à l'affichage.
export function useMontee(n, duree = 1100) {
  const [cible, setCible] = useState(() => (calme() ? n : 0));
  useEffect(() => { setCible(n); }, [n]);
  return useNombre(cible, duree);
}
