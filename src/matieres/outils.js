// Outils pour écrire les exercices des matières.
// Q : question à choix. La bonne réponse est TOUJOURS la première ; l'ordre est mélangé à l'affichage.
export const Q = (q, choix, s) => ({ q, choix, s });
// T : réponse à écrire. reponses = toutes les formes acceptées, la plus attendue en premier.
export const T = (q, reponses, s, a = '{0}') => ({ q, reponses, s, a });

function preparer(item, R) {
  if (item.reponses) return { q: item.q, a: item.a, txt: { 0: item.reponses }, v: [item.reponses[0]], s: item.s };
  const choix = [...item.choix];
  for (let i = choix.length - 1; i > 0; i--) { const j = R(0, i); [choix[i], choix[j]] = [choix[j], choix[i]]; }
  return { q: item.q, a: '{0}', qcm: true, sel: { 0: choix }, v: [item.choix[0]], s: item.s };
}

// Tire une question au hasard dans une liste.
export const banque = (liste) => (R) => preparer(liste[R(0, liste.length - 1)], R);

// Nombre écrit à la française, sans les erreurs d'arrondi de l'ordinateur.
export const f = (x) => String(+x.toFixed(6)).replace('.', ',').replace('-', '−');
// Même chose, avec un espace entre les milliers.
export const grand = (x) => f(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const net = (x) => +x.toFixed(6);

// Une étape de correction : ce qu'on fait, le calcul (une ligne ou plusieurs), pourquoi en une phrase courte, et un dessin.
export const E = (faire, calcul, pourquoi, dessin) => ({ faire, calcul: [].concat(calcul ?? []), pourquoi, dessin });
