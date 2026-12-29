import { Fragment, useEffect, useId, useRef } from 'react';

// Le HTML vient uniquement de nos fichiers src/maths et src/matieres, jamais d'une saisie.
// Un « : » ou un « ? » ne passe jamais seul à la ligne, « 2 Al » ne se coupe pas, et ℝ prend une police qui sait le dessiner.
// Les espaces insécables gardent ensemble « (3 ; −5) », « 6 cm » et « 2 cahiers ».
const soigner = (t) => t.replace(/\((−?[\d,/]+) ; (−?[\d,/]+|m)\)/g, '($1\u00a0;\u00a0$2)').replace(/(\d) (?=(?:cm[²³]?|km|m)\b)/g, '$1\u00a0').replace(/ (?=[:;?!»%])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(^|[+→(] )(\d+) (?=[A-Z])/g, '$1$2\u00a0').replace(/ℝ/g, '<span class="ensemble">ℝ</span>');
export const Html = ({ de: Balise = 'span', texte, ...p }) => <Balise {...p} dangerouslySetInnerHTML={{ __html: soigner(texte) }} />;

export function Etapes({ etapes, complet }) {
  // Les nouvelles étapes s'écrivent l'une après l'autre, sans attendre celles déjà affichées.
  const avant = useRef(0);
  useEffect(() => { avant.current = etapes.length; }, [etapes.length]);
  return <ol className="etapes">{etapes.map((s, i) => {
    const p = { style: { '--i': Math.max(0, i - avant.current) }, className: complet && i === etapes.length - 1 ? 'fin' : '' };
    if (typeof s === 'string') return <Html de="li" key={i} texte={s} {...p} />;
    // Une étape détaillée : ce qu'on fait, le calcul, puis pourquoi.
    return (
      <li key={i} {...p} className={`e-pas ${p.className}`}>
        <Html de="strong" texte={s.faire} />
        {s.calcul.map((c, k) => <Html de="div" className="e-calcul" key={k} texte={c} />)}
        {s.pourquoi && <Html de="p" className="e-pourquoi" texte={s.pourquoi} />}{s.dessin && <div dangerouslySetInnerHTML={{ __html: s.dessin }} />}
      </li>
    );
  })}</ol>;
}

// La réponse rédigée, comme sur une copie. Seulement pour les situations d'intégration.
export const Redaction = ({ ex }) => ex.redaction && (
  <div className="e-redaction"><strong>Un exemple de réponse bien rédigée</strong>{ex.redaction.map((t) => <Html de="p" key={t} texte={t} />)}</div>
);

export function Champs({ ex, valeurs, changer, bloque }) {
  const groupe = useId();
  if (ex.qcm) return (
    <fieldset className="choix" disabled={bloque}>
      <legend className="cache">Choisis une réponse</legend>
      {ex.sel[0].map((o, k) => (
        <label key={o} className={bloque && (o === ex.v[0] || ex.aussi?.includes(o)) ? 'bon' : ''}>
          <input type="radio" name={groupe} checked={valeurs[0] === o} onChange={() => changer([o])} />{ex.ordre && <b>{'abcd'[k]})</b>}<Html texte={o} />
        </label>
      ))}
    </fieldset>
  );
  return (
    <div className={`reponse ${ex.txt ? 'texte' : ex.v.length > 2 && !ex.a.includes('<br>') ? 'court' : ''}`}>
      {ex.a.split(/(\{\d\}|<br>)/).map((m, k) => {
        if (m === '<br>') return <br key={k} />;
        const i = /^\{\d\}$/.test(m) ? +m[1] : -1;
        if (i < 0) return m && <Html key={k} texte={m} />;
        const commun = { value: valeurs[i] ?? '', disabled: bloque, onChange: (e) => { const v = [...valeurs]; v[i] = e.target.value; changer(v); } };
        return ex.sel?.[i]
          ? <select key={k} aria-label={`Réponse ${i + 1}, à choisir`} {...commun}><option value="">?</option>{ex.sel[i].map((o) => <option key={o}>{o}</option>)}</select>
          : <input key={k} aria-label={`Réponse ${i + 1}`} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck="false" {...commun} />;
      })}
      {ex.note && <Fragment><br /><small>{ex.note}</small></Fragment>}
    </div>
  );
}

export function Barres({ chapitres, noms }) {
  return chapitres.map((c) => (
    <div className="barre" key={c.chapitre}>
      <span>{noms[c.chapitre] || c.chapitre}</span><span>{c.reussis} sur {c.total}</span>
      <i><b style={{ width: `${(100 * c.reussis) / c.total}%` }} /></i>
    </div>
  ));
}
