// Une photo de téléphone pèse 4 à 8 Mo. À 2000 pixels, une page reste bien lisible et pèse dix fois moins.
export const taille = (l, h, cote = 2000) => { const k = Math.min(1, cote / Math.max(l, h)); return [Math.max(1, Math.round(l * k)), Math.max(1, Math.round(h * k))]; };

// Chaque photo est rangée chez son auteur, dans son envoi : la base s'en sert pour vérifier les droits.
export const chemin = (auteur, envoi, photo) => `${auteur}/${envoi}/${photo}.jpg`;
