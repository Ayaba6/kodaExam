// Des questions d'examen à paramètres, pour écrire les sujets blancs (sujets.js).
// Le modèle vient des vrais sujets : même notion, même difficulté. Les phrases et les nombres sont les nôtres.
// points = barème de la question. bareme = [nombre de cases, points] pour chaque morceau noté à part. trace = à faire sur papier.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { tirage } from './generateurs.js';
import { choix, f, ligneCarre, n, net, pa, point, rt, somme } from './outils.js';

const vec = (x) => `<span class="vec">${x}</span>`;
const NEGATIF = 'Si un nombre est négatif, écris le signe − dans la case.';
export const deux = (a, b) => somme([a, 'x'], [b, '']); // 2x − 5
const quatre = (graine, q, propositions, s) => choix(tirage(graine)[0], q, propositions, s);
// Une ligne par valeur : le tableau tient sur un téléphone, sans défiler.
export const tableau = (titres, lignes) => `<table class="tab"><thead><tr>${titres.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${lignes.map((l) => `<tr>${l.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// Quelle droite a ce coefficient directeur ? droites : [a, b, c] pour ax + by + c = 0, la bonne en premier.
export function choisirDroite([p, q], droites, graine) {
  const [a, b, c] = droites[0], ec = ([x, y, z]) => `${somme([x, 'x'], [y, 'y'], [z, ''])} = 0`;
  return { chapitre: 'droites', points: 1, ...quatre(graine, `Quelle droite a pour coefficient directeur ${p}/${q} ?`, droites.map(ec), [
    E('Garde les y à gauche', `${somme([b, 'y'])} = ${deux(-a, -c)}`, 'Qui change de côté change de signe.'),
    E('Divise par le nombre devant y', `y = ${n(-a)}/${b} x + ${n(-c)}/${b}`),
    E('Lis le coefficient directeur', `${n(-a)}/${b} = ${p}/${q}`, 'C\'est le nombre devant x.'),
    E('Écris la réponse', ec(droites[0]), 'Fais pareil avec les autres : elles donnent un autre nombre.'),
  ]) };
}

// La bonne distance AB. faux : trois mauvaises réponses.
export function choisirDistance(A, B, faux, graine) {
  const X = B[0] - A[0], Y = B[1] - A[1], d2 = X * X + Y * Y, d = Math.sqrt(d2);
  return { chapitre: 'repere', points: 1, ...quatre(graine, `Dans un repère orthonormé, on donne A${point(...A)} et B${point(...B)}. La distance AB est égale à`, [Number.isInteger(d) ? String(d) : rt(d2), ...faux], [
    E('Calcule la première coordonnée du vecteur', `x<sub>B</sub> − x<sub>A</sub> = ${n(B[0])} − ${pa(A[0])} = ${n(X)}`, 'Arrivée moins départ.', dessin.repere({ A, B }, [['A', 'B', 'var(--red)']], [], { marches: ['A', 'B'] })),
    E('Calcule la deuxième coordonnée', `y<sub>B</sub> − y<sub>A</sub> = ${n(B[1])} − ${pa(A[1])} = ${n(Y)}`),
    E('Mets les deux coordonnées au carré', [`${pa(X)}² = ${X * X}`, `${pa(Y)}² = ${Y * Y}`], 'Un carré n\'est jamais négatif.'),
    E('Additionne, puis prends la racine', [`AB² = ${X * X} + ${Y * Y} = ${d2}`, `AB = ${rt(d2)}${Number.isInteger(d) ? ` = ${d}` : ''}`], 'On additionne les carrés, pas les nombres.'),
  ]) };
}

// Ensemble de définition de h(x) = haut / [(x − p)(ax + b)]. sol : l'autre valeur interdite, écrite. faux : trois mauvais ensembles.
export function choisirDomaine(haut, p, [a, b], sol, faux, graine) {
  const bas = `(${deux(1, -p)})(${deux(a, b)})`, ens = (x) => `ℝ \\ {${x}}`;
  return { chapitre: 'rationnelles', points: 1, ...quatre(graine, `h est la fonction rationnelle définie par h(x) = ${haut} / [${bas}]. Son ensemble de définition est`, [`${sol} ; ${n(p)}`, ...faux].map(ens), [
    E('Rappelle-toi la règle', 'On ne peut pas diviser par 0', 'Seul le bas compte. Le haut ne sert pas ici.'),
    E('Écris le dénominateur égal à 0', `${bas} = 0`, 'Une des deux parenthèses vaut 0.'),
    E('Résous pour chaque parenthèse', [`${deux(1, -p)} = 0 donne x = ${n(p)}`, `${deux(a, b)} = 0 donne x = ${sol}`]),
    E('Écris la réponse', `h n'est pas définie pour x = ${sol} et x = ${n(p)}`, 'On enlève ces deux nombres.'),
  ]) };
}

// (√m − k) / (√m + k) sans racine en bas, quand m − k² = 1.
export function choisirConjugue(m, k, faux, graine) {
  const r = rt(m), h = m + k * k, rep = `${h} − ${2 * k}${r}`;
  return { chapitre: 'denominateur', points: 1, ...quatre(graine, `A = (${r} − ${k}) / (${r} + ${k}). Le nombre A est égal à`, [rep, ...faux(r, h, 2 * k)], [
    E('Trouve l\'expression conjuguée', `${r} − ${k}`, 'On change le signe du milieu, en bas.'),
    E('Multiplie en haut et en bas', [`En haut : (${r} − ${k})(${r} − ${k}) = (${r} − ${k})²`, `En bas : (${r} + ${k})(${r} − ${k})`], 'Le quotient ne change pas.'),
    E('Développe le haut', [`(${r} − ${k})² = ${m} − ${2 * k}${r} + ${k * k}`, `(${r} − ${k})² = ${rep}`], '(A − B)² = A² − 2AB + B².'),
    E('Calcule en bas', `(${r})² − ${k}² = ${m} − ${k * k} = 1`, '(A − B)(A + B) = A² − B².'),
    E('Écris la réponse', `A = ${rep}`, 'Diviser par 1 ne change rien.'),
  ]) };
}

// La classe modale d'un tableau. classes : [début, fin].
export function choisirClasse(debut, noms, classes, eff, faux, graine) {
  const c = ([a, b]) => `[${a} ; ${b}[`, max = Math.max(...eff), i = eff.indexOf(max);
  return { chapitre: 'classes', points: 1, ...quatre(graine, `${debut}${tableau(noms, classes.map((x, k) => [c(x), eff[k]]))}La classe modale de cette série est`, [i, ...faux].map((k) => c(classes[k])), [
    E('Repère le plus grand effectif', `C'est ${max}`, 'On regarde la colonne des effectifs.', dessin.barres(classes.map(([a, b]) => `${a} à ${b}`), eff, [i], 'Effectifs')),
    E('Lis sa classe', `La classe modale est ${c(classes[i])}`, 'On donne la classe, pas l\'effectif.'),
  ]) };
}

// x objets à p, y objets à q : écrire le système (0,5), puis le résoudre (0,5).
export function systemeConcret(histoire, x, y, p, q, [nomX, nomY]) {
  const T = x + y, S = p * x + q * y;
  return { chapitre: 'systemes', points: 1, bareme: [[4, 0.5], [2, 0.5]], q: `${histoire(T, S)} Écris le système d'équations que x et y vérifient, puis trouve x et y.`, a: 'x + y = {0}<br>{1}x + {2}y = {3}<br>x = {4} et y = {5}', v: [T, p, q, S, x, y], s: [
    E('Dis ce que tu cherches', [`x = nombre de ${nomX}`, `y = nombre de ${nomY}`]),
    E('Traduis en deux équations', [`x + y = ${T}`, `${p}x + ${q}y = ${S}`], 'D\'abord le nombre d\'engins, puis les roues.'),
    E('Exprime x avec y', `x = ${T} − y`, 'L\'équation la plus simple.'),
    E('Remplace x dans la deuxième équation', [`${p}(${T} − y) + ${q}y = ${S}`, `${p * T} − ${p}y + ${q}y = ${S}`, `${somme([q - p, 'y'])} = ${S} − ${p * T} = ${S - p * T}`], 'Il ne reste que y à trouver.'),
    E('Calcule y, puis x', [`y = ${y}`, `x = ${T} − ${y} = ${x}`], `Vérifie : ${p} × ${x} + ${q} × ${y} = ${S}.`),
  ] };
}

// L'antécédent de 0 par f(x) = −p/q x + b.
export function antecedentZero(p, q, b) {
  const x = q * b / p;
  return { chapitre: 'affines-images', points: 1, q: `f est l'application affine définie par f(x) = −${p}/${q} x + ${b}. Trouve l'antécédent de 0 par f.`, a: 'x = {0}', v: [x], s: [
    E('Écris l\'équation', `−${p}/${q} x + ${b} = 0`, 'L\'antécédent : on connaît f(x), on cherche x.'),
    E('Range et réduis', `−${p}/${q} x = −${b}`, 'Le nombre change de côté, donc de signe.'),
    E('Enlève la fraction', `−${p}x = −${b * q}`, `On multiplie les deux côtés par ${q}.`),
    E('Divise et réponds', `x = −${b * q} / (−${p}) = ${x}`, `Vérifie : −${p}/${q} × ${x} + ${b} = 0.`),
  ] };
}

// Hypoténuse avec un angle de 30° : EFG rectangle en E, EF = k√3.
export function hypotenuse30(k) {
  const r = rt(3), fig = (c) => dessin.rectangle({ noms: ['E', 'G', 'F'], angle: 'F', ...c });
  return { chapitre: 'trigo-exactes', points: 1, q: `EFG est un triangle rectangle en E. L'angle F mesure 30° et EF = ${k}${r} cm. On donne cos 30° = ${r} / 2. Calcule FG.${fig({ cotes: { EF: `${k}√3 cm`, FG: '?' } }).replace('fig e-dessin', 'fig')}`, a: 'FG = {0} cm', v: [2 * k], s: [
    E('Repère les trois côtés', ['Adjacent à F : EF', 'Hypoténuse : FG'], 'On regarde depuis l\'angle F.', fig({ vif: ['EF', 'FG'], cotes: { EF: 'adjacent', FG: 'hypoténuse' } })),
    E('Écris la formule', 'cos F = EF / FG', 'Cosinus = adjacent / hypoténuse.'),
    E('Isole ce que tu cherches', 'FG = EF / cos F', 'FG et cos F échangent leurs places.'),
    E('Remplace par les nombres', `FG = ${k}${r} × 2 / ${r}`, 'Pour diviser par une fraction, on la retourne.'),
    E('Calcule et réponds', `FG = ${k} × 2 = ${2 * k} cm`, 'Les deux racines de 3 se simplifient.'),
  ] };
}

// Pyramide SABCD à base carrée de centre O : AC = 2p√m et AS = q√w. Nature de AOS, puis hauteur SO.
export function hauteurPyramide(p, m, q, w) {
  const demi = p * p * m, cote = q * q * w, h = Math.sqrt(cote - demi);
  return { chapitre: 'solides-longueurs', points: 1, bareme: [[1, 0.5], [1, 0.5]], q: `SABCD est une pyramide. Sa base est le carré ABCD de centre O et sa hauteur est [SO]. AC = ${2 * p}${rt(m)} cm et AS = ${q}${rt(w)} cm. Quelle est la nature du triangle AOS ? Calcule ensuite la hauteur SO.${dessin.pyramideNommee().replace('fig e-dessin', 'fig')}`, a: 'AOS est {0}<br>SO = {1} cm', sel: { 0: ['équilatéral', 'isocèle en O', 'rectangle en O', 'rectangle en S'] }, v: ['rectangle en O', h], s: [
    E('Trouve le triangle rectangle', ['[SO] est la hauteur de la pyramide', 'AOS est rectangle en O'], 'La hauteur est perpendiculaire à la base.', dessin.pyramideNommee(true)),
    E('Calcule la moitié de la diagonale', `AO = ${2 * p}${rt(m)} / 2 = ${p}${rt(m)} cm`, 'O est le milieu de [AC].'),
    E('Écris le théorème de Pythagore', 'AS² = AO² + SO²', '[AS] est l\'hypoténuse.'),
    E('Remplace par les nombres', [`AS² = ${q}² × ${w} = ${cote}`, `AO² = ${p}² × ${m} = ${demi}`, `${cote} = ${demi} + SO²`]),
    E('Isole ce que tu cherches', `SO² = ${cote} − ${demi} = ${h * h}`),
    E('Prends la racine carrée', `SO = ${rt(h * h)} = ${h} cm`),
  ] };
}

// (ax − b)² développé, plus (cx + d) × (−2)(ax − b) développé : trouver le facteur caché.
export function factoriserCache(a, b, c, d) {
  const F = deux(a, -b), P = `${somme([a * a, 'x²'], [-2 * a * b, 'x'], [b * b, ''])}`, G = `${2 * b} − ${2 * a}x`, u = a - 2 * c, w = -b - 2 * d;
  return { chapitre: 'factoriser', points: 1, q: `P(x) = ${P} + (${deux(c, d)})(${G}). Écris P(x) sous la forme d'un produit de deux facteurs.`, a: `P(x) = (${a}x + {0})({1}x + {2})`, note: NEGATIF, v: [-b, u, w], s: [
    E('Reconnais la forme', `${P} = (${F})²`, 'A² − 2AB + B² = (A − B)².'),
    E('Cherche la même parenthèse', `${G} = −2(${F})`, 'On met −2 en facteur.'),
    E('Remplace dans P(x)', `P(x) = (${F})² − 2(${F})(${deux(c, d)})`, `(${F}) est dans les deux termes.`),
    E('Mets-le devant', `P(x) = (${F})[(${F}) − 2(${deux(c, d)})]`),
    E('Réduis le crochet', [`${F} − ${2 * c}x − ${2 * d}`, `Il reste ${deux(u, w)}`], '−2 multiplie les deux termes.'),
    E('Écris la réponse', `P(x) = (${F})(${deux(u, w)})`, 'C\'est un produit : c\'est bien factorisé.'),
  ] };
}

export function angleInscrit(nom, centre) {
  return { chapitre: 'angles', points: 1, q: `L'angle ${nom} est inscrit dans un cercle. L'angle au centre qui intercepte le même arc mesure ${centre}°. Calcule l'angle ${nom}.`, a: `${nom} = {0}°`, v: [centre / 2], s: [
    E('Écris la règle', 'Angle inscrit = angle au centre / 2', 'Ils interceptent le même arc (en vert).', dessin.cercle('deux', { centre: `${centre}°`, inscrit: '?' })),
    E('Calcule', `${nom} = ${centre} / 2 = ${centre / 2}°`, 'L\'angle inscrit est le plus petit.'),
  ] };
}

// u(ka + p ; y) = v(x ; b + r) : trouver a et b.
export function vecteursEgaux(k, p, y, x, r) {
  const a = (x - p) / k, b = y - r, ga = somme([k, 'a'], [p, '']), db = somme([1, 'b'], [r, '']);
  return { chapitre: 'vecteurs-calcul', points: 1, q: `On donne les vecteurs ${vec('u')}(${ga} ; ${n(y)}) et ${vec('v')}(${n(x)} ; ${db}). Trouve les nombres a et b pour que ${vec('u')} et ${vec('v')} soient égaux.`, a: 'a = {0} et b = {1}', note: NEGATIF, v: [a, b], s: [
    E('Écris les deux égalités', [`${ga} = ${n(x)}`, `${db} = ${n(y)}`], 'Vecteurs égaux : même x et même y.'),
    E('Résous la première équation', [`${somme([k, 'a'])} = ${n(x)} ${p < 0 ? '+' : '−'} ${Math.abs(p)} = ${n(x - p)}`, `a = ${n(x - p)} / ${k} = ${n(a)}`]),
    E('Résous la deuxième équation', `b = ${n(y)} ${r < 0 ? '+' : '−'} ${Math.abs(r)} = ${n(b)}`),
    E('Écris la réponse', `a = ${n(a)} et b = ${n(b)}`),
  ] };
}

// Exercice de 4 points : un triangle ABC rectangle en A, puis son cercle circonscrit.
export function exerciceTriangle(A, B, C) {
  const pts = { A, B, C }, u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]], AB = Math.hypot(...u), AC = Math.hypot(...v), BC = Math.hypot(C[0] - B[0], C[1] - B[1]);
  const I = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], r = BC / 2, cotes = [['A', 'B'], ['A', 'C'], ['B', 'C']], va = ([x, y]) => `va à ${n(x)}, puis ${y < 0 ? 'descends' : 'monte'} à ${n(y)}`;
  const coord = (nom, P, w) => [`x : ${n(P[0])} − ${pa(A[0])} = ${n(w[0])}`, `y : ${n(P[1])} − ${pa(A[1])} = ${n(w[1])}`, `${vec(nom)}${point(...w)}`];
  return { contexte: `Le plan est muni d'un repère orthonormé (unité : 1 cm). On donne les points A${point(...A)}, B${point(...B)} et C${point(...C)}.`, questions: [
    { chapitre: 'repere', points: 0.75, trace: true, q: 'Place les points A, B et C dans un repère, sur ta feuille.', s: [E('Place chaque point', ['A', 'B', 'C'].map((x) => `${x} : ${va(pts[x])}`), 'D\'abord x, sur l\'axe horizontal. Ensuite y.', dessin.repere(pts))] },
    { chapitre: 'cercle', points: 0.5, bareme: [[1, 0.25], [1, 0.25]], q: 'Calcule les distances AB et AC.', a: 'AB = {0}<br>AC = {1}', v: [AB, AC], s: [E('Calcule AB²', ligneCarre('AB', A, B)), E('Calcule AC²', ligneCarre('AC', A, C)), E('Prends la racine carrée', [`AB = ${rt(AB * AB)} = ${AB}`, `AC = ${rt(AC * AC)} = ${AC}`])] },
    { chapitre: 'orthogonaux', points: 1, bareme: [[2, 0.25], [2, 0.25], [1, 0.5]], q: `Montre que les vecteurs ${vec('AB')} et ${vec('AC')} sont orthogonaux.`, a: `${vec('AB')} ( {0} ; {1} )<br>${vec('AC')} ( {2} ; {3} )<br>x × x' + y × y' = {4}`, note: NEGATIF, v: [...u, ...v, 0], s: [
      E('Calcule les coordonnées de AB', coord('AB', B, u), 'Arrivée moins départ.'), E('Calcule les coordonnées de AC', coord('AC', C, v)),
      E('Multiplie les x, puis les y', [`${n(u[0])} × ${pa(v[0])} = ${n(net(u[0] * v[0]) || 0)}`, `${n(u[1])} × ${pa(v[1])} = ${n(net(u[1] * v[1]) || 0)}`], 'Les x ensemble, les y ensemble.'),
      E('Additionne les deux produits', `${n(u[0] * v[0] || 0)} + ${pa(u[1] * v[1] || 0)} = 0`), E('Conclus', `${vec('AB')} et ${vec('AC')} sont orthogonaux`, 'La somme est 0.')] },
    { chapitre: 'cercle', points: 0.5, q: 'Quelle est la nature du triangle ABC ?', a: 'ABC est {0}', sel: { 0: ['équilatéral', 'rectangle en A', 'rectangle en B', 'rectangle en C'] }, v: ['rectangle en A'], s: [E('Utilise la question d\'avant', `${vec('AB')} et ${vec('AC')} sont orthogonaux`, 'Donc (AB) et (AC) sont perpendiculaires.'), E('Conclus', 'ABC est rectangle en A', 'A est le point commun aux deux droites.', dessin.repere(pts, [['A', 'B'], ['A', 'C'], ['B', 'C', 'var(--red)']]))] },
    { chapitre: 'cercle', points: 0.5, q: 'On considère le cercle circonscrit au triangle ABC. Trouve les coordonnées de son centre I.', a: 'I ( {0} ; {1} )', note: NEGATIF, v: I, s: [E('Rappelle-toi la règle', 'I est le milieu de l\'hypoténuse [BC]', 'Vrai pour tout triangle rectangle.'), E('Calcule le centre I', [`x : (${n(B[0])} + ${pa(C[0])}) / 2 = ${n(I[0])}`, `y : (${n(B[1])} + ${pa(C[1])}) / 2 = ${n(I[1])}`, `I${point(...I)}`], 'Moyenne des x, moyenne des y.', dessin.repere({ ...pts, I }, cotes))] },
    { chapitre: 'cercle', points: 0.5, q: 'Calcule le rayon du cercle circonscrit au triangle ABC.', a: 'Rayon = {0}', v: [r], s: [E('Calcule le diamètre', [ligneCarre('BC', B, C), `BC = ${rt(BC * BC)} = ${BC}`], 'Le diamètre, c\'est [BC].'), E('Divise par 2 pour avoir le rayon', `Rayon = ${BC} / 2 = ${f(r)}`, 'Rayon = diamètre / 2.')] },
    { chapitre: 'cercle', points: 0.25, trace: true, q: 'Construis ce cercle dans le même repère, au compas.', s: [E('Trace le cercle', ['Pose la pointe du compas sur I', `Ouvre le compas de ${f(r)} cm`], 'Le cercle doit passer par A, B et C.', dessin.repere({ ...pts, I }, cotes, [], { cercle: [...I, r] }))] },
  ] };
}

