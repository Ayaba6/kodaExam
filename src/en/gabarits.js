// Les modèles de questions des examens d'anglais. Les lignes et les barèmes viennent des gabarits de français.
import { E } from '../matieres/outils.js';
import { lignes as lignesFr } from '../fr/gabarits.js';

const enAnglais = (x) => ({ ...x, chapitre: x.chapitre.replace('fr-', 'en-') });
export const texte = (...l) => l.map((t) => `<p>${t}</p>`).join('');

// Une phrase à écrire : on accepte aussi les formes courtes ou longues (didn't, did not) et la phrase sans virgule.
const COURTES = [['did not', "didn't"], ['does not', "doesn't"], ['do not', "don't"], ['will not', "won't"], ['is not', "isn't"], ['are not', "aren't"], ['was not', "wasn't"], ['were not', "weren't"], ['had not', "hadn't"], ['she will', "she'll"], ['he will', "he'll"], ['they will', "they'll"], ['we will', "we'll"], ['you will', "you'll"], ['they would', "they'd"], ['she would', "she'd"], ['I would', "I'd"], ['they have', "they've"], ['has not', "hasn't"], ['have not', "haven't"], ['would not', "wouldn't"], ['should not', "shouldn't"], ['is singing', "'s singing"]];
export const ecrire = (...formes) => {
  const toutes = new Set(formes);
  for (const f of toutes) {
    for (const [longue, courte] of COURTES) for (const [a, b] of [[longue, courte], [courte, longue]]) if (new RegExp(`(^|\\s)${a}(\\s|$)`).test(f)) toutes.add(f.replace(a, b));
    if (/[,:]/.test(f)) toutes.add(f.replace(/[,:]/g, ''));
  }
  return { formes: [...toutes] };
};
// Des lignes : [points, début, réponse, pourquoi]. Réponse à écrire : 'forme|autre forme'. Réponse à choisir : [bonne, fausses…].
export const lignes = (chapitre, p, q, l) => enAnglais(lignesFr(chapitre, `<b>${q}</b>`, l.map(([t, r, pourquoi]) => [p, t, typeof r === 'string' ? ecrire(...r.split('|')) : r, pourquoi])));
export const vraiFaux = (l) => {
  const x = lignes('reading', 0.5, 'Read the text. Are these statements True or False?', l.map(([t, v, pourquoi]) => [`${t}<br>`, v ? ['True', 'False'] : ['False', 'True'], pourquoi]));
  return { ...x, sel: Object.fromEntries(l.map((_, i) => [i, ['True', 'False']])) };
};
export const relier = (chapitre, p, q, l, enTrop) => lignes(chapitre, p, q, l.map(([t, r, pourquoi]) => [`${t} =`, [r, ...l.map((x) => x[1]).filter((o) => o !== r), ...enTrop], pourquoi]));
// Quatre réponses, la bonne en premier : fabrique.js la place.
export const choisir = (chapitre, q, choix, indice, pourquoi) => ({
  chapitre: `en-${chapitre}`, points: 0.5, q, a: '{0}', qcm: true, sel: { 0: choix }, v: [choix[0]],
  s: [E(chapitre === 'reading' ? 'Retrouve la phrase du texte' : 'Trouve l\'indice', undefined, indice), E('Donne la réponse', choix[0], pourquoi)],
});
const feuille = (chapitre, points, q, etape, sujet) => ({ chapitre: `en-${chapitre}`, points, trace: true, q, sujets: [{ chapitre: `en-${chapitre}`, ...sujet }], s: [E(etape[0], undefined, etape[1])] });
// Les questions ouvertes sur le texte : l'élève écrit sur sa feuille, puis compare. l : [points, question, où chercher, réponse possible].
export const repondre = (l) => feuille('answers', l.reduce((t, x) => t + x[0], 0),
  `<b>Read the text and answer in complete sentences.</b> Écris sur ta feuille.<br>${l.map(([p, q], i) => `${i + 1}. ${q} (${p} pt${p > 1 ? 's' : ''})`).join('<br>')}`,
  ['Compare tes réponses', 'D\'autres phrases sont possibles. L\'idée doit être la même.'],
  { titre: 'Tes réponses', plan: l.map((x) => x[2]), modele: l.map((x, i) => `${i + 1}. ${x[3]}`), grille: l.map(([p], i) => [`Réponse ${i + 1}`, p, 'Oui : idée juste et phrase complète. En partie : idée juste, mais phrase incomplète ou avec des fautes.']) });
