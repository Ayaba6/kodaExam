// Chapitre 1 du programme, « Nombres réels » : intervalles, encadrements, distance et écriture sans les barres.
// Même principe que generateurs.js : la réponse et la correction sont calculées avec l'énoncé.
// Contenu à faire relire par le professeur de maths.
import { E } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { f, n, net, nonNul, pa, sg, somme } from './outils.js';

const NEGATIF = 'Si un nombre est négatif, écris le signe − dans la case.';
const CROCHETS = ['[', ']'], SIGNES = ['<', '≤'];
const html = (s) => (s === '<' ? '&lt;' : s === '>' ? '&gt;' : s);
// Crochet de gauche et de droite : fermé quand la borne est prise.
const gauche = (pris) => (pris ? '[' : ']'), droite = (pris) => (pris ? ']' : '[');
const bout = (pris) => (pris ? 'plein' : 'vide');
const inf = (pris) => (pris ? '≤' : '<'), sup = (pris) => (pris ? '≥' : '>');
const bornes = (a, ga, b, db) => `${gauche(ga)}${n(a)} ; ${n(b)}${droite(db)}`;
const prise = (x, pris) => `${n(x)} est ${pris ? 'pris' : 'exclu'}`;
// Bons nombres, mauvais crochets : on le dit.
const presque = (v, a, b, mot) => (v.filter((x) => typeof x === 'number').join() === [a, b].join() ? `Les nombres sont bons. Regarde ${mot}.` : '');

