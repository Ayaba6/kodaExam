// Les modèles de questions des examens de français. Une question : { chapitre, points, q, a, v, sel ou txt, bareme, s }.
import { E } from '../matieres/outils.js';

const LETTRES = 'abcdefghij', ordre = (l) => [...new Set(l)].sort((a, b) => a.localeCompare(b, 'fr'));
const question = (chapitre, points, reste) => ({ chapitre: `fr-${chapitre}`, points, ...reste });
const somme = (l) => Math.round(l.reduce((t, x) => t + x, 0) * 100) / 100;

// Quatre réponses, la bonne en premier : fabrique.js la place.
export const choisir = (chapitre, points, q, choix, regle, pourquoi) => question(chapitre, points, { q, a: '{0}', qcm: true, sel: { 0: choix }, v: [choix[0]], s: [E('Pense à la règle', undefined, regle), E('Donne la réponse', choix[0], pourquoi)] });
// Une réponse à écrire : toutes les formes acceptées, la plus attendue en premier.
export const ecrit = (...formes) => ({ formes });
// Des lignes : [points, début de la ligne, réponse, pourquoi]. Réponse : ecrit(…), ou une liste de choix, la bonne en premier.
export function lignes(chapitre, q, l) {
  const lettre = (i) => (l.length > 1 ? `${LETTRES[i]}) ` : ''), bon = (r) => (r.formes ?? r)[0];
  const garde = (f) => Object.fromEntries(l.flatMap(([, , r], i) => (f(r) ? [[i, f(r)]] : [])));
  const sel = garde((r) => !r.formes && (r.length === 2 && ordre(r).join() === 'Faux,Vrai' ? ['Vrai', 'Faux'] : r.length === 2 && ordre(r).join() === 'Non,Oui' ? ['Oui', 'Non'] : ordre(r))), txt = garde((r) => r.formes);
  return question(chapitre, somme(l.map((x) => x[0])), {
    q, a: l.map(([, t], i) => `${lettre(i)}${t ? `${t} ` : ''}{${i}}`).join('<br>'), v: l.map((x) => bon(x[2])),
    ...(Object.keys(sel).length ? { sel } : {}), ...(Object.keys(txt).length ? { txt } : {}), bareme: l.map(([p]) => [1, p]),
    s: l.map(([, t, r, pourquoi], i) => E(l.length > 1 ? `Ligne ${LETTRES[i]}` : 'Écris la réponse', bon(r), pourquoi)),
  });
}
export const vraiFaux = (chapitre, p, l, q = 'Vrai ou faux ?') => lignes(chapitre, q, l.map(([t, v, r]) => [p, `${t} :`, v ? ['Vrai', 'Faux'] : ['Faux', 'Vrai'], r]));
export const ouiNon = (chapitre, p, q, l) => lignes(chapitre, q, l.map(([t, v, r]) => [p, `${t} :`, v ? ['Oui', 'Non'] : ['Non', 'Oui'], r]));
// Deux listes à relier. La deuxième contient des mots en trop.
export const relier = (chapitre, p, q, l, enTrop = []) => lignes(chapitre, q, l.map(([t, r, pourquoi]) => [p, `${t} :`, [r, ...l.map((x) => x[1]).filter((x) => x !== r), ...enTrop], pourquoi]));
// Nature et fonction des mots en gras : [mot, nature, fonction, pourquoi]. p = points d'une réponse.
export function nature(p, l, natures = [], fonctions = []) {
  const N = ordre([...l.map((x) => x[1]), ...natures]), F = ordre([...l.map((x) => x[2]), ...fonctions]);
  return question('fonctions', p * 2 * l.length, {
    q: 'Donne la nature et la fonction de chaque mot ou groupe en gras dans le texte.', a: l.map(([m], i) => `<b>${m}</b> : nature {${2 * i}}<br>fonction {${2 * i + 1}}`).join('<br>'),
    v: l.flatMap((x) => [x[1], x[2]]), sel: Object.fromEntries(l.flatMap((_, i) => [[2 * i, N], [2 * i + 1, F]])), bareme: l.flatMap(() => [[1, p], [1, p]]),
    s: l.map(([m, n, f, pourquoi]) => E(`« ${m} »`, [n, f], pourquoi)),
  });
}

