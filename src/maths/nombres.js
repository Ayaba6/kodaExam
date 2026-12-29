// Les petits calculs dont toutes les matières ont besoin. Léger : il ne charge aucun cours de maths.
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// R(a, b) = entier au hasard entre a et b, P(liste) = élément au hasard. Même graine, mêmes tirages.
export const tirage=seed=>{const r=rng(seed),R=(a,b)=>a+Math.floor(r()*(b-a+1)),P=l=>l[R(0,l.length-1)];return[R,P]};
export const nombre=s=>{s=String(s).trim().replace(/[−–]/g,'-').replace(/\s/g,'').replace(',','.');const m=s.match(/^([+-]?\d+(?:\.\d+)?)(?:\/(\d+))?$/);return m&&+(m[2]??1)?+m[1]/(m[2]?+m[2]:1):NaN};
// Les carrés qui sortent d'une racine : 96 donne [4, 4].
export const carres=N=>{for(const c of [4,9,25,49])if(N%c===0)return [c,...carres(N/c)];return []};