export const REELS = [
  { id: 'intervalles', g(R, P) {
    const cas = R(0, 4);
    if (cas === 0) { // une inégalité devient un intervalle
      const a = R(-9, 6), b = a + R(2, 9), ga = !!R(0, 1), db = !!R(0, 1);
      if (R(0, 2)) return { q: `Écris l'ensemble des réels x tels que ${n(a)} ${html(inf(ga))} x ${html(inf(db))} ${n(b)} sous forme d'intervalle.`, a: '{0} {1} ; {2} {3}', sel: { 0: CROCHETS, 3: CROCHETS }, v: [gauche(ga), a, b, droite(db)],
        near: (v) => presque(v, a, b, 'le sens des crochets'), s: [
          E('Lis les deux bornes', [`À gauche : ${n(a)}`, `À droite : ${n(b)}`]),
          E('Regarde si chaque borne est prise', [prise(a, ga), prise(b, db)], '≤ : la borne est prise. &lt; : elle est exclue.', dessin.axe([[a, bout(ga)], [b, bout(db)]], [a, b])),
          E('Écris l\'intervalle', `x ∈ ${bornes(a, ga, b, db)}`, 'Borne prise : le crochet se ferme sur elle.')] };
      const plus = !!R(0, 1), signe = plus ? sup(ga) : inf(ga);
      return { q: `Écris l'ensemble des réels x tels que x ${html(signe)} ${n(a)} sous forme d'intervalle.`, a: plus ? '{0} {1} ; +∞ {2}' : '{0} −∞ ; {1} {2}', sel: plus ? { 0: CROCHETS, 2: CROCHETS } : { 0: CROCHETS, 2: CROCHETS }, v: plus ? [gauche(ga), a, '['] : [']', a, droite(ga)],
        near: (v) => (v.includes(a) ? 'Le nombre est bon. Regarde le sens des crochets.' : ''), s: [
          E('Lis les deux bornes', plus ? [`À gauche : ${n(a)}`, 'À droite : +∞'] : ['À gauche : −∞', `À droite : ${n(a)}`], plus ? 'x peut être aussi grand qu\'on veut.' : 'x peut être aussi petit qu\'on veut.'),
          E('Regarde si chaque borne est prise', [prise(a, ga), `${plus ? '+∞' : '−∞'} est exclu`], 'L\'infini n\'est pas un nombre : jamais pris.', dessin.axe([[a, bout(ga)]], plus ? [a, Infinity] : [-Infinity, a])),
          E('Écris l\'intervalle', `x ∈ ${plus ? `${gauche(ga)}${n(a)} ; +∞[` : `]−∞ ; ${n(a)}${droite(ga)}`}`, 'Borne prise : le crochet se ferme sur elle.')] };
    }
    if (cas === 1) { // un intervalle devient une inégalité
      const a = R(-9, 6), b = a + R(2, 9), ga = !!R(0, 1), db = !!R(0, 1);
      return { q: `x ∈ ${bornes(a, ga, b, db)}. Écris cette phrase avec des inégalités.`, a: '{0} {1} x {2} {3}', sel: { 1: SIGNES, 2: SIGNES }, v: [a, inf(ga), inf(db), b], near: (v) => presque(v, a, b, 'les deux signes'), s: [
        E('Lis les deux crochets', [prise(a, ga), prise(b, db)], 'Un crochet fermé sur un nombre le prend.', dessin.axe([[a, bout(ga)], [b, bout(db)]], [a, b])),
        E('Choisis les deux signes', [`Pour ${n(a)} : ${html(inf(ga))}`, `Pour ${n(b)} : ${html(inf(db))}`], 'Pris : ≤. Exclu : &lt;.'),
        E('Écris l\'encadrement', `${n(a)} ${html(inf(ga))} x ${html(inf(db))} ${n(b)}`, 'Le plus petit nombre est à gauche.')] };
    }
    if (cas <= 3) { // a < kx + b ≤ c
      const k = P([-1, -2, -3, 2, 3]), b = nonNul(R, -7, 7), x1 = R(-6, 4), x2 = x1 + R(1, 6), ga = !!R(0, 1), db = !!R(0, 1);
      // bg et bd : bornes de l'énoncé. Avec k négatif, elles sont échangées.
      const [y1, y2, pg, pd] = k > 0 ? [k * x1, k * x2, ga, db] : [k * x2, k * x1, db, ga], [c, d] = [y1 + b, y2 + b], e = somme([k, 'x'], [b, '']), kx = somme([k, 'x']);
      return { q: `Résous dans ℝ : ${n(c)} ${html(inf(pg))} ${e} ${html(inf(pd))} ${n(d)}. Écris l'ensemble des solutions sous forme d'intervalle.`, a: 'S = {0} {1} ; {2} {3}', sel: { 0: CROCHETS, 3: CROCHETS }, v: [gauche(ga), x1, x2, droite(db)], near: (v) => presque(v, x1, x2, 'le sens des crochets'), s: [
        E('Laisse les x au milieu', [`À gauche : ${n(c)} ${sg(-b)} = ${n(y1)}`, `À droite : ${n(d)} ${sg(-b)} = ${n(y2)}`, `${n(y1)} ${html(inf(pg))} ${kx} ${html(inf(pd))} ${n(y2)}`], b < 0 ? `On ajoute ${-b} partout.` : `On enlève ${b} partout.`),
        E('Divise par le nombre devant x', [`${n(y1)} / ${pa(k)} = ${n(y1 / k + 0)}`, `${n(y2)} / ${pa(k)} = ${n(y2 / k + 0)}`], k > 0 ? `${k} est positif : l'ordre ne change pas.` : `${n(k)} est négatif : l'ordre s'inverse.`),
        E('Range du plus petit au plus grand', `${n(x1)} ${html(inf(ga))} x ${html(inf(db))} ${n(x2)}`, k > 0 ? 'Les bornes restent à leur place.' : 'Chaque borne change de place avec son signe.'),
        E('Écris l\'ensemble des solutions', `S = ${bornes(x1, ga, x2, db)}`, 'Toute la partie verte est solution.', dessin.axe([[x1, bout(ga)], [x2, bout(db)]], [x1, x2]))] };
    }
    // La partie commune à deux intervalles.
    const p = [R(-9, 0)]; for (let i = 0; i < 3; i++) p.push(p[i] + R(1, 4));
    const pris = p.map(() => !!R(0, 1)), dedans = !R(0, 2), paire = dedans ? [[0, 3], [1, 2]] : [[0, 2], [1, 3]], [I, J] = R(0, 1) ? paire : [paire[1], paire[0]];
    const ecrit = ([i, j]) => bornes(p[i], pris[i], p[j], pris[j]), ligne = ([i, j], nom) => [nom, [p[i], bout(pris[i])], [p[j], bout(pris[j])]];
    return { q: `I = ${ecrit(I)} et J = ${ecrit(J)}. Trouve I ∩ J, la partie commune aux deux intervalles.`, a: 'I ∩ J = {0} {1} ; {2} {3}', sel: { 0: CROCHETS, 3: CROCHETS }, v: [gauche(pris[1]), p[1], p[2], droite(pris[2])], near: (v) => presque(v, p[1], p[2], 'le sens des crochets'), s: [
      E('Dessine les deux intervalles', [`I va de ${n(p[I[0]])} à ${n(p[I[1]])}`, `J va de ${n(p[J[0]])} à ${n(p[J[1]])}`], 'Vert : là où les deux traits se superposent.', dessin.commun(ligne(I, 'I'), ligne(J, 'J'), [p[1], p[2]])),
      E('Trouve où la partie commune commence', `Entre ${n(p[I[0]])} et ${n(p[J[0]])}, le plus grand est ${n(p[1])}`, 'Avant, on est dans un seul intervalle.'),
      E('Trouve où elle finit', `Entre ${n(p[I[1]])} et ${n(p[J[1]])}, le plus petit est ${n(p[2])}`, 'Après, on est sorti d\'un intervalle.'),
      E('Écris l\'intervalle', `I ∩ J = ${bornes(p[1], pris[1], p[2], pris[2])}`, 'Chaque borne garde son crochet.')] };
  } },

  { id: 'encadrements', g(R, P) {
    const cas = R(0, 3), s = html(P(SIGNES)), entre = (a, m, b) => `${f(a)} ${s} ${m} ${s} ${f(b)}`;
    if (cas <= 1) {
      const a = R(-9, 8), b = a + R(1, 5), c = R(-9, 8), d = c + R(1, 5), plus = cas === 0, [c2, d2] = plus ? [c, d] : [-d + 0, -c + 0], y = plus ? 'y' : '−y', r = plus ? 'x + y' : 'x − y', u = a + c2, v = b + d2;
      return { q: `On donne ${entre(a, 'x', b)} et ${entre(c, 'y', d)}. Encadre ${r}.`, a: `{0} ${s} ${r} ${s} {1}`, v: [u, v], note: NEGATIF,
        near: (w) => (!plus && w[0] === a - c && w[1] === b - d ? 'Encadre d\'abord −y : ses bornes changent de place.' : ''), s: [
          plus ? E('Écris les deux encadrements', [entre(a, 'x', b), entre(c, 'y', d)], 'L\'un sous l\'autre, bien alignés.') : E('Encadre −y', [entre(c, 'y', d), entre(c2, '−y', d2)], 'Avec le signe −, les bornes changent de place.', dessin.axe([[c2, 'plein'], [d2, 'plein']], [c2, d2])),
          E('Additionne à gauche', `${n(a)} + ${pa(c2)} = ${n(u)}`, `La borne de gauche de x, et celle de ${y}.`),
          E('Additionne à droite', `${n(b)} + ${pa(d2)} = ${n(v)}`, `La borne de droite de x, et celle de ${y}.`),
          E('Écris la réponse', entre(u, r, v), 'Le plus petit est à gauche.', dessin.axe([[u, s === '≤' ? 'plein' : 'vide'], [v, s === '≤' ? 'plein' : 'vide']], [u, v]))] };
    }
    const champ = cas === 3, a = champ ? R(20, 60) : R(1, 9), b = a + (champ ? 1 : R(1, 4)), c = champ ? R(10, 19) : P([R(1, 9), R(1, 9) + 0.5]), d = c + (champ ? 1 : R(1, 3)), [x, y, r] = champ ? ['L', 'l', 'A'] : ['x', 'y', 'xy'], u = net(a * c), v = net(b * d);
    return { q: champ ? `Un champ rectangulaire a une longueur L et une largeur l, en mètres. On sait que ${entre(a, 'L', b)} et ${entre(c, 'l', d)}. Encadre son aire A, en m².` : `On donne ${entre(a, 'x', b)} et ${entre(c, 'y', d)}. Encadre le produit xy.`, a: `{0} ${s} ${r} ${s} {1}`, v: [u, v], s: [
      E('Vérifie que tout est positif', [entre(a, x, b), entre(c, y, d)], champ ? 'Des longueurs, c\'est positif. Aire = L × l.' : 'Les quatre bornes sont positives : on peut multiplier.'),
      E('Multiplie à gauche', `${f(a)} × ${f(c)} = ${f(u)}`, 'Les deux plus petites bornes.'),
      E('Multiplie à droite', `${f(b)} × ${f(d)} = ${f(v)}`, 'Les deux plus grandes bornes.'),
      E('Écris la réponse', entre(u, r, v), 'Le plus petit est à gauche.', dessin.axe([[u, s === '≤' ? 'plein' : 'vide'], [v, s === '≤' ? 'plein' : 'vide']], [u, v]))] };
  } },

  { id: 'sans-barres', g(R, P) {
    const cas = R(0, 3);
    if (cas === 0) {
      let a, b; do { a = R(-9, 9); b = R(-9, 9); } while (a === b || !a || !b || (a > 0 && b > 0));
      const d = a - b;
      return { q: `Sur une droite graduée, A a pour abscisse ${n(a)} et B a pour abscisse ${n(b)}. Calcule la distance AB.`, a: 'AB = {0}', v: [Math.abs(d)], near: (v) => (v[0] === -Math.abs(d) ? 'Une distance n\'est jamais négative.' : ''), s: [
        E('Écris la distance avec des barres', `AB = |${n(a)} − ${pa(b)}|`, 'La distance de deux réels a et b est |a − b|.', dessin.axe([[Math.min(a, b), 'plein'], [Math.max(a, b), 'plein']], [Math.min(a, b), Math.max(a, b)])),
        E('Calcule entre les barres', `${n(a)} − ${pa(b)} = ${n(d)}`),
        E('Enlève les barres', `AB = |${n(d)}| = ${Math.abs(d)}`, d < 0 ? 'Une distance n\'est jamais négative.' : 'C\'est déjà positif : on ne change rien.')] };
    }
    // |ax + b|, puis |ax + b| + cx + d. L'intérieur vaut 0 en r. p = le côté droit de r est-il le côté positif ?
    const reste = cas > 1;
    let a, r, b, c, d;
    do { a = P([2, 3, 4, 5, -2, -3, -4, -5]); r = a % 2 ? R(-4, 4) : R(-7, 7) / 2; b = -a * r + 0; c = reste ? nonNul(R, -6, 6) : 0; d = reste ? nonNul(R, -9, 9) : 0; }
    while (!b || Math.abs(a + c) < 2 || Math.abs(c - a) < 2 || (reste && (!(b + d) || !(d - b))));
    const p = a > 0, e = p || b < 0 ? somme([a, 'x'], [b, '']) : somme([b, ''], [a, 'x']), oppose = somme([-a, 'x'], [-b, '']), suite = reste ? somme([c, 'x'], [d, '']) : '';
    const A = `|${e}|${reste ? ` ${suite[0] === '−' ? `− ${suite.slice(1)}` : `+ ${suite}`}` : ''}`;
    const D = p ? [a + c, b + d] : [c - a, d - b], G = p ? [c - a, d - b] : [a + c, b + d], ecrit = ([u, w]) => somme([u, 'x'], [w, '']);
    const colle = (x) => `${x} ${suite[0] === '−' ? `− ${suite.slice(1)}` : `+ ${suite}`}`;
    const cote = (droit) => `Si x ${droit ? '≥' : '≤'} ${f(r)}`, plus = cote(p), moins = cote(!p), dedansD = p ? e : oppose, dedansG = p ? oppose : e;
    const s = [
      E('Cherche où l\'intérieur vaut 0', [`${e} = 0`, `x = ${n(-b)} / ${pa(a)} = ${f(r)}`], 'C\'est là que le signe change.'),
      E('Trouve le signe de chaque côté', [`${cote(true)} : ${e} est ${p ? 'positif' : 'négatif'}`, `${cote(false)} : ${e} est ${p ? 'négatif' : 'positif'}`], `Devant x, il y a ${n(a)}, qui est ${p ? 'positif' : 'négatif'}.`, dessin.signes(r, p)),
      E('Côté positif : enlève les barres', `${plus} : |${e}| = ${e}`, 'On ne change rien.'),
      E('Côté négatif : change tous les signes', `${moins} : |${e}| = ${oppose}`, 'Pour avoir un résultat positif.'),
      ...(reste ? [E('Ajoute le reste de l\'expression', [`${cote(true)} : ${colle(dedansD)} = ${ecrit(D)}`, `${cote(false)} : ${colle(dedansG)} = ${ecrit(G)}`], 'Les x avec les x, les nombres avec les nombres.')] : []),
      E('Écris la réponse', [`${cote(true)} : A = ${ecrit(D)}`, `${cote(false)} : A = ${ecrit(G)}`], 'Une écriture pour chaque côté.')];
    return { q: `A = ${A}. Écris A sans les barres de valeur absolue, selon les valeurs de x.`, a: 'Si x ≥ {0} : A = {1}x + {2}<br>Si x ≤ ce nombre : A = {3}x + {4}', note: NEGATIF, v: [r, ...D, ...G],
      near: (v) => (v[0] !== r ? 'Cherche d\'abord où l\'intérieur des barres vaut 0.' : [...G, ...D].every((x, i) => x === v[i + 1]) ? 'Les deux écritures sont bonnes, mais chacune est du mauvais côté.' : ''), s };
  } },
];

