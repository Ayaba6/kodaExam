// Les corrigés numérotés des vraies feuilles de français et d'anglais.
// Une partie : « ## nom | points ». Une réponse : « numéro | réponse ». Une remarque : « ! texte ».
export function lireCorrige(texte) {
  const x = { remarques: [], parties: [] };
  for (const l of texte.trim().split('\n').map((t) => t.trim()).filter(Boolean)) {
    if (l.startsWith('!')) { x.remarques.push(l.slice(1).trim()); continue; }
    const k = l.indexOf('|'), debut = (k < 0 ? l : l.slice(0, k)).trim(), fin = k < 0 ? '' : l.slice(k + 1).trim();
    if (l.startsWith('##')) x.parties.push({ titre: debut.slice(2).trim(), points: +fin, lignes: [] });
    else x.parties.at(-1).lignes.push([debut, fin]);
  }
  return x;
}