// La rédaction : l'élève écrit sur sa feuille, puis se note avec la grille de son sujet.
const FIN = (n, orthographe, presentation) => [['Conclusion', n, 'Elle finit le texte et ne répète pas l\'introduction.'], ['Orthographe et phrases', orthographe, 'Moins de 5 fautes : tout. De 5 à 10 : la moitié. Plus de 10 : rien.'], ['Présentation', presentation, 'Copie propre, un paragraphe par idée, une vingtaine de lignes.']];
// g : vrai pour une rédaction sur 30, faux pour une rédaction sur 20 (format 2026).
const fin = (g) => (g ? FIN(4, 5, 2) : FIN(3, 3, 1));
export const GRILLES = {
  argument: ['fr-argumenter', (g) => [['Introduction', g ? 4 : 3, 'Elle donne le sujet, puis ton avis.'], ...[1, 2, 3].map((n) => [`Idée ${n}`, g ? 4 : 3, 'Elle est claire et elle a un exemple.']), ['Mots de liaison', g ? 3 : 1, 'D\'abord, ensuite, enfin, donc…'], ...fin(g)]],
  causes: ['fr-argumenter', (g) => [['Introduction', g ? 4 : 3, 'Elle donne le sujet et montre que c\'est un problème.'], ...['Cause 1', 'Cause 2', 'Solution 1', 'Solution 2'].map((t) => [t, g ? 3 : 2, 'Elle est claire et expliquée.']), ['Mots de liaison', g ? 3 : 2, 'D\'abord, ensuite, enfin, donc…'], ...fin(g)]],
  dialogue: ['fr-debat', (g) => [['Introduction', g ? 4 : 3, 'On sait qui parle, où, et de quoi.'], ['Nombre de répliques', g ? 4 : 2, 'Chaque personne parle au moins autant de fois que demandé.'], ['Des raisons', g ? 8 : 5, 'Chacun explique, et répond à l\'autre.'], ['Forme du dialogue', 3, 'Tirets, guillemets et verbes de parole.'], ...fin(g)]],
  recit: ['fr-suite', (g) => [['Introduction', g ? 4 : 3, 'On sait qui, où et quand.'], ['Les actions', g ? 6 : 4, 'Elles se suivent dans un ordre clair.'], ['Ce que le sujet demande', g ? 6 : 4, 'Relis la consigne : tout y est.'], ['Les temps', g ? 3 : 2, 'Imparfait pour le décor, passé simple ou passé composé pour les actions.'], ...fin(g)]],
  scene: ['fr-dialogue', (g) => [['Introduction', g ? 4 : 3, 'On sait qui, où et quand.'], ['Les actions', g ? 6 : 4, 'Elles se suivent dans un ordre clair.'], ['Le dialogue', g ? 6 : 4, 'Il fait avancer l\'histoire. Tirets et guillemets sont bien placés.'], ['Les temps', g ? 3 : 2, 'Le récit est au passé, les paroles sont au présent.'], ...fin(g)]],
  portrait: ['fr-portrait', (g) => [['Introduction', g ? 4 : 3, 'On sait qui est la personne et comment tu la connais.'], ['Portrait physique', g ? 5 : 3, 'Taille, visage, démarche, vêtements.'], ['Portrait moral', g ? 7 : 5, 'Chaque qualité est prouvée par une action.'], ['Verbes précis', g ? 3 : 2, 'Pas seulement « être » et « avoir ».'], ...fin(g)]],
  suite: ['fr-suite', (g) => [['Le début', g ? 4 : 3, 'Il part de la dernière phrase du texte.'], ['Personnages et lieu', g ? 5 : 3, 'Ce sont ceux du texte.'], ['Les temps', g ? 4 : 3, 'Les mêmes que dans le texte.'], ['Les actions', g ? 6 : 4, 'Il se passe quelque chose, dans un ordre clair.'], ...fin(g)]],
  lettre: ['fr-lettre', (g) => [['Lieu, date, salutation', g ? 4 : 3, 'En haut : le lieu et la date. Puis « Chère… », « Cher… ».'], ['Pourquoi tu écris', g ? 4 : 2, 'On le comprend dès les premières lignes.'], ['Ce que tu racontes', g ? 8 : 6, 'Tout ce que le sujet demande y est.'], ['Formule de fin et signature', g ? 3 : 2, '« Je t\'embrasse », puis ton prénom.'], ...fin(g)]],
  officielle: ['fr-lettre-officielle', (g) => [['Présentation de la lettre', g ? 4 : 3, 'Expéditeur, lieu, date, destinataire et objet.'], ['Ta demande', g ? 4 : 2, 'Elle est claire et polie.'], ['Tes raisons', g ? 8 : 6, 'Au moins deux raisons, avec un exemple.'], ['Formule de politesse', g ? 3 : 2, 'Complète, avec le même titre qu\'au début.'], ...fin(g)]],
};
// sujets : [{ type, titre, consigne, plan, modele }]. points : 30, ou 20 en 2026.
export const rediger = (points, sujets, consigne = points === 30 ? 'Choisis un seul des deux sujets. Écris environ 200 mots, soit 20 lignes.' : 'Choisis un seul des deux sujets. Écris 20 à 25 lignes, soit 200 à 250 mots.') => question(GRILLES[sujets[0].type][0].slice(3), points, {
  trace: true, q: `<p>${consigne}</p>${sujets.map((x, i) => `<p><b>Sujet ${i + 1}.</b> ${x.consigne}</p>`).join('')}`,
  sujets: sujets.map((x) => ({ titre: x.titre, chapitre: GRILLES[x.type][0], plan: x.plan, modele: x.modele, grille: GRILLES[x.type][1](points === 30) })),
  s: [E('Vérifie ton plan', undefined, 'Choisis ton sujet ci-dessous : tu verras le plan, un exemple et la grille.')],
});
// Un avis court, au 2nd tour. raisons : combien d'arguments, et leurs points.
export const avis = (points, q, [n, p], phrases, plan, modele) => question('argumenter', points, {
  trace: true, q, sujets: [{ titre: 'Ton avis', chapitre: 'fr-argumenter', plan, modele, grille: [['Ton avis', points - n * p - phrases, 'Il est donné dès la première phrase.'], ...Array.from({ length: n }, (_, i) => [`Raison ${i + 1}`, p, 'Elle est claire et différente des autres.']), ['Phrases et orthographe', phrases, 'Des phrases complètes, avec peu de fautes.']] }],
  s: [E('Vérifie ton plan', undefined, 'Un avis, des raisons, puis une phrase pour finir.')],
});
// La dictée : « | » sépare les morceaux lus par la voix. difficiles : [mot, pourquoi].
export const dicter = (titre, texte, difficiles) => question('dictee', 20, {
  trace: true, q: `<b>${titre}</b>. Écoute et écris sur ta feuille.`, dictee: texte.split('|').map((x) => x.trim()),
  s: [E('Compare avec le texte', texte.replace(/\s*\|\s*/g, ' ')), E('Les mots difficiles', difficiles.map(([m, r]) => `<b>${m}</b> : ${r}`), 'Souligne tes fautes, puis compte-les.')],
});