export const COURS_REELS = {
  intervalles: {
    idee: 'Un intervalle est un morceau de la droite graduée. Il contient tous les nombres entre deux bornes, même ceux à virgule.',
    regles: ['[a ; b] veut dire a ≤ x ≤ b : les deux bornes sont prises.', ']a ; b[ veut dire a &lt; x &lt; b : les deux bornes sont exclues.', '[a ; +∞[ veut dire x ≥ a. Et ]−∞ ; a[ veut dire x &lt; a.', 'Du côté de l\'infini, le crochet est toujours ouvert.', 'I ∩ J : les nombres qui sont dans I <b>et</b> dans J.', 'I ∪ J : les nombres qui sont dans I <b>ou</b> dans J.'],
    exemple: ['Écris −2 &lt; x ≤ 5 sous forme d\'intervalle.', '−2 est exclu, 5 est pris.', 'x ∈ ]−2 ; 5]'],
    pieges: ['Fermer le crochet du côté de l\'infini.', 'Oublier de changer l\'ordre quand on divise par un nombre négatif.', 'Écrire la plus grande borne à gauche : [5 ; −2] ne veut rien dire.'],
  },
  encadrements: {
    idee: 'Encadrer un nombre, c\'est dire entre quelles valeurs il se trouve. Avec les encadrements de x et de y, on trouve ceux de x + y, x − y et xy.',
    regles: ['Somme : on additionne les bornes de gauche, puis les bornes de droite.', 'Opposé : si a &lt; y &lt; b, alors −b &lt; −y &lt; −a.', 'Différence : x − y = x + (−y). On encadre d\'abord −y.', 'Produit de nombres positifs : on multiplie les bornes de gauche, puis les bornes de droite.'],
    exemple: ['2 &lt; x &lt; 5 et 1 &lt; y &lt; 3. Encadre x − y.', '−3 &lt; −y &lt; −1', '2 + (−3) &lt; x − y &lt; 5 + (−1)', '−1 &lt; x − y &lt; 4'],
    pieges: ['Soustraire les bornes de y directement. Il faut d\'abord encadrer −y.', 'Multiplier des encadrements quand une borne est négative : la règle du produit ne marche plus.'],
  },
  'sans-barres': {
    idee: 'La distance de deux nombres est la valeur absolue de leur différence. Pour enlever les barres autour de ax + b, on regarde de quel côté on se trouve.',
    regles: ['Distance de a et b : |a − b|', 'Si ax + b est positif, |ax + b| = ax + b.', 'Si ax + b est négatif, |ax + b| = −ax − b.', 'ax + b change de signe là où ax + b = 0.'],
    exemple: ['Écris |2x − 6| sans les barres.', '2x − 6 = 0 donne x = 3', 'Si x ≥ 3 : |2x − 6| = 2x − 6', 'Si x ≤ 3 : |2x − 6| = −2x + 6'],
    pieges: ['Changer seulement le premier signe : l\'opposé de 2x − 6 est −2x + 6.', 'Croire que le côté droit est toujours positif. Si le nombre devant x est négatif, c\'est le contraire.', 'Oublier le reste : dans |2x − 6| + x, le + x n\'est pas entre les barres.'],
  },
};
