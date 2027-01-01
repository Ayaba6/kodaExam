import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { AMIS, EXERCICES, lienInvitation, progres } from '../src/lib/invitation.js';
import { codeComplet, ecrireCode, messageCode, messageDemande, messageProf, nettoyer, secretFacile, tirerSecret, versWhatsApp } from '../src/lib/codes.js';

test('un code se lit bien, quelle que soit la façon de le taper', () => {
  for (const x of ['ABCDEFGH', 'abcd-efgh', ' abcd efgh ', 'ABCD–EFGH']) assert.equal(ecrireCode(x), 'ABCD-EFGH');
  assert.equal(ecrireCode('abcd'), 'ABCD');
  assert.equal(ecrireCode('abcde'), 'ABCD-E');
  assert.equal(nettoyer(null), '');
  assert.ok(codeComplet('abcd-2345') && !codeComplet('abcd-234'));
});

test('les messages WhatsApp disent tout ce qu\'il faut', () => {
  const d = messageDemande({ prenom: 'Awa', noms: ['SVT', 'Anglais', 'Français'], total: '6 000 F' });
  assert.ok(d.includes('je suis Awa') && d.includes('SVT, Anglais et Français') && d.includes('6 000 F'));
  assert.ok(messageDemande({ noms: ['SVT'], total: '2 000 F' }).startsWith('Bonjour. '));
  const c = messageCode({ pour: 'Awa', noms: ['SVT'], code: 'ABCDEFGH', site: 'https://exemple.bf' });
  assert.ok(c.includes('https://exemple.bf/code#ABCD-EFGH') && c.includes('Il ouvre SVT.'));
  assert.equal(new URL(versWhatsApp('22670000000', c)).searchParams.get('text'), c);
});

test('la base et l\'appli parlent des mêmes erreurs', () => {
  const sql = readFileSync('supabase/migrations/0003_codes.sql', 'utf8'), js = readFileSync('src/lib/supabase.js', 'utf8');
  for (const [, e] of sql.matchAll(/'erreur', '(\w+)'/g)) assert.ok(js.includes(`  ${e}: `), e);
});

test('inviter : 5 amis actifs donnent une matière, et l\'appli compte comme la base', () => {
  assert.deepEqual(progres(), { cadeaux: 0, pas: 0, reste: 5 });
  assert.deepEqual(progres({ actifs: 3, prises: 0 }), { cadeaux: 0, pas: 3, reste: 2 });
  assert.deepEqual(progres({ actifs: 5, prises: 0 }), { cadeaux: 1, pas: 5, reste: 0 });
  assert.deepEqual(progres({ actifs: 6, prises: 1 }), { cadeaux: 0, pas: 1, reste: 4 });
  assert.equal(progres({ actifs: 4, prises: 1 }).cadeaux, 0); // un ami a supprimé son compte
  assert.equal(new URL(lienInvitation('https://exemple.bf', 'ABCDEFGH')).hash, '#ABCD-EFGH');
  const sql = readFileSync('supabase/migrations/0004_invitations.sql', 'utf8');
  assert.ok(sql.includes(`limit ${EXERCICES}) x) = ${EXERCICES}`) && sql.includes(`c.actifs / ${AMIS} <= c.prises`));
});

test('le compte d\'un professeur : un code secret solide, et un message complet', () => {
  for (const x of ['111111', '123456', '987654', '012345']) assert.ok(secretFacile(x), x);
  for (let i = 0; i < 500; i++) { const c = tirerSecret(); assert.match(c, /^\d{6}$/); assert.ok(!secretFacile(c), c); }
  const m = messageProf({ prenom: 'Zongo', numero: '70 00 00 09', secret: '482913', noms: ['SVT', 'Anglais'], site: 'https://exemple.bf' });
  for (const x of ['Zongo', '70 00 00 09', '482913', 'SVT et Anglais', 'https://exemple.bf/compte?mode=connexion&suite=/professeur']) assert.ok(m.includes(x), x);
  assert.ok(new URL(versWhatsApp('22670000009', m)).searchParams.get('text') === m);
});