// Exercice de 4 points : f(x) = |1/2 x + p| + |1/2 x − q|, avec p et q positifs.
export function exerciceValeursAbsolues(p, q) {
  const g = -2 * p, d = 2 * q, haut = p + q, h = '1/2 x', A = `${h} + ${p}`, B = `${h} − ${q}`, x0 = g - 2, x3 = d + 2, gauche = deux(-1, q - p), droite = deux(1, p - q), v0 = -x0 + q - p, v3 = x3 + p - q;
  return { contexte: `On considère l'application f définie par f(x) = |${A}| + |${B}|.`, questions: [
    { chapitre: 'sans-barres', points: 1.5, bareme: [[2, 0.5], [1, 0.5], [2, 0.5]], q: 'Écris f(x) sans les barres de valeur absolue, sur chaque intervalle.', a: `Si x ≤ ${n(g)} : f(x) = {0}x + {1}<br>Si ${n(g)} ≤ x ≤ ${d} : f(x) = {2}<br>Si x ≥ ${d} : f(x) = {3}x + {4}`, note: NEGATIF, v: [-1, q - p, haut, 1, p - q], s: [
      E('Cherche où chaque intérieur vaut 0', [`${A} = 0 donne x = ${n(g)}`, `${B} = 0 donne x = ${d}`], 'C\'est là que les signes changent.'),
      E('À gauche : les deux sont négatifs', [`f(x) = −${h} − ${p} − ${h} + ${q}`, `f(x) = ${gauche}`], 'On change tous les signes.'),
      E('Au milieu : un seul est négatif', [`f(x) = ${h} + ${p} − ${h} + ${q}`, `f(x) = ${haut}`], 'Les x s\'annulent : f est constante.'),
      E('À droite : les deux sont positifs', [`f(x) = ${h} + ${p} + ${h} − ${q}`, `f(x) = ${droite}`], 'On enlève les barres, sans rien changer.'),
      E('Écris la réponse', [`Si x ≤ ${n(g)} : f(x) = ${gauche}`, `Si ${n(g)} ≤ x ≤ ${d} : f(x) = ${haut}`, `Si x ≥ ${d} : f(x) = ${droite}`], 'Une écriture pour chaque intervalle.')] },
    { chapitre: 'affines-intervalles', points: 0.5, bareme: [[1, 0.25], [1, 0.25]], q: `Donne le sens de variation de f pour x ≤ ${n(g)}, puis pour x ≥ ${d}.`, a: `Si x ≤ ${n(g)}, f est {0}<br>Si x ≥ ${d}, f est {1}`, sel: { 0: ['croissante', 'décroissante', 'constante'], 1: ['croissante', 'décroissante', 'constante'] }, v: ['décroissante', 'croissante'], s: [
      E('Regarde le nombre devant x', [`f(x) = ${gauche} : c'est −1`, `f(x) = ${droite} : c'est 1`], 'Son signe donne le sens.'),
      E('Conclus', [`Si x ≤ ${n(g)}, f est décroissante`, `Si x ≥ ${d}, f est croissante`], 'Négatif : elle descend. Positif : elle monte.')] },
    { chapitre: 'affines-intervalles', points: 1, bareme: [[1, 0.25], [1, 0.25], [1, 0.25], [1, 0.25]], q: `Calcule f(${n(x0)}), f(${n(g)}), f(${d}) et f(${x3}).`, a: `f(${n(x0)}) = {0}<br>f(${n(g)}) = {1}<br>f(${d}) = {2}<br>f(${x3}) = {3}`, v: [v0, haut, haut, v3], s: [
      E('Prends le morceau de gauche', `f(${n(x0)}) = −${pa(x0)} ${q - p < 0 ? '−' : '+'} ${Math.abs(q - p)} = ${v0}`, `${n(x0)} est plus petit que ${n(g)}.`),
      E('Prends le morceau du milieu', [`f(${n(g)}) = ${haut}`, `f(${d}) = ${haut}`], 'Au milieu, f ne change pas.'),
      E('Prends le morceau de droite', `f(${x3}) = ${x3} ${p - q < 0 ? '−' : '+'} ${Math.abs(p - q)} = ${v3}`, `${x3} est plus grand que ${d}.`)] },
    { chapitre: 'affines-intervalles', points: 1, trace: true, q: 'Représente f dans un repère orthonormé, sur ta feuille (unité : 1 cm).', s: [
      E('Place les quatre points', [`D${point(x0, v0)} et E${point(g, haut)}`, `F${point(d, haut)} et G${point(x3, v3)}`], 'Ce sont les images de la question d\'avant.'),
      E('Relie les points à la règle', ['De D à E, puis de E à F, puis de F à G', 'Continue après D et après G'], 'Trois morceaux, sans lever le crayon.', dessin.repere({ D: [x0, v0], E: [g, haut], F: [d, haut], G: [x3, v3] }, [['D', 'E', 'var(--red)'], ['E', 'F', 'var(--red)'], ['F', 'G', 'var(--red)']]))] },
  ] };
}
