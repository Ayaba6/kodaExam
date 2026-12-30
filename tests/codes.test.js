import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { codeComplet, ecrireCode, messageCode, messageDemande, nettoyer, versWhatsApp } from '../src/lib/codes.js';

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
