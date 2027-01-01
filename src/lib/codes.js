// Les codes de déblocage, et les messages WhatsApp qui vont avec. Un code a 8 signes, écrits ABCD-EFGH.
export const nettoyer = (s) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
export const ecrireCode = (s) => nettoyer(s).replace(/^(.{4})(?=.)/, '$1-');
export const codeComplet = (s) => nettoyer(s).length === 8;

const liste = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms.at(-1)}` : noms[0]);
export const messageDemande = ({ prenom, noms, total }) => `Bonjour${prenom ? `, je suis ${prenom}` : ''}. Je veux débloquer ${liste(noms)} sur KodaExam, pour ${total}. Sur quel numéro je fais le dépôt ?`;
// Le code est après # : il reste sur le téléphone de l'élève, il n'est pas envoyé au site avec l'adresse.
export const messageCode = ({ pour, noms, code, site }) => `Bonjour${pour ? ` ${pour}` : ''}. Ton code KodaExam : ${ecrireCode(code)}\nIl ouvre ${liste(noms)}.\nTouche ce lien, connecte-toi et valide : ${site}/code#${ecrireCode(code)}\nIl marche une seule fois. Ne le donne à personne.`;
// Le code secret d'un compte : 6 chiffres, ni tous pareils, ni à la suite.
export const secretFacile = (c) => /^(\d)\1+$/.test(c) || '01234567890 9876543210'.includes(c);
export function tirerSecret() {
  for (;;) { const c = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0'); if (!secretFacile(c)) return c; }
}
export const messageProf = ({ prenom, numero, secret, noms, site, change }) => `Bonjour ${prenom}. ${change ? 'Voici votre nouveau code KodaExam.' : `Votre compte professeur KodaExam est prêt (${liste(noms)}).`}\nNuméro : ${numero}\nCode secret : ${secret}\nConnectez-vous ici : ${site}/compte?mode=connexion&suite=/professeur\nGardez ce code pour vous.`;
export const versWhatsApp = (numero, texte) => `https://wa.me/${numero}?text=${encodeURIComponent(texte)}`;
