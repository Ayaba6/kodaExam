// Ce que les examens blancs de toutes les matières ont en commun : lire un sujet, le composer, relire une question.
// sources : { id: () => parties }. Une partie : { titre, sous, contexte?, questions }.

// La bonne réponse d'une question à choix ne doit pas être toujours à la même place : on la place ici, autant de fois à chaque rang.
const PLACES = ['1302', '2031', '0213', '3120', '1023', '2310', '0132', '3201'];
function placer(n, parties) {
  let j = 0;
  return parties.map((p) => ({ ...p, questions: p.questions.map((x) => {
    if (!x.qcm || x.ordre) return x; // ordre : les lettres du vrai sujet
    const l = x.sel[0].filter((o) => o !== x.v[0]); l.splice(+PLACES[(n + 3 * Math.floor(j / 4)) % 8][j++ % 4], 0, x.v[0]);
    return { ...x, sel: { 0: l } };
  }) }));
}

export function fabrique(examens, sources) {
  const SUJETS = {}; // écrits seulement quand on les ouvre
  for (const [id, creer] of Object.entries(sources)) { let l; Object.defineProperty(SUJETS, id, { enumerable: true, get: () => (l ??= placer(examens.findIndex((x) => x.id === id), creer())) }); }
  const questions = (id) => SUJETS[id].flatMap(({ contexte, questions: l }, groupe) => l.map((x) => ({ ...x, contexte, groupe })));
  return {
    SUJETS,
    composerSujet: (id) => questions(id).map((x, k) => ({ id: x.chapitre, graine: `a:${id}:${k}`, groupe: x.groupe })),
    // Une question d'un sujet : « a:2025-1:rang ». Une question à tracer n'a pas de case à remplir.
    relireSujet(id, rang) {
      const { contexte, ...x } = questions(id)[rang], ex = x.trace ? { a: '', v: [], ...x } : x;
      return contexte ? { ...ex, contexte, question: x.q, q: `<p>${contexte}</p><p>${x.q}</p>` } : ex;
    },
  };
}
