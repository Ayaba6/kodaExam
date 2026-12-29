// Les corrections : chaque ligne de calcul écrite pour l'élève est recalculée.
import test from 'node:test';
import assert from 'node:assert/strict';
import './tout.js';
import { MATIERES } from '../src/matieres/liste.js';
import { creer } from '../src/matieres/contenu.js';
import { QCM_IDS, SITUATIONS } from '../src/maths/bepc.js';
import { BLANCS } from '../src/matieres/examens.js';
import { INTEGRATION_IDS } from '../src/maths/integration.js';

const brut = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/−/g, '-');
// Valeur d'un morceau qui ne contient que des nombres, sinon null. Les unités et les noms à la fin sont ignorés.
function valeur(m) {
  let e = m.trim().replace(/ (?:cm[²³]?|m[³]?|mm|km|g|kg|mg|Wh|min|N|J|W|kW|kWh|V|A|mA|Ω|δ|h|s|F|unités|minutes|%|L|kJ|°C|m\/s|g\/L|g\/cm³)\.?$/, '').replace(/[°.]$/, '');
  if (!/\d/.test(e) || !/^[\d\s,+\-×/()√²³]+$/.test(e) || (e.match(/\(/g) || []).length !== (e.match(/\)/g) || []).length) return null;
  e = e.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.').replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)').replace(/(\d|\))(?=\(|Math)/g, '$1*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/×/g, '*').replace(/(^|[(*/+-]\s*)-(?=\s*\()/g, '$1-1*').replace(/(^|\(|[*/+-] )-(\d+(?:\.\d+)?)(?=\*\*)/g, '$1(-$2)');
  try { return Function(`return ${e}`)(); } catch { return null; }
}
const memoire = new Map(), lue = (m) => { if (!memoire.has(m)) memoire.set(m, valeur(m)); return memoire.get(m); };
const unite = (m) => m.trim().match(/\d ([a-zA-ZΩδ]+[²³]?)$/)?.[1] ?? '';
function controler(x, vu) {
  for (const s of x.s) {
    assert.ok(s.faire && s.calcul.every((c) => typeof c === 'string' && c), x.q);
    assert.ok(!/undefined|NaN|\[object/.test(JSON.stringify(s)), JSON.stringify(s));
    for (const ligne of [...s.calcul, s.pourquoi ?? '']) for (const bout of brut(ligne).split(/ : |, | et | donc |\. | ; /)) {
      const m = bout.split(' = '), v = m.map(lue), u = m.map(unite), fin = u[u.length - 1];
      // « 650 g = 650 / 1000 = 0,65 kg » : on ne compare pas des grammes à des kilogrammes.
      for (let i = 1; i < v.length; i++) if (!(u[i - 1] && u[i - 1] !== fin) && v[i] !== null && v[i - 1] !== null) { vu.n++; assert.ok(Math.abs(v[i] - v[i - 1]) < 1e-6 * Math.max(1, Math.abs(v[i])), `${bout}  (${x.q.replace(/<svg.*?<\/svg>/gs, '')})`); }
    }
  }
}

test('chaque calcul des corrections de maths et de physique-chimie est juste', () => {
  const faibles = [];
  for (const c of MATIERES.filter((m) => ['maths', 'pc'].includes(m.id)).flatMap((m) => m.chapitres)) { const vu = { n: 0 }; for (let g = 0; g < 1500; g++) controler(creer(c.id, g * 7919 + 11), vu); if (!['pc-chimie', 'pc-moteur', 'rationnelles', 'vecteurs-chasles', 'affines-graphique'].includes(c.id) && vu.n <= 300) faibles.push(`${c.id} : ${vu.n}`); }
  assert.deepEqual(faibles, []);
});
test('chaque calcul des corrections du sujet type BEPC est juste', () => {
  const vu = { n: 0 };
  for (const q of QCM_IDS) for (let g = 0; g < 500; g++) controler(creer(q, `q:${q}:${g * 31}`), vu);
  for (const s of Object.keys(SITUATIONS)) for (let g = 0; g < 700; g++) for (let k = 0; k < 4; k++) controler(creer('racines', `s:${s}:${g * 17}:${k}`), vu);
  for (const s of INTEGRATION_IDS) for (let g = 0; g < 1500; g++) controler(creer('racines', `i:${s}:${g * 17}`), vu);
  for (const { SUJETS, composerSujet } of Object.values(BLANCS)) for (const id of Object.keys(SUJETS)) for (const q of composerSujet(id)) { const x = creer(q.id, q.graine); if (!x.trace) controler(x, vu); }
  assert.ok(vu.n > 20000, `${vu.n} calculs contrôlés`);
});
test('fonctions rationnelles : les factorisations écrites sont justes', () => {
  let n = 0;
  for (let g = 0; g < 1500; g++) for (const s of creer('rationnelles', g * 7919 + 11).s) for (const l of s.calcul) {
    const m = brut(l).match(/^x² - (\d+) = \(x - (\d+)\)\(x \+ (\d+)\)$/);
    if (m) { n++; assert.ok(m[2] === m[3] && m[2] ** 2 === +m[1], l); }
  }
  assert.ok(n > 300);
});
