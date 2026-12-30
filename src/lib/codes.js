// Les codes de déblocage, et les messages WhatsApp qui vont avec. Un code a 8 signes, écrits ABCD-EFGH.
export const nettoyer = (s) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
export const ecrireCode = (s) => nettoyer(s).replace(/^(.{4})(?=.)/, '$1-');
export const codeComplet = (s) => nettoyer(s).length === 8;

const liste = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms.at(-1)}` : noms[0]);
export const messageDemande = ({ prenom, noms, total }) => `Bonjour${prenom ? `, je suis ${prenom}` : ''}. Je veux débloquer ${liste(noms)} sur KodaExam, pour ${total}. Sur quel numéro je fais le dépôt ?`;
// Le code est après # : il reste sur le téléphone de l'élève, il n'est pas envoyé au site avec l'adresse.
export const messageCode = ({ pour, noms, code, site }) => `Bonjour${pour ? ` ${pour}` : ''}. Ton code KodaExam : ${ecrireCode(code)}\nIl ouvre ${liste(noms)}.\nTouche ce lien, connecte-toi et valide : ${site}/code#${ecrireCode(code)}\nIl marche une seule fois. Ne le donne à personne.`;
export const versWhatsApp = (numero, texte) => `https://wa.me/${numero}?text=${encodeURIComponent(texte)}`;