const LANGUE = 'Peu de fautes : -s de he et she, temps des verbes, ordre des mots.';
// Le writing sur 4 points : une réponse et trois raisons. mots : [mini, maxi].
export const paragraphe = (mots, q, plan, modele) => ({ ...feuille('opinion', 4, `${q} <b>(${mots[0]} to ${mots[1]} words)</b><br>Écris sur ta feuille.`, ['Vérifie ton plan', 'Ta réponse, trois raisons, puis une phrase pour finir.'],
  { titre: 'Ton paragraphe', plan, modele: [modele], grille: [['Ta réponse', 0.5, 'On la comprend dès la première phrase.'], ...[1, 2, 3].map((n) => [`Idée ${n}`, 0.5, 'Elle est claire et différente des autres.']), ['Mots de liaison', 0.5, 'First, Moreover, Finally, That is why…'], ['Grammaire', 1, LANGUE], ['Longueur', 0.5, `Entre ${mots[0]} et ${mots[1]} mots.`]] }), mots });
// Le writing de 2026, sur 6 points : une situation et trois consignes.
export const situation = (contexte, consignes, plan, modele) => ({ ...feuille('situation', 6, `${contexte}<br><b>Write a message of 70 to 80 words to your friend in which you:</b><br>${consignes.map((c, i) => `${i + 1}. ${c}`).join(' ;<br>')}.<br>Écris sur ta feuille.`, ['Vérifie ton plan', 'Un début, une partie pour chaque consigne, puis une formule de fin.'],
  { titre: 'Ton message', plan, modele, grille: [['Forme du message', 0.5, 'Dear… au début, une formule et ton prénom à la fin.'], ...consignes.map((_, i) => [`Consigne ${i + 1}`, 1, 'Tu as fait ce qui est demandé, avec une idée claire.']), ['Grammaire', 1.5, LANGUE], ['Mots de liaison et longueur', 1, 'First, Then, Finally… et 70 à 80 mots.']] }), mots: [70, 80] });

// Les sujets Kodaexam. Une question de grammaire : le chapitre, deux lignes, et la consigne habituelle de ce chapitre.
const TEMPS = 'Put the verbs into the correct tense.';
const CONSIGNES = {
  present: TEMPS, past: TEMPS, continuous: TEMPS, perfect: TEMPS, pluperfect: TEMPS, future: TEMPS, conditionals: TEMPS, irregular: TEMPS,
  prepositions: 'Choose the correct preposition.', passive: 'Turn each sentence into the passive voice.', relatives: 'Complete with “who”, “which”, “whom” or “whose”.',
  reported: 'Put these sentences into indirect speech.', tags: 'Complete the tag questions.', comparatives: 'Write the correct form of the adjectives.', verbforms: 'Write the correct form of the verbs.',
  modals: 'Rewrite with the correct equivalent of the verb in brackets.', nouns: 'Put the words in brackets into the plural.', quantifiers: 'Choose the correct quantifier.', pronouns: 'Choose the correct pronoun.',
  makedo: 'Complete with “make” or “do”.', exclamations: 'Complete with “how” or “what”.', articles: 'Choose the correct article.', linkers: 'Choose the correct linking word.', short: 'Choose the correct short answer.',
};
export const g = (chapitre, l, q = CONSIGNES[chapitre]) => lignes(chapitre, 0.5, q, l);
export const aide = (t) => `<b>Vocabulary.</b> ${t}`;
// Format 2026 : 6, 4, 4 et 6 points.
export const nouveau = (titre, paragraphes, vocabulaire, { vf, relie: [paires, enTrop], rep, syn, adj, compl, qcm, gram, w }) => () => ({ titre, texte: texte(...paragraphes, aide(vocabulaire)), parties: [
  ['Comprehension', [vraiFaux(vf), relier('reading', 0.5, 'Match each expression with its definition.', paires, [enTrop]), repondre(rep.map((x, i) => [i === 1 ? 2 : 1, ...x]))]],
  ['Vocabulary', [
    lignes('synonyms', 0.5, 'Replace the words in bold with their synonyms from the text. Write only the synonym.', syn),
    lignes('words', 0.5, `Find in the text the ${adj[0]} deriving from these words.`, adj[1]),
    lignes(compl[0], 0.5, 'Complete with a word from the text.', compl[1]),
    ...qcm.map(([chapitre, q, choix, indice, pourquoi]) => choisir(chapitre, `Choose the correct word: “${q.replace(/“/g, '‘').replace(/”/g, '’')}”`, choix, indice, pourquoi)),
  ]],
  ['Grammar', gram.map((x) => g(...x))], ['Writing', [situation(...w)]],
] });
// Format de 2014 à 2025 : 8, 2, 6 et 4 points.
export const ancien = (titre, paragraphes, vocabulaire, { choix, vf, rep, voc, gram, w }) => () => ({ titre, texte: texte(...paragraphes, aide(vocabulaire)), parties: [
  ['Comprehension', [...choix.map((x) => choisir('reading', ...x)), vraiFaux(vf), repondre(rep.map((x, i) => [i === 2 ? 2 : 1, ...x]))]],
  ['Vocabulary', voc.map(([chapitre, q, l]) => lignes(chapitre, 0.5, q, l))], ['Grammar', gram.map((x) => g(...x))], ['Writing', [paragraphe(...w)]],
] });
