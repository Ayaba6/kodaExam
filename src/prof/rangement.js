// Les chapitres d'une matière, avec leurs leçons. Un chapitre se reconnaît à sa première leçon.
export const chapitresDe = (m) => {
  if (m.programme) return m.programme.flatMap((x) => x.chapitres.filter((c) => c.lecons.length).map((c) => ({ t: c.t, periode: x.t, lecons: c.lecons })));
  let i = 0;
  return m.parties.map(([t, n]) => { i += n; return { t, lecons: m.chapitres.slice(i - n, i) }; });
};
