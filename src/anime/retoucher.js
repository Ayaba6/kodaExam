// Les phrases d'un cours animé changées par un professeur. Les dessins et les personnages restent.
// La voix lit alors la nouvelle phrase, sans notre prononciation écrite à la main.
const mieux = (t, avant) => (typeof t === 'string' && t.trim() ? t.trim() : avant);
export function retoucherFilm(film, r) {
  if (!r?.scenes && !r?.retiens) return film;
  const scenes = film.scenes.map((s, i) => {
    const x = r.scenes?.[i];
    if (!x) return s;
    const dit = mieux(x.dit, s.dit), y = { ...s, dit, voix: dit === s.dit ? s.voix : undefined };
    if (s.q) { const oui = mieux(x.oui, s.q.oui), non = mieux(x.non, s.q.non); y.q = { ...s.q, choix: s.q.choix.map((c, k) => mieux(x.choix?.[k], c)), oui, non, ouiVoix: oui === s.q.oui ? s.q.ouiVoix : undefined, nonVoix: non === s.q.non ? s.q.nonVoix : undefined }; }
    return y;
  });
  return { ...film, scenes, retiens: film.retiens.map(([o, t, ...plus], i) => [o, mieux(r.retiens?.[i], t), ...plus]) };
}
