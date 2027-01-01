import { demander } from './supabase.js';
import { taille } from './feuille.js';

// Les photos des professeurs : allégées sur le téléphone, gardées tant qu'elles ne sont pas parties, puis envoyées dans un rangement privé.
const RANGEMENT = 'photos-profs';
export const MAX = 20;

export async function alleger(fichier) {
  const url = URL.createObjectURL(fichier), img = new Image();
  try {
    img.src = url; await img.decode();
    const c = document.createElement('canvas'); [c.width, c.height] = taille(img.naturalWidth, img.naturalHeight);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.8));
    c.width = c.height = 0; // rend la mémoire tout de suite : les petits téléphones en ont peu
    if (!blob) throw new Error('photo_illisible');
    return blob;
  } finally { URL.revokeObjectURL(url); }
}

// L'envoi en préparation reste sur l'appareil : ouvrir l'appareil photo peut fermer la page sur un petit téléphone.
let ouverture = null;
const base = () => (ouverture ??= new Promise((ok, non) => {
  const r = indexedDB.open('kodaexam-photos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('envois');
  r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error);
}).catch((e) => { ouverture = null; throw e; }));
async function ranger(mode, f) {
  try { const b = await base(); return await new Promise((ok, non) => { const t = b.transaction('envois', mode), r = f(t.objectStore('envois')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => non(t.error); }); } catch { return undefined; }
}
export const lireEnvoi = (cle) => ranger('readonly', (s) => s.get(cle));
export const garderEnvoi = (cle, envoi) => ranger('readwrite', (s) => (envoi ? s.put(envoi, cle) : s.delete(cle)));

const dejaLa = (e) => String(e?.statusCode ?? e?.status) === '409' || /already exists/i.test(e?.message ?? '');
// Une photo déjà arrivée n'est pas une erreur : on reprend un envoi coupé là où il s'est arrêté.
export async function monter(nom, blob) {
  const { error } = await demander((b) => b.storage.from(RANGEMENT).upload(nom, blob, { contentType: 'image/jpeg' }));
  return error && !dejaLa(error) ? error : null;
}
export const effacer = (noms) => demander((b) => b.storage.from(RANGEMENT).remove(noms));
// Des adresses privées, valables une heure.
export async function adresses(noms) {
  const { data, error } = await demander((b) => b.storage.from(RANGEMENT).createSignedUrls(noms, 3600));
  return { data: data?.map((x) => x.signedUrl), error };
}
