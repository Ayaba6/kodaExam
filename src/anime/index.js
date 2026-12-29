// Les chapitres qui ont un cours animé. Chaque cours est un fichier à part, chargé seulement quand on l'ouvre.
//   decors : fonds propres au cours ; objets : { nom: { svg, visage, ton, effet } }
//   scenes : qui parle, dit (court), voix (si la phrase a des signes), humeur, pose, autres : { nom: [humeur, pose] },
//     va : { nom: [x, y, taille] } déplace ou fait venir, null fait partir ; une personne n'a besoin que de x
//     q : { choix, bon, oui, non } arrête l'histoire jusqu'à la bonne réponse
//   retiens : trois images [objet, phrase]
export const ANIMES = {
  racines: () => import('./racines.js'),
  'svt-digestion': () => import('./svt-digestion.js'),
  'hg-guerre1': () => import('./hg-guerre1.js'),
};
// Les autres sont écrites dans le format court de ecrire.js, par paquets.
const deux = (p) => async (id) => { const [{ lecon, paquet }, m] = await Promise.all([import('./ecrire.js'), p()]); return { default: lecon(paquet(m.default)[id]) }; };
export const PAQUETS = [
  [() => import('./maths1.js'), 'intervalles encadrements absolue sans-barres sommes-racines developper-racines denominateur comparer-racines carre-egal vecteurs-chasles vecteurs-calcul colineaires equations equations-fractions equations-produit problemes pythagore pythagore-reciproque relations-metriques projection'],
  [() => import('./maths2.js'), 'reduire-ordonner polynomes factoriser thales thales-papillon thales-reciproque partage-segment repere orthogonaux quadrilatere cercle droites droites-points droites-tracer angles angles-figures trigo trigo-cotes trigo-angle trigo-exactes'],
  [() => import('./maths3.js'), 'rationnelles rationnelles-images systemes-directs systemes-graphique systemes affines-images affines affines-graphique affines-intervalles stats classes cumules diagrammes inequations-couple inequations-systeme droite-cercle tangente isometries-images isometries-proprietes solides solides-longueurs solides-section'],
  [() => import('./pc1.js'), 'pc-poids pc-poulies pc-travail pc-mecanique pc-rendement pc-moteur pc-circuits pc-ohm pc-associations pc-energie pc-chaleur pc-lentilles pc-lumiere pc-air pc-chimie pc-ions pc-electrolyse pc-eau pc-alcanes pc-oxydation'],
  [() => import('./svt1.js'), 'svt-cellule svt-squelette svt-os svt-muscle svt-nerveux svt-reflexe svt-oeil svt-aliments svt-dents svt-sang svt-anomalies svt-coeur svt-respiration svt-poumons svt-urinaire svt-puberte svt-reproduction svt-grossesse svt-contraception svt-avortement svt-microbes svt-infection svt-immunite svt-maladies svt-vaccins svt-alcool svt-tabac svt-drogues'],
  [() => import('./hg1.js'), 'hg-imperialisme hg-berlin hg-conquetes hg-resistances hg-partage hg-russie hg-crise1929 hg-fascismes hg-guerre2 hg-afriqueguerre hg-onu hg-emancipation hg-anglophone hg-francophone hg-lusophone hg-hautevolta hg-ua hg-conflits hg-aes'],
  [() => import('./hg2.js'), 'hg-burkina hg-environnement hg-population hg-demographie hg-amenagement hg-agriculture hg-elevage hg-artisanat hg-industrie hg-echanges hg-tourisme hg-ao-carte hg-ao-milieux hg-ao-population hg-ao-agriculture hg-ao-industrie hg-ao-echanges hg-integration hg-afrique hg-afrique-population hg-villes'],
  [() => import('./hg3.js'), 'hg-afrique-agriculture hg-afrique-industrie hg-organisations hg-echelle'],
  [() => import('./fr1.js'), 'fr-nature fr-fonctions fr-expansions fr-phrases fr-registres fr-voix fr-relief fr-degres fr-pronoms fr-propositions fr-circonstances fr-transformer fr-discours fr-conjugaison fr-composes fr-modes fr-valeurs fr-participe fr-pronominaux fr-accords fr-homophones'],
  [() => import('./fr2.js'), 'fr-ponctuation fr-dictee fr-derives fr-sens fr-champs fr-figures fr-comprendre fr-types fr-lettre fr-lettre-officielle fr-portrait fr-dialogue fr-suite fr-argumenter fr-debat'],
  [() => import('./en1.js'), 'en-present en-past en-continuous en-perfect en-pluperfect en-future en-modals en-verbforms en-irregular en-questions en-tags en-short en-passive en-reported en-conditionals en-relatives en-linkers en-exclamations en-nouns'],
  [() => import('./en2.js'), 'en-articles en-quantifiers en-pronouns en-comparatives en-prepositions en-makedo en-words en-synonyms en-health en-environment en-population en-society en-reading en-answers en-opinion en-letter en-situation'],
];
for (const [p, ids] of PAQUETS) for (const id of ids.split(' ')) ANIMES[id] = () => deux(p)(id);
// Où est chacun à la scène n : { nom: { x, y, e, la } }. Ce qui n'est pas là attend à l'endroit où il arrivera.
export function places({ scenes }, n) {
  const l = {};
  scenes.forEach(({ va = {} }, i) => {
    for (const [nom, p] of Object.entries(va)) {
      if (p) { const ici = { x: p[0], y: p[1] ?? 205, e: p[2] ?? 1, la: i <= n }; if (i <= n || !l[nom]) l[nom] = ici; } else if (i <= n) l[nom] = { ...l[nom], la: false };
    }
  });
  return l;
}
