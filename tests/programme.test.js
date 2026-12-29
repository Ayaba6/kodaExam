// Les leçons du programme (chapitres 3 à 19) : chaque réponse est retrouvée depuis l'énoncé seul, par un autre chemin que le générateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { creer } from '../src/matieres/contenu.js';
import { TEXTES } from '../src/maths/textes.js';

const brut = (s) => s.replace(/<svg.*?<\/svg>/gs, '').replace(/<br>/g, '\n').replace(/<span class="vec">(.*?)<\/span>/g, '→$1').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/−/g, '-');
const nb = (s) => +s.replace(/ /g, '').replace(',', '.');
const nbs = (q) => (q.match(/-?\d{1,3}(?: \d{3})+(?!\d)|-?\d+(?:,\d+)?/g) ?? []).map(nb);
const apres = (q, mot) => nb(q.match(new RegExp(`${mot.replace(/[²()]/g, '\\$&')} (?:=|mesure|est) (-?\\d+(?:,\\d+)?)`))?.[1] ?? 'x');
const pts = (q) => Object.fromEntries([...q.matchAll(/(→?[A-Za-z])\((-?[\d,]+) ; (-?[\d,]+|m)\)/g)].map((m) => [m[1], [nb(m[2]), nb(m[3])]]));
// Valeur d'une expression en x (et y) écrite comme dans l'énoncé.
const val = (e, x = 0, y = 0) => Function('X', 'Y', `return ${e.replace(/ /g, '').replace(/,/g, '.').replace(/²/g, '**2').replace(/(\d|\))(?=[xy(])/g, '$1*').replace(/x(?=\()/g, 'x*').replace(/x/g, '(X)').replace(/y/g, '(Y)').replace(/(^|[(+/*-])-\(/g, '$1-1*(')}`)(x, y);
const pres = (a, b, q) => assert.ok(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), `${a} au lieu de ${b} : ${q}`);
const tous = (v, w, q) => { assert.equal(v.length, w.length, q); v.forEach((x, i) => (typeof w[i] === 'number' ? pres(x, w[i], q) : assert.equal(x, w[i], q))); };
const moins = (B, A) => [B[0] - A[0], B[1] - A[1]], croix = (u, v) => u[0] * v[1] - u[1] * v[0], produit = (u, v) => u[0] * v[0] + u[1] * v[1], long = (u) => Math.hypot(...u);
const est = (c) => (c ? 'est' : 'n\'est pas'), sont = (c) => (c ? 'sont' : 'ne sont pas'), rad = (a) => a * Math.PI / 180, trigo = { cos: (a) => Math.cos(rad(a)), sin: (a) => Math.sin(rad(a)), tan: (a) => Math.tan(rad(a)) };
const vrai = (g, s, d) => ({ '<': g < d, '≤': g <= d, '>': g > d, '≥': g >= d }[s]);
const lignes = (q) => q.split('\n');
const droite = (q) => q.match(/y = (-?[^.,\n]*x[^.,\n]*)/)[1];


