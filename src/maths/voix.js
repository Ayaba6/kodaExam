import { simple } from './ecriture.js';

// Ce que la voix doit dire pour un calcul écrit : « √96 = 4√6 » devient « racine de 96 égale 4 racine de 6 ».
const epeler = (m) => [...m].join(' ');
export function dire(html) {
  let t = simple(html.replace(/([^\s.,:;?!])<br>/g, '$1. ')).replace(/\u00a0/g, ' ');
  const r = (a, b) => { t = t.replace(a, b); };
  r(/[«»]/g, ''); r(/Δ/g, 'delta');
  r(/⟫ ?\((−?[\d,]+) ; (−?[\d,]+)\)/g, '⟫, de coordonnées $1 et $2'); r(/([vV]ecteurs? )⟪([^⟫]*)⟫/g, '$1$2'); r(/⟪([^⟫]*)⟫/g, ' vecteur $1 ');
  // Un encadrement se dit « … est entre … et … ».
  r(/(donne |que | et )(−?[\d,]+) [<≤] ([^<≤:.]{1,12}?) [<≤] (−?[\d,]+)(?=[ .]|$)/g, '$1$3 est entre $2 et $4');
  r(/(^|: |donne )((?:(?!, )[^<≤:.])+) [<≤] ((?:(?!, )[^<≤:.])+) [<≤] ((?:(?!, )[^<≤:.])+)/g, '$1$3 est entre $2 et $4');
  r(/√⟦([^⟧]*)⟧(?= [+−])/g, ' racine de $1, '); r(/√⟦([^⟧]*)⟧/g, ' racine de $1 ');
  r(/√(\d+)(?= [+−])/g, ' racine de $1, '); r(/√(\d+)/g, ' racine de $1 ');
  r(/(\p{L})_(\p{L})/gu, '$1 de $2 ');
  // Unités et symboles collés aux nombres.
  r(/(\d) km\b/g, '$1 kilomètres'); r(/cm³/g, 'centimètres cubes'); r(/cm²/g, 'centimètres carrés'); r(/(\d) cm\b/g, '$1 centimètres'); r(/(\d) m³/g, '$1 mètres cubes'); r(/(\d) m²/g, '$1 mètres carrés'); r(/(\d) m(?![\p{L}])/gu, '$1 mètres'); r(/(\d) F\b/g, '$1 francs');
  r(/\bcm\b/g, 'centimètres'); r(/ ?%/g, ' pour cent'); r(/°/g, ' degrés');
  // Droites, segments, points et intervalles.
  r(/ ∈ /g, ' appartient à '); r(/\bI ∩ J/g, 'I inter J');
  r(/([lL]es droites) \(([A-Z]{1,2})\) et \(([A-Z]{1,2})\)/g, (_, a, b, c) => `${a} ${epeler(b)} et ${epeler(c)}`);
  r(/([lL]a droite|[lL]es droites) \(([A-Z]{1,2})\)/g, (_, a, b) => `${a} ${epeler(b)}`);
  r(/(^|[ (])\(([A-Z]{2}|[DL])\)/g, (_, a, b) => `${a}la droite ${epeler(b)}`);
  r(/([lL]e segment|[lL]e diamètre|[dD]iamètre) \[([A-Z]{2})\]/g, (_, a, b) => `${a} ${epeler(b)}`);
  r(/\[([A-Z]{2})\]/g, (_, b) => `le segment ${epeler(b)}`);
  r(/\bde le segment/g, 'du segment'); r(/\bà le segment/g, 'au segment');
  r(/S = ∅/g, 'L\'ensemble des solutions est vide'); r(/S = \{(−?\d+)\}/g, 'La seule solution est $1');
  r(/S = \{([^}]*)\}/g, (_, x) => `Les solutions sont ${x.replace(/ ; /g, ' et ')}`);
  r(/S = [[\]]([^;[\]]+) ; ([^;[\]]+)[[\]]/g, 'Les solutions vont de $1 à $2');
  r(/[[\]](−?[\d,∞−+]+) ; (−?[\d,∞−+]+)[[\]]/g, 'l\'intervalle de $1 à $2');
  r(/\b([A-Z])\((−?[\d,]+) ; (−?[\d,]+)\)/g, '$1, de coordonnées $2 et $3,');
  r(/\((−?[\d,]+) ; (−?[\d,]+)\)/g, '$1 et $2');
  r(/\b([fgP])\(([^()]*)\)/g, '$1 de $2');
  r(/\|([^|]+)\|/g, 'la valeur absolue de $1, ');
  // Parenthèses et puissances.
  r(/\((−?[\d,]+ [+−]) \((−[\d,]+)\)\)²/g, '$1 $2, le tout au carré, ');
  r(/\((\p{L}|−?[\d,]+|\d\/\d)\)²/gu, '$1, au carré, '); r(/\(( ?racine de [\d,]+? ?)\)²/g, '$1, au carré, '); r(/\(((?:cos|sin) [A-Z])\)²/g, '$1, au carré, ');
  r(/\(([^()]*)\)²/g, '$1, le tout au carré, '); r(/\(([^()]*)\)³/g, '$1, le tout au cube, ');
  r(/\)\(/g, ', fois, '); r(/([\d\p{L}])\((?=[^)]*[+−])/gu, '$1, fois, '); r(/\((−?[\d,]+)\)/g, ' $1 '); r(/[()[\]]/g, ', ');
  r(/²/g, ' au carré '); r(/³/g, ' au cube '); r(/⁴/g, ' puissance 4 '); r(/⁵/g, ' puissance 5 ');
  r(/\bcos\b/g, 'cosinus'); r(/\bsin\b/g, 'sinus'); r(/\btan\b/g, 'tangente');
  // Lettres collées : on les épelle.
  r(/\b[A-Z]{2,4}\b/g, epeler); r(/(\d)([A-Za-z])(?![\p{L}])/gu, '$1 $2'); r(/\bax\b/g, 'a x'); r(/(\d) ?AB/g, '$1 A B');
  // Signes de calcul.
  r(/−∞/g, 'moins l\'infini'); r(/\+∞/g, 'plus l\'infini');
  r(/([A-Z]|hypoténuse|opposé|adjacent|taille|hauteur) \/ (?=[A-Zhcg])/g, '$1 sur '); r(/(\d)\/(\d)/g, '$1 sur $2'); r(/ \/ /g, ' divisé par ');
  r(/ ≤ /g, ' est inférieur ou égal à '); r(/ ≥ /g, ' est supérieur ou égal à '); r(/ < /g, ' est plus petit que '); r(/ > /g, ' est plus grand que '); r(/ ≠ /g, ' est différent de ');
  r(/≤/g, 'inférieur ou égal'); r(/≥/g, 'supérieur ou égal'); r(/=/g, ' égale '); r(/≈/g, ' égale environ '); r(/×/g, ' fois '); r(/\+/g, ' plus '); r(/−/g, ' moins '); r(/ℝ/g, 'R'); r(/π/g, 'pi');
  r(/ [:;] /g, ', '); r(/moins +moins/g, 'moins, moins'); r(/(valeur absolue de [^,]*, +)est (inf|sup)érieur/g, '$1est $2érieure');
  return t.replace(/\s+/g, ' ').replace(/(?: ?,){2,}/g, ',').replace(/ ([,.])/g, '$1').replace(/,([.?!])/g, '$1').replace(/^[ ,]+|[ ,]+$/g, '');
}
