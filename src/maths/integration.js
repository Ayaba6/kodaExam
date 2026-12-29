// La « situation d'intégration » du BEPC 2026 : une histoire, une seule consigne, aucune question pour guider.
// Énoncés écrits par Kodaexam. À faire relire par le professeur de maths.
// Chaque situation : contexte, consigne, réponses (des nombres, puis la conclusion), correction et réponse rédigée.
import { E, grand } from '../matieres/outils.js';
import * as dessin from '../matieres/dessins.js';
import { f, net, rt } from './outils.js';

const PREMIER = 'Trouve ce qu\'il faut calculer', FIN = 'Réponds à la question';
const signe = (a, b) => (a < b ? '&lt;' : a > b ? '&gt;' : '=');
const ouiNon = (vrai) => (vrai ? 'Oui' : 'Non');
const CONSIGNE = 'Rédige ta réponse sur ta feuille, avec tes calculs et une phrase de conclusion.';

export const INTEGRATIONS = {
  // Deux équations, puis une comparaison.
  soiree(R, P) {
    const T = 10 * R(8, 20), y = R(20, T - 30), x = T - y, a = P([200, 250, 300]), b = P([500, 600, 750]), S = a * x + b * y, N = y + P([-8, -5, -3, 0, 2, 4, 7]), oui = y >= N;
    return { chapitre: 'systemes',
      contexte: `Un lycée de Koudougou organise une soirée de théâtre. Le billet coûte ${a} F pour un élève et ${b} F pour un adulte. À la fin, la caisse contient ${grand(S)} F pour ${T} billets vendus. Un commerçant a promis d'offrir des livres si au moins ${N} adultes ont payé leur billet. Mais personne n'a compté les adultes à l'entrée.`,
      consigne: 'Le lycée va-t-il recevoir les livres ? Prouve-le par le calcul.',
      a: 'Billets d\'adultes vendus : {0}<br>Le lycée reçoit les livres : {1}', v: [y, ouiNon(oui)],
      s: [
        E(PREMIER, 'Le nombre de billets d\'adultes', `On le comparera à ${N}.`),
        E('Dis ce que tu cherches', ['x = nombre de billets d\'élèves', 'y = nombre de billets d\'adultes']),
        E('Traduis en deux équations', [`x + y = ${T}`, `${a}x + ${b}y = ${grand(S)}`], 'D\'abord les billets, puis l\'argent.'),
        E('Exprime x avec y', `x = ${T} − y`, 'L\'équation la plus simple.'),
        E('Remplace x dans la deuxième équation', [`${a}(${T} − y) + ${b}y = ${grand(S)}`, `${grand(a * T)} − ${a}y + ${b}y = ${grand(S)}`, `${b - a}y = ${grand(S)} − ${grand(a * T)} = ${grand(S - a * T)}`], 'Il ne reste que y à trouver.'),
        E('Calcule y', `y = ${grand(S - a * T)} / ${b - a} = ${y}`, `Vérifie : ${x} élèves et ${y} adultes, cela fait ${T}.`),
        E('Compare', `${y} ${signe(y, N)} ${N}`, oui ? '« Au moins » : il en faut autant, ou plus.' : 'Il n\'y a pas assez d\'adultes.'),
        E(FIN, oui ? 'Oui, le lycée va recevoir les livres' : 'Non, le lycée ne va pas recevoir les livres'),
      ],
      redaction: [`Soit x le nombre de billets d'élèves et y le nombre de billets d'adultes.`, `On a x + y = ${T} et ${a}x + ${b}y = ${grand(S)}.`, `Comme x = ${T} − y, on obtient ${b - a}y = ${grand(S - a * T)}, donc y = ${y}.`, `${y} adultes ont payé leur billet. Il en fallait au moins ${N}.`, oui ? 'Donc le lycée va recevoir les livres.' : 'Donc le lycée ne va pas recevoir les livres.'] };
  },
  // Pythagore, puis un prix.
  tuyau(R, P) {
    const [l, L, d] = P([[30, 40, 50], [60, 80, 100], [50, 120, 130], [90, 120, 150], [80, 150, 170], [45, 60, 75]]), p = P([400, 500, 600, 800]), C = d * p, B = C + 1000 * P([-4, -3, -2, -1, 0, 1, 2, 3, 5]), oui = B >= C;
    return { chapitre: 'pythagore',
      contexte: `Salif a un champ rectangulaire près de Banfora. Le champ mesure ${L} m de long et ${l} m de large. Pour arroser, il veut poser un tuyau en ligne droite, d'un coin du champ au coin opposé. Le tuyau coûte ${p} F le mètre. Salif a ${grand(B)} F.`,
      consigne: 'Salif a-t-il assez d\'argent pour acheter le tuyau ? Prouve-le par le calcul.',
      a: 'Prix du tuyau : {0} F<br>Salif a assez d\'argent : {1}', v: [C, ouiNon(oui)],
      s: [
        E(PREMIER, ['La longueur du tuyau', 'Puis son prix'], `On le comparera à ${grand(B)} F.`),
        E('Trouve le triangle rectangle', 'Deux côtés du champ et le tuyau', 'L\'angle droit est à un coin du champ.', dessin.rectangle({ vif: ['BC'], cotes: { AB: `${l} m`, AC: `${L} m`, BC: 'tuyau ?' } })),
        E('Écris le théorème de Pythagore', 'BC² = AB² + AC²', '[BC], c\'est le tuyau.'),
        E('Remplace par les nombres', [`BC² = ${l}² + ${L}²`, `BC² = ${grand(l * l)} + ${grand(L * L)} = ${grand(d * d)}`]),
        E('Prends la racine carrée', `BC = ${rt(d * d)} = ${d} m`),
        E('Calcule le prix total', `${d} × ${p} = ${grand(C)} F`, `${d} mètres, à ${p} F le mètre.`),
        E('Compare', `${grand(B)} ${signe(B, C)} ${grand(C)}`, B === C ? 'Il a juste ce qu\'il faut.' : oui ? `Il lui restera ${grand(B - C)} F.` : `Il lui manque ${grand(C - B)} F.`, dessin.comparer(['Argent de Salif', B, `${grand(B)} F`], ['Prix du tuyau', C, `${grand(C)} F`])),
        E(FIN, oui ? 'Oui, Salif a assez d\'argent' : 'Non, Salif n\'a pas assez d\'argent'),
      ],
      redaction: ['Le tuyau et deux côtés du champ forment un triangle rectangle. Le tuyau est l\'hypoténuse.', `D'après le théorème de Pythagore : BC² = ${l}² + ${L}² = ${grand(d * d)}, donc BC = ${d} m.`, `Prix du tuyau : ${d} × ${p} = ${grand(C)} F.`, `Salif a ${grand(B)} F.`, oui ? 'Donc Salif a assez d\'argent pour acheter le tuyau.' : 'Donc Salif n\'a pas assez d\'argent pour acheter le tuyau.'] };
  },
  // Volume d'un cône et proportion.
  briques(R, P) {
    const [r, h] = P([[2, 1.5], [3, 1], [3, 2], [1.5, 2], [2, 3], [3, 1.5]]), V = net(3.14 * r * r * h / 3), k = P([40, 50, 60]), q = Math.floor(V) + P([0, 1]), N = k * q, oui = V >= q;
    return { chapitre: 'solides',
      contexte: `Un maçon de Kaya a un tas de sable en forme de cône. Le rayon du tas est de ${f(r)} m et sa hauteur de ${f(h)} m. Avec 1 m³ de sable, il fabrique ${k} briques. Un client lui commande ${N} briques. On prendra π = 3,14.`,
      consigne: 'Le maçon a-t-il assez de sable pour cette commande ? Prouve-le par le calcul.',
      a: 'Volume du tas : {0} m³<br>Le maçon a assez de sable : {1}', v: [V, ouiNon(oui)],
      s: [
        E(PREMIER, ['Le volume de sable du tas', 'Puis le volume nécessaire'], 'On comparera les deux.'),
        E('Écris la formule', 'V = aire de la base × hauteur / 3', 'Le tas est un cône.', dessin.cone(`${f(r)} m`, `${f(h)} m`)),
        E('Calcule l\'aire de la base', `3,14 × ${f(r)} × ${f(r)} = ${f(3.14 * r * r)} m²`, 'Un disque : π × rayon × rayon.'),
        E('Remplace dans la formule', `V = ${f(3.14 * r * r)} × ${f(h)} / 3 = ${f(V)} m³`),
        E('Calcule le volume nécessaire', `${N} / ${k} = ${q} m³`, `Il faut 1 m³ pour ${k} briques.`),
        E('Compare', `${f(V)} ${signe(V, q)} ${q}`, oui ? 'Le tas est plus grand que ce qu\'il faut.' : 'Le tas est plus petit que ce qu\'il faut.', dessin.comparer(['Sable du tas', V, `${f(V)} m³`], ['Sable nécessaire', q, `${q} m³`])),
        E(FIN, oui ? 'Oui, le maçon a assez de sable' : 'Non, le maçon n\'a pas assez de sable'),
      ],
      redaction: [`Le tas est un cône. Son volume est V = 3,14 × ${f(r)}² × ${f(h)} / 3 = ${f(V)} m³.`, `Pour ${N} briques, il faut ${N} / ${k} = ${q} m³ de sable.`, `On a ${f(V)} ${signe(V, q)} ${q}.`, oui ? 'Donc le maçon a assez de sable pour cette commande.' : 'Donc le maçon n\'a pas assez de sable pour cette commande.'] };
  },
  // Pourcentage, puis économies semaine après semaine.
  velo(R, P) {
    const prix = 5000 * R(10, 18), t = P([10, 20]), remise = prix * t / 100, payer = prix - remise, s = P([2500, 3000, 4000]), N = R(5, 8), A = payer - s * N + 1000 * P([-4, -3, -2, -1, 0, 1, 2, 3]), total = A + s * N, oui = total >= payer;
    return { chapitre: 'problemes',
      contexte: `Awa veut acheter un vélo pour aller au collège, à Dori. Le vélo coûte ${grand(prix)} F. Le vendeur baisse le prix de ${t} % si elle paie tout en une seule fois. Awa a déjà ${grand(A)} F. Elle économise ${grand(s)} F par semaine. La rentrée est dans ${N} semaines.`,
      consigne: 'Awa pourra-t-elle acheter le vélo avant la rentrée ? Prouve-le par le calcul.',
      a: `Prix à payer : {0} F<br>Argent d'Awa dans ${N} semaines : {1} F<br>Awa pourra acheter le vélo : {2}`, v: [payer, total, ouiNon(oui)],
      s: [
        E(PREMIER, ['Le prix après la baisse', `L'argent d'Awa dans ${N} semaines`], 'On comparera les deux.'),
        E('Calcule la baisse du prix', `${grand(prix)} × ${t} / 100 = ${grand(remise)} F`, `${t} % veut dire ${t} pour 100.`),
        E('Calcule le prix à payer', `${grand(prix)} − ${grand(remise)} = ${grand(payer)} F`, 'Le prix baisse : on enlève.'),
        E('Calcule l\'argent économisé', `${N} × ${grand(s)} = ${grand(N * s)} F`, `${N} semaines, ${grand(s)} F chaque semaine.`),
        E('Ajoute l\'argent du départ', `${grand(A)} + ${grand(N * s)} = ${grand(total)} F`),
        E('Compare', `${grand(total)} ${signe(total, payer)} ${grand(payer)}`, total === payer ? 'Elle a juste ce qu\'il faut.' : oui ? `Il lui restera ${grand(total - payer)} F.` : `Il lui manque ${grand(payer - total)} F.`, dessin.comparer(['Argent d\'Awa', total, `${grand(total)} F`], ['Prix à payer', payer, `${grand(payer)} F`])),
        E(FIN, oui ? 'Oui, Awa pourra acheter le vélo' : 'Non, Awa ne pourra pas acheter le vélo'),
      ],
      redaction: [`La baisse est de ${grand(prix)} × ${t} / 100 = ${grand(remise)} F.`, `Awa doit donc payer ${grand(prix)} − ${grand(remise)} = ${grand(payer)} F.`, `Dans ${N} semaines, elle aura ${grand(A)} + ${N} × ${grand(s)} = ${grand(total)} F.`, `On a ${grand(total)} ${signe(total, payer)} ${grand(payer)}.`, oui ? 'Donc Awa pourra acheter le vélo avant la rentrée.' : 'Donc Awa ne pourra pas acheter le vélo avant la rentrée.'] };
  },
  // Une moyenne, puis une comparaison.
  mangues(R, P) {
    const m = P([250, 300, 350]), M = [0, 50, 100, 150].map((x) => m + x), e = M.map(() => 2);
    for (let i = 0; i < 12; i++) e[R(0, 3)]++;
    const S = M.reduce((t, x, i) => t + x * e[i], 0), moy = S / 20, bas = 10 * Math.floor(moy / 10), min = bas + P([-10, 0, 10, 20]), oui = moy >= min;
    return { chapitre: 'stats',
      contexte: `Moussa cultive des mangues à Orodara. Un acheteur prend la récolte si une mangue pèse en moyenne au moins ${min} g. Moussa choisit 20 mangues au hasard et les pèse : ${M.map((x, i) => `${e[i]} mangues pèsent ${x} g`).join(', ')}.`,
      consigne: 'D\'après ces 20 mangues, l\'acheteur va-t-il prendre la récolte ? Prouve-le par le calcul.',
      a: 'Masse moyenne : {0} g<br>L\'acheteur prend la récolte : {1}', v: [moy, ouiNon(oui)],
      s: [
        E(PREMIER, 'La masse moyenne d\'une mangue', `On la comparera à ${min} g.`),
        E('Multiplie chaque masse par son effectif', M.map((x, i) => `${x} × ${e[i]} = ${grand(x * e[i])}`), 'L\'effectif, c\'est le nombre de mangues.', dessin.barres(M, e, [], 'Masses')),
        E('Additionne', `${M.map((x, i) => grand(x * e[i])).join(' + ')} = ${grand(S)}`),
        E('Divise par le nombre de mangues', `${grand(S)} / 20 = ${f(moy)} g`, 'Moussa a pesé 20 mangues.'),
        E('Compare', `${f(moy)} ${signe(moy, min)} ${min}`, oui ? '« Au moins » : autant, ou plus.' : 'La moyenne est trop petite.'),
        E(FIN, oui ? 'Oui, l\'acheteur va prendre la récolte' : 'Non, l\'acheteur ne va pas prendre la récolte'),
      ],
      redaction: [`Je calcule la masse moyenne des 20 mangues.`, `Masse totale : ${M.map((x, i) => `${x} × ${e[i]}`).join(' + ')} = ${grand(S)} g.`, `Masse moyenne : ${grand(S)} / 20 = ${f(moy)} g.`, `L'acheteur demande au moins ${min} g, et ${f(moy)} ${signe(moy, min)} ${min}.`, oui ? 'Donc l\'acheteur va prendre la récolte.' : 'Donc l\'acheteur ne va pas prendre la récolte.'] };
  },
  // Thalès avec les ombres.
  arbre(R, P) {
    const [b, o] = P([[1, 2], [2, 1], [1.5, 1], [2, 3], [1.5, 2], [1, 1.5]]), k = R(4, 8), H = b * k, O = o * k, D = H + P([-2, -1, -0.5, 0.5, 1, 2]), oui = H > D;
    return { chapitre: 'thales',
      contexte: `Un grand arbre est mort près de l'école de Fada N'Gourma. Il est à ${f(D)} m de la salle de classe. À la même heure, un bâton de ${f(b)} m, planté droit, a une ombre de ${f(o)} m, et l'arbre a une ombre de ${f(O)} m. Le sol est plat.`,
      consigne: 'Si l\'arbre tombe vers la salle de classe, peut-il la toucher ? Prouve-le par le calcul.',
      a: 'Hauteur de l\'arbre : {0} m<br>L\'arbre peut toucher la salle : {1}', v: [H, ouiNon(oui)],
      s: [
        E(PREMIER, 'La hauteur de l\'arbre', `On la comparera à ${f(D)} m.`),
        E('Dessine la situation', ['[AB] : le bâton', '[CD] : l\'arbre', '[SA] et [SC] : les ombres'], 'On met les deux ombres au même bout S.', dessin.ombre(`${f(b)} m`, `${f(o)} m`, `${f(O)} m`)),
        E('Vérifie les conditions', ['A est sur [SC] et B est sur [SD]', '(AB) est parallèle à (CD)'], 'Le bâton et l\'arbre sont droits.'),
        E('Écris les rapports égaux', 'AB / CD = SA / SC', 'C\'est le théorème de Thalès.'),
        E('Remplace par les nombres', `${f(b)} / CD = ${f(o)} / ${f(O)}`),
        E('Fais le produit en croix', `CD = ${f(b)} × ${f(O)} / ${f(o)} = ${f(H)} m`, 'On multiplie en diagonale, puis on divise.'),
        E('Compare', `${f(H)} ${signe(H, D)} ${f(D)}`, oui ? 'L\'arbre est plus long que la distance.' : 'L\'arbre est plus court que la distance.', dessin.comparer(['Hauteur de l\'arbre', H, `${f(H)} m`], ['Distance', D, `${f(D)} m`])),
        E(FIN, oui ? 'Oui, l\'arbre peut toucher la salle' : 'Non, l\'arbre ne peut pas toucher la salle'),
      ],
      redaction: ['Le bâton et l\'arbre sont droits, donc parallèles. À la même heure, le soleil donne des ombres proportionnelles.', `D'après le théorème de Thalès : ${f(b)} / CD = ${f(o)} / ${f(O)}, où CD est la hauteur de l'arbre.`, `CD = ${f(b)} × ${f(O)} / ${f(o)} = ${f(H)} m.`, `La salle est à ${f(D)} m, et ${f(H)} ${signe(H, D)} ${f(D)}.`, oui ? 'Donc l\'arbre peut toucher la salle de classe.' : 'Donc l\'arbre ne peut pas toucher la salle de classe.'] };
  },
};
export const INTEGRATION_IDS = Object.keys(INTEGRATIONS);

