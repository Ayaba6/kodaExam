// La note d'une question : tout ou rien, sauf la situation d'intégration. Là, les bons calculs valent 3 points sur 4.
// Une conclusion sans le bon calcul ne vaut rien : « oui » ou « non » peut se deviner.
// Avec « bareme », chaque morceau de la question a ses points, comme sur le vrai sujet.
export function pointsDe(ex, saisies, juger, chacune = 1) {
  if (juger(ex, saisies).etat === 'juste') return ex.points ?? chacune;
  if (ex.bareme) {
    let i = 0;
    return ex.bareme.reduce((t, [n, p]) => {
      const debut = i, decaler = (x) => Object.fromEntries(Object.entries(x ?? {}).map(([k, l]) => [k - debut, l])), sel = decaler(ex.sel), proche = decaler(ex.proche), txt = ex.txt?.[debut] && decaler(ex.txt);
      i += n;
      return t + (juger({ v: ex.v.slice(debut, i), sel, proche, txt }, saisies.slice(debut, i)).etat === 'juste' ? p : 0);
    }, 0);
  }
  if (!ex.redaction) return 0;
  const n = ex.v.length - 1, calculs = { v: ex.v.slice(0, n) };
  return juger(calculs, saisies.slice(0, n)).etat === 'juste' ? ex.points - 1 : 0;
}