const CONTROLES = {
  'vecteurs-chasles'(q, v) {
    // On place les points au hasard : le vecteur trouvé doit être le bon, à chaque fois.
    const P = {}; [...'ABCDEFGHMNPQRSTU'].forEach((l, i) => { P[l] = [Math.sin(i * 7 + 1), Math.cos(i * 5 + 2)]; });
    const nom = q.match(/^([A-Z]{4}) est/)?.[1]; if (nom) P[nom[3]] = [0, 1].map((i) => P[nom[0]][i] + P[nom[2]][i] - P[nom[1]][i]);
    const w = (l) => (l === '0' ? [0, 0] : moins(P[l[1]], P[l[0]])), partie = nom ? q.split('égal à')[1] : q, s = [0, 0];
    for (const [, signe, l] of partie.matchAll(/(-?) ?→([A-Z]{2})/g)) [0, 1].forEach((i) => { s[i] += (signe ? -1 : 1) * w(l)[i]; });
    tous(w(brut(v[0]).slice(1)), s, q);
  },
  'vecteurs-calcul'(q, v) {
    const p = pts(q); if (p.A) { const k = q.match(/= (-?\d*)→AB/)[1], n = k === '' ? 1 : k === '-' ? -1 : +k; return tous(v, [0, 1].map((i) => p.A[i] + n * (p.B[i] - p.A[i])), q); }
    const e = q.match(/vecteur (.+)\.$/)[1].replace(/→u/, 'x').replace(/→v/, 'y'); tous(v, [val(e, p['→u'][0], p['→v'][0]), val(e, p['→u'][1], p['→v'][1])], q);
  },
  colineaires(q, v) {
    const p = pts(q); if (p.A) { const u = moins(p.B, p.A), w = moins(p.C, p.A); return tous(v, [...u, ...w, sont(croix(u, w) === 0)], q); }
    const [u, w] = [p['→u'], p['→v']]; if (q.includes('Trouve m')) return pres(croix(u, [w[0], v[0]]), 0, q);
    tous(v, [u[0] * w[1], u[1] * w[0], sont(croix(u, w) === 0)], q);
  },
  'equations-fractions'(q, v) {
    const [, g, s, d] = q.match(/: (.+) ([=<>≤≥]) (-?\d+)\.$/); if (s === '=') return pres(val(g, v[0]), +d, q);
    pres(val(g, v[1]), +d, q); for (const x of [v[1] - 1, v[1], v[1] + 1]) assert.equal(vrai(val(g, x), s, +d), vrai(x, v[0], v[1]), q);
  },
  'equations-produit'(q, v) { const [, g, d] = q.match(/: (.+) = (\d+)\. /); assert.ok(v[0] < v[1], q); v.forEach((x) => pres(val(g, x), +d, q)); },
  problemes(q, v) {
    const n = nbs(q); if (q.includes('taxi')) { const c = (k) => n[0] + n[1] * k; return assert.ok(c(v[0]) <= n[2] && c(v[0] + 1) > n[2], q); }
    if (q.includes('ciné')) { const a = (k) => n[0] * k, b = (k) => n[1] + n[2] * k; return assert.ok(b(v[0]) < a(v[0]) && b(v[0] - 1) >= a(v[0] - 1), q); }
    if (q.includes('champ')) return tous([2 * (v[0] + v[1]), v[1] - v[0]], n, q);
    tous([v[0] + v[1], v[1] - v[0]], n, q);
  },
  'relations-metriques'(q, v) {
    // On reconstruit le triangle : A(0 ; 0), B(AB ; 0), C(0 ; AC).
    const BC = apres(q, 'BC'), BH = apres(q, 'BH'), CH = apres(q, 'CH'); let AB = apres(q, 'AB'), AC = apres(q, 'AC');
    if (BH) { const bc = BC || BH + CH; AB = bc * Math.cos(Math.acos(Math.sqrt(BH / bc))); AC = Math.sqrt(bc * bc - AB * AB); } else if (!AC) AC = Math.sqrt(BC * BC - AB * AB);
    const bc = Math.hypot(AB, AC), t = AB * AB / bc / bc, H = [AB - t * AB, t * AC]; pres({ AH: long(H), BH: long(moins(H, [AB, 0])), AB }[q.match(/Calcule (\w\w)/)[1]], v[0], q);
  },
  'pythagore-reciproque'(q, v) {
    if (q.includes('rectangle')) { const c = [...q.matchAll(/[ABC]{2} = (\d+)/g)].map((m) => +m[1]).sort((a, b) => a - b); return tous(v, [c[2] ** 2, c[0] ** 2 + c[1] ** 2, est(c[2] ** 2 === c[0] ** 2 + c[1] ** 2)], q); }
    const [a] = nbs(q); pres(v[0] * Math.sqrt(v[1]), q.includes('carré de') ? long([a, a]) : a * trigo.sin(60), q);
  },
  projection(q, v) {
    if (q.includes('distance')) return pres(v[0], Math.sqrt(apres(q, 'MA') ** 2 - apres(q, 'AH') ** 2), q);
    const r = nb(q.match(/sur \(D\) est (\d+(?:,\d+)?)/)?.[1] ?? 'x'); pres(v[0], q.includes('Calcule HK') ? apres(q, 'AB') * r : q.includes('Calcule AB') ? apres(q, 'HK') / r : apres(q, 'HK') / apres(q, 'AB'), q);
  },
  'reduire-ordonner'(q, v) {
    if (q.includes('Calcule P')) return pres(v[0], val(q.match(/= (.+?)\. Calcule/)[1], +q.match(/P\((-?\d+)\)/)[1]), q);
    const e = q.match(/(?:P\(x\) = |ordonne )([^P].*?)\.(?: |$)/)[1]; [-3, 1, 2, 7].forEach((x) => pres(v[0] * x * x + v[1] * x + v[2], val(e, x), q));
  },
  factoriser(q, v, ex) {
    const e = q.match(/^Factorise (?:le plus possible )?(.+?)\.(?: |$)/)[1], r = brut(ex.a).replace(/\{(\d)\}/g, (_, i) => `(${v[i]})`).replace(/x \(/g, 'x*('); [-3, 1, 2, 7].forEach((x) => pres(val(r, x), val(e, x), q));
  },
  'thales-papillon'(q, v) { const k = apres(q, 'AM') / apres(q, 'AB'), c = q.match(/Calcule (\w\w)/)[1]; pres(v[0], { MN: apres(q, 'BC') * k, BC: apres(q, 'MN') / k, AN: apres(q, 'AC') * k, AC: apres(q, 'AN') / k }[c], q); },
  'thales-reciproque'(q, v) { const [m, b, n, c] = ['AM', 'AB', 'AN', 'AC'].map((x) => apres(q, x)); tous(v, [m / b, n / c, sont(m * c === n * b)], q); if (q.includes('sur [AB]')) assert.ok(m < b && n < c, q); },
  'partage-segment'(q, v) { const [, p, d] = q.match(/(\d)\/(\d)/).map(Number), AB = +(q.match(/\[AB\] mesure (\d+)/)?.[1] ?? 0); if (AB) return tous(v, [AB * p / d, AB - AB * p / d], q); const AM = +q.match(/que AM = (\d+) cm/)[1]; tous(v, [AM * d / p, AM * d / p - AM], q); },
  orthogonaux(q, v) {
    const p = pts(q); if (p.A) { const u = moins(p.B, p.A), w = moins(p.C, p.A); return tous(v, [...u, ...w, sont(produit(u, w) === 0)], q); }
    const [u, w] = [p['→u'], p['→v']]; if (q.includes('Trouve m')) return pres(produit(u, [w[0], v[0]]), 0, q); tous(v, [produit(u, w), sont(produit(u, w) === 0)], q);
  },
  quadrilatere(q, v) {
    const { A, B, C, D } = pts(q); if (q.includes('milieu')) { pres(long(moins(A, v)), long(moins(B, v)), q); return pres(croix(moins(A, v), moins(B, v)), 0, q); }
    if (!D) return tous(moins(B, A), moins(C, v), q);
    tous(moins(B, A), moins(C, D), q); const egal = long(moins(B, A)) === long(moins(D, A)), angle = produit(moins(B, A), moins(D, A)) === 0;
    assert.equal(v[0], egal && angle ? 'un carré' : angle ? 'un rectangle' : egal ? 'un losange' : 'un parallélogramme, sans plus', q);
  },
  'droites-points'(q, v) {
    const p = pts(q); if (q.includes('= 0')) { const e = q.match(/équation (.+) = 0/)[1]; return pres(val(e, 1, v[0]), val(e, 0, 0), q); }
    if (q.includes('est-il')) { const y = val(droite(q), p.A[0]); return tous(v, [y, est(y === p.A[1])], q); } pres(v[0] * p.A[0] + v[1], p.A[1], q); pres(croix([1, v[0]], p['→u']), 0, q);
  },
  'droites-tracer'(q, v, ex) { if (q.includes('Complète')) { const x = +brut(ex.a).match(/\nPour x = (-?\d+)/)[1]; return tous(v, [val(droite(q), 0), val(droite(q), x)], q); } const t = traces(ex.q)[0]; tous(v, [t[0], t[1]], q); },
  'angles-figures'(q, v) { const n = nbs(q); if (q.includes('quatre points')) return pres(v[0] + n[0], 180, q); if (q.includes('AOB mesure')) return pres(2 * v[0] + n[0], 180, q); pres(v[0] + n[0] + n[1], 180, q); pres(v[1], 2 * v[0], q); },
  'trigo-cotes'(q, v) {
    const AB = apres(q, 'AB'), AC = apres(q, 'AC'); if (q.includes('Calcule tan')) return pres(v[0], AC / AB, q);
    const [, f, a, t] = q.match(/prendra (\w+) (\d+)° = ([\d,]+)/), k = nb(t); assert.ok(Math.abs(trigo[f](+a) - k) <= 0.0051, q); pres(v[0], { BC: (AB || AC) / k, AC: AB * k, AB: AC / k }[q.match(/Calcule (\w\w)/)[1]], q);
  },
  'trigo-angle'(q, v) {
    const f = q.match(/(cos|sin) \d/)[1], table = [...q.matchAll(/(\d+)° = ([\d,]+)/g)].map((m) => [+m[1], nb(m[2])]); table.forEach(([a, t]) => assert.ok(Math.abs(trigo[f](a) - t) <= 0.0051, q));
    if (v.length === 1) { const k = (apres(q, 'AB') || apres(q, 'AC')) / apres(q, 'BC'); assert.equal(!!apres(q, 'AB'), f === 'cos', q); return pres(table.find(([a]) => a === v[0])[1], k, q); }
    const k = nb(q.match(/B = ([\d,]+)/)[1]), [a, b] = v.map((z) => table.find(([y]) => y === z)[1]); assert.ok(v[1] === v[0] + 1 && Math.min(a, b) < k && k < Math.max(a, b), q);
  },
  'trigo-exactes'(q, v) {
    if (q.includes('sans calculatrice')) { const [, f, a, t] = q.match(/que (\w+) (\d+)° = ([\d,]+)/), [, g, b] = q.match(/Donne (\w+) (\d+)/); pres(trigo[f](+a), trigo[g](+b), q); return pres(v[0], nb(t), q); }
    if (q.includes('aigu')) { const [s, c] = nbs(q); pres(s * s + c * c, 1, q); return pres(v[0], s / c, q); }
    const a = +q.match(/mesure (\d+)°/)[1], BC = apres(q, 'BC'); pres(v[0] * Math.sqrt(v[1]), { AB: BC * trigo.cos(a), AC: (BC || apres(q, 'AB') / trigo.cos(a)) * trigo.sin(a) }[q.match(/exacte de (\w\w)/)[1]], q);
  },
  'rationnelles-images'(q, v) { const e = q.match(/f\(x\) = (.+?), pour/)[1], k = +q.match(/(?:image|antécédent) de (-?\d+)/)[1]; pres(val(e, +q.match(/différent de (-?\d+)/)[1] + 1e-9) ** -1, 0, q); if (q.includes('image')) pres(v[0], val(e, k), q); else pres(val(e, v[0]), k, q); },
  'systemes-directs'(q, v) {
    const e = lignes(q).slice(1, 3).map((l) => l.split(' = ')), p = q.match(/couple \((-?\d+) ; (-?\d+)\)/)?.slice(1).map(Number);
    if (p) { const g = e.map(([a]) => val(a, ...p)); return tous(v, [...g, est(g.every((x, i) => x === nb(e[i][1])))], q); }
    e.forEach(([a, b]) => pres(val(a, ...v), val(b, ...v), q));
  },
  'systemes-graphique'(q, v, ex) {
    const l = lignes(q).slice(1, 3).map((x) => x.split(' = ')), ecart = (i, x, y) => val(l[i][0], x, y) - val(l[i][1], x, y);
    if (v.length === 2) { [0, 1].forEach((i) => pres(ecart(i, ...v), 0, q)); return traces(ex.q).forEach(([a, b]) => pres(a * v[0] + b, v[1], q)); }
    const [A, B] = [0, 1].map((i) => { const c = ecart(i, 0, 0), y = ecart(i, 0, 1) - c, x = ecart(i, 1, 0) - c; return [-x / y, -c / y]; }); assert.equal(v[0], A[0] !== B[0] ? 'Un seul couple solution' : A[1] === B[1] ? 'Une infinité de solutions' : 'Aucune solution', q);
  },
  'affines-images'(q, v) {
    if (q.includes('nature')) { const e = q.match(/= (.+?)\. Quelle/)[1], [a, b, c] = [0, 1, 2].map((x) => val(e, x)); pres(c - b, b - a, q); return assert.equal(v[0], b === a ? 'Constante' : a === 0 ? 'Affine, et aussi linéaire' : 'Affine, mais pas linéaire', q); }
    if (q.includes('linéaire')) { const [, k, m] = q.match(/f\((-?\d+)\) = (-?\d+)/).map(Number), x = +q.match(/calcule f\((-?\d+)\)/)[1]; return tous(v, [m / k, m / k * x], q); }
    const e = q.match(/f\(x\) = (.+?)\. /)[1], k = +q.match(/ de (-?\d+) par/)[1]; if (q.includes('image')) pres(v[0], val(e, k), q); else pres(val(e, v[0]), k, q);
  },
  'affines-graphique'(q, v, ex) { const [a, b] = traces(ex.q)[0], k = +q.match(/(?:image|antécédent) de (-?\d+)/)[1]; if (q.includes('image')) pres(v[0], a * k + b, q); else pres(a * v[0] + b, k, q); },
  'affines-intervalles'(q, v) {
    if (q.includes('louer')) { const [p, s, r, t] = nbs(q); let total = 0; for (let h = 1; h <= t; h++) total += h <= s ? p : r; return pres(v[0], total, q); }
    const [, s, e, d] = q.match(/x ≤ (-?\d+), f\(x\) = (.+)\nsi x ≥ -?\d+, f\(x\) = (.+)\n/), k = +q.match(/Calcule f\((-?\d+)\)/)[1]; pres(val(e, +s), val(d, +s), q); pres(v[0], val(k <= +s ? e : d, k), q);
  },
  cumules(q, v) {
    if (q.includes('médiane')) { const l = nbs(q.split(' : ')[1]); assert.equal(l.length, nbs(q)[0]); assert.equal(l.filter((x) => x < v[0]).length <= (l.length - 1) / 2 && l.filter((x) => x > v[0]).length <= (l.length - 1) / 2 && l.includes(v[0]), true, q); return; }
    const t = [...q.matchAll(/note (\d+) : (\d+)/g)].map((m) => [+m[1], +m[2]]), k = +q.match(/de la note (\d+)/)[1], N = nbs(q)[0], S = t.filter(([x]) => (q.includes('décroissant') ? x >= k : x <= k)).reduce((s, x) => s + x[1], 0); pres(t.reduce((s, x) => s + x[1], 0), N, q); tous(v, [S, 100 * S / N], q);
  },
  diagrammes(q, v) { const n = nbs(q); if (q.includes('histogramme')) return pres(v[0] * n[1], n[4], q); if (q.includes('enquête')) return pres(v[0] / 360, n[0] / n[1], q); pres(v[0] / n[0], n[1] / 360, q); },
  'inequations-couple'(q, v) { const [, e, s] = q.match(/(?:inéquation|solutions de) (.+?) ([<>≤≥]) 0/), p = q.match(/couple \((-?\d+) ; (-?\d+)\)/)?.slice(1).map(Number) ?? [0, 0], z = val(e, ...p); tous(v, [z, est(vrai(z, s, 0))], q); },
  'inequations-systeme'(q, v) {
    if (q.includes('achète')) { const n = nbs(q), [B, a, b, x] = n, prix = (y) => a * x + b * y; return assert.ok(prix(v[0]) <= B && prix(v[0] + 1) > B, q); }
    const p = q.match(/couple \((-?\d+) ; (-?\d+)\)/).slice(1).map(Number), l = lignes(q).slice(1, 3).map((x) => x.match(/^(.+) ([<>≤≥]) 0$/)), z = l.map((x) => val(x[1], ...p)); tous(v, [...z, est(l.every((x, i) => vrai(z[i], x[2], 0)))], q);
  },
  'droite-cercle'(q, v) { const [r, d] = nbs(q); if (q.includes('Calcule AB')) return pres((v[0] / 2) ** 2 + d * d, r * r, q); tous(v, d < r ? [2, 'sécante'] : d === r ? [1, 'tangente'] : [0, 'extérieure'], q); },
  tangente(q, v) { const n = nbs(q); if (q.includes('angle')) return tous(v, [90, 90 - n[0]], q); if (q.includes('Calcule OP')) pres(v[0], Math.hypot(...n), q); else pres(Math.hypot(v[0], n[0]), n[1], q); },
  'isometries-images'(q, v) {
    const p = pts(q), M = p.M; if (q.includes('translation')) return tous(moins(v, M), p['→u'], q); if (q.includes('centre I')) return tous([(v[0] + M[0]) / 2, (v[1] + M[1]) / 2], p.I, q);
    pres(long(v), long(M), q); if (q.includes('axe des x')) return tous(v, [M[0], -M[1]], q); if (q.includes('axe des y')) return tous(v, [-M[0], M[1]], q);
    pres(produit(v, M), 0, q); assert.equal(croix(M, v) > 0, q.includes('contraire'), q);
  },
  'isometries-proprietes'(q, v) {
    const n = nbs(q); if (q.includes('triangle')) return tous(v, n.slice(0, 3), q);
    // On fait vraiment les deux symétries sur un point.
    const d = n[0], sc = (I) => (P) => [2 * I[0] - P[0], 2 * I[1] - P[1]], sx = (a) => (P) => [2 * a - P[0], P[1]], sy = (P) => [P[0], -P[1]];
    const [f, g, M] = q.includes('centre J') ? [sc([0, 0]), sc([d, 0]), [0.3, 1.7]] : q.includes('parallèles') ? [sx(0), sx(d), [0.3, 1.7]] : [sx(0), sy, [d * 0.6, d * 0.8]]; pres(v[0], long(moins(g(f(M)), M)), q);
  },
  'solides-longueurs'(q, v) { const n = nbs(q); if (q.includes('pavé')) return pres(v[0], Math.hypot(...n), q); if (q.includes('pyramide')) return pres(v[0], Math.hypot(n[0] / 2, n[1]), q); if (q.includes('sa hauteur.')) return pres(Math.hypot(v[0], n[0]), n[1], q); pres(v[0], Math.hypot(...n), q); },
  'solides-section'(q, v) { const [H, h, x] = nbs(q); assert.ok(h < H, q); pres(v[0], x * (h / H) ** (q.includes('aire') ? 2 : 1), q); },
};
// Les droites tracées dans un repère, relues sur le dessin avec les axes et le quadrillage : [a, b] avec y = ax + b.
function traces(html) {
  const s = [...html.matchAll(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)" fill="none" stroke="var\(--(\w+)\)" stroke-width="([\d.]+)"/g)].map((m) => [m.slice(1, 5).map(Number), m[5], m[6]]);
  const axes = s.filter((x) => x[2] === '1.5').map((x) => x[0]), oy = axes.find((x) => x[1] === x[3])[1], ox = axes.find((x) => x[0] === x[2])[0];
  const grille = s.filter((x) => x[2] === '1' && x[0][0] === x[0][2]).map((x) => x[0][0]), u = (grille.at(-1) - grille[0]) / (grille.length - 1);
  return s.filter((x) => x[2] === '3').map(([[x1, y1, x2, y2]]) => { const a = Math.round((y1 - y2) / (x2 - x1) * 50) / 50; return [a, Math.round((oy - y1 - a * (x1 - ox)) / u * 10) / 10]; });
}

test('chaque leçon du programme a son contrôle', () => assert.deepEqual(Object.keys(CONTROLES).sort(), Object.keys(TEXTES).sort()));
for (const id of Object.keys(CONTROLES)) test(`réponses recalculées : ${id}`, () => { for (let g = 0; g < 1200; g++) { const ex = creer(id, g * 6151 + 3); CONTROLES[id](brut(ex.q), ex.v, ex); } });