export function creerIntegration(nom, R, P) {
  const x = INTEGRATIONS[nom](R, P);
  return { ...x, points: 4, sel: { [x.v.length - 1]: ['Oui', 'Non'] }, note: CONSIGNE, question: x.consigne, q: `<p>${x.contexte}</p><p>${x.consigne}</p>` };
}

// La note d'une question : tout ou rien, sauf la situation d'intégration. Là, les bons calculs valent 3 points sur 4.
// Une conclusion sans le bon calcul ne vaut rien : « oui » ou « non » peut se deviner.
// Avec « bareme », chaque morceau de la question a ses points, comme sur le vrai sujet.
export function pointsDe(ex, saisies, juger, chacune = 1) {
  if (juger(ex, saisies).etat === 'juste') return ex.points ?? chacune;
  if (ex.bareme) {
    let i = 0;
    return ex.bareme.reduce((t, [n, p]) => {
      const debut = i, decaler = (x) => Object.fromEntries(Object.entries(x ?? {}).map(([k, l]) => [k - debut, l])), sel = decaler(ex.sel), proche = decaler(ex.proche), txt = ex.txt?.[debut] && decaler(ex.txt);
      i += n;
      return t + (juger({ v: ex.v.slice(debut, i), sel, proche, txt }, saisies.slice(debut, i)).etat === 'juste' ? p : 0);
    }, 0);
  }
  if (!ex.redaction) return 0;
  const n = ex.v.length - 1, calculs = { v: ex.v.slice(0, n) };
  return juger(calculs, saisies.slice(0, n)).etat === 'juste' ? ex.points - 1 : 0;
}