// Raccourcis des sujets Kodaexam. total : les points, partagés entre les lignes. Une ligne : [début, réponse, pourquoi].
// Réponse à écrire : 'forme|autre forme'. Réponse à choisir : [bonne, fausses…].
export const partage = (chapitre, total, q, l) => lignes(chapitre, q, l.map(([t, r, pourquoi]) => [total / l.length, t, typeof r === 'string' ? ecrit(...r.split('|')) : r, pourquoi]));
export const titrer = ([bon, ...faux], [raison, ...fausses], pourquoi) => lignes('comprendre', 'Donne un autre titre au texte.', [[1, 'Le meilleur titre :', [bon, ...faux], 'Un bon titre dit l\'idée principale.'], [2, 'La raison :', [raison, ...fausses], pourquoi]]);
export const prouver = ([a, b], q, reponse, idee, passages, pourquoi) => lignes('comprendre', q, [[a, 'Réponse :', reponse ? ['Oui', 'Non'] : ['Non', 'Oui'], idee], [b, 'Passage qui le prouve :', passages, pourquoi]]);
// Un sujet au format 2026. Les parties : orthographe, grammaire, vocabulaire, conjugaison, compréhension, puis deux sujets de rédaction.
export const nouveau = (titre, texte, o, g, v, j, c, r) => () => ({ titre, texte, parties: [['Orthographe', o], ['Grammaire', g], ['Vocabulaire', v], ['Conjugaison', j], ['Compréhension', c], ['Rédaction', [rediger(20, r)]]] });
// Un sujet au format du 2nd tour.
export const second = (titre, texte, g, v, c) => () => ({ titre, texte, parties: [['Grammaire', g], ['Vocabulaire', v], ['Compréhension', c]] });
export const texte = (...l) => l.map((t) => `<p>${t}</p>`).join('');
