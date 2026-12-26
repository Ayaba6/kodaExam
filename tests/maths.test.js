// Recalcule chaque réponse à partir de l'énoncé, sans passer par le générateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPITRES, creer, nombre } from '../src/maths/generateurs.js';
import { verifier } from '../src/maths/verifier.js';
import { COURS } from '../src/maths/cours.js';
import { bilan, fusionner } from '../src/lib/journal.js';

test('les réponses des exercices sont justes', () => {
const strip=s=>s.replace(/<svg.*?<\/svg>/gs,'').replace(/<[^>]+>/g,'').replace(/−/g,'-');
const I=s=>(s.match(/-?\s?\d+/g)||[]).map(x=>+x.replace(/\s/g,''));
const fail=(...x)=>assert.fail(x.join(' | '));
const lin=e=>{let a=0,b=0;for(const m of e.replace(/\s/g,'').matchAll(/([+-]?)(\d*)(x?)/g)){if(!m[0])continue;const v=(m[1]=='-'?-1:1)*(m[2]?+m[2]:1);m[3]?a+=v:b+=v}return[a,b]};
for(let c=0;c<CHAPITRES.length;c++)for(let s=0;s<4000;s++){const x=creer(c,s*977+c),q=strip(x.q),v=x.v,id=CHAPITRES[c].id;let ok=true;
 const all=JSON.stringify([x.q,x.s,x.a]);if(/undefined|NaN|\+ −|− −|1x[^0-9²]/.test(all.replace(/\d1x/g,''))&&!/\b\d*1x/.test(all))ok=false;
 if(/undefined|NaN/.test(all))ok=false;
 if(id=='racines'){const N=[...q.matchAll(/√(\d+)/g)].map(m=>+m[1]);const val=N.reduce((a,b)=>a+Math.sqrt(b),0);ok&&=Math.abs(val-v[0]*Math.sqrt(v[1]))<1e-9;for(let d=2;d*d<=v[1];d++)if(v[1]%(d*d)==0)ok=false}
 if(id=='equations'){const e=q.split(': ')[1];if(e.includes('=')){const[l,r]=e.split('=').map(lin);ok&&=l[0]*v[0]+l[1]===r[0]*v[0]+r[1]&&l[0]!==r[0]}else{const[l,r]=e.split('≤').map(lin);const f=t=>l[0]*t+l[1]<=r[1];ok&&=f(v[1])&&f(v[1]+1)&&!f(v[1]-1)&&v[0]=='≥'}}
 if(id=='polynomes'){const m=q.match(/\((\d+)x ([+-]) (\d+)\)²/);const t=3;if(m){const y=(m[1]*t+(m[2]=='-'?-1:1)*m[3])**2;ok&&=y===v[0]*t*t+v[1]*t+v[2]}else{const k=q.match(/(\d+)x² - (\d+)/);ok&&=k[1]*t*t-k[2]===(v[0]*t-v[1])*(v[2]*t+v[3])}}
 if(id=='systemes'){const k=I(q);ok&&=k[0]*v[0]+k[1]*v[1]===k[2]&&k[3]*v[0]+k[4]*v[1]===k[5]&&k[0]*k[4]!==k[1]*k[3]}
 if(id=='affines'){const k=I(q);ok&&=v[0]*k[0]+v[1]===k[1]&&v[0]*k[2]+v[1]===k[3]}
 if(id=='pythagore'){const k=I(q);ok&&=q.includes('Calcule BC')?k[0]**2+k[1]**2===v[0]**2:k[0]**2-k[1]**2===v[0]**2}
 if(id=='thales'){const k=I(q);ok&&=k[0]*k[2]===v[0]*k[1]&&k[0]<k[1]}
 if(id=='repere'){const k=I(q);ok&&=k[2]-k[0]===v[0]&&k[3]-k[1]===v[1]&&v[0]**2+v[1]**2===v[2]**2}
 if(id=='stats'){const m=[...q.matchAll(/(\d+) élèves? (?:ont|a) (\d+)/g)].map(m=>[+m[1],+m[2]]);const N=m.reduce((a,b)=>a+b[0],0);ok&&=N===20&&Math.abs(m.reduce((a,b)=>a+b[0]*b[1],0)/20-v[0])<1e-9&&m.filter(b=>b[1]>=10).reduce((a,b)=>a+b[0],0)*5===v[1]}
 if(!ok)fail(id,q,v)}
});

test('verifier accepte la bonne réponse et refuse les autres', () => {
  CHAPITRES.forEach((_, c) => { for (let s = 0; s < 300; s++) {
    const ex = creer(c, s), bon = ex.v.map((v) => String(v).replace('.', ','));
    assert.equal(verifier(ex, bon).etat, 'juste');
    const k = ex.v.findIndex((v) => typeof v === 'number');
    assert.equal(verifier(ex, bon.map((v, i) => (i === k ? String(ex.v[k] + 1) : v))).etat, 'faux');
    assert.equal(verifier(ex, []).etat, 'incomplet');
  } });
  assert.equal(nombre('−3'), -3); assert.equal(nombre('3/4'), 0.75); assert.ok(Number.isNaN(nombre('abc')));
});

test('chaque chapitre a un plan complet', () => {
  CHAPITRES.forEach((c) => ['idee', 'regles', 'methode', 'exemple', 'pieges'].forEach((k) => assert.ok(COURS[c.id]?.[k]?.length, `${c.id} ${k}`)));
});

test('bilan et fusion', () => {
  const j = [{ id: 'a', chapitre: 'x', reussi: true, fait_le: '2026-12-26T10:00:00Z' }, { id: 'b', chapitre: 'x', reussi: false, fait_le: '2026-12-25T10:00:00Z' }, { id: 'c', chapitre: 'x', reussi: true, fait_le: '2026-12-01T10:00:00Z' }];
  const b = bilan(j, new Date('2026-12-26T12:00:00Z'));
  assert.deepEqual([b.total, b.reussis, b.jours], [2, 1, 2]);
  assert.equal(fusionner(j, [j[0]]).length, 3);
});
