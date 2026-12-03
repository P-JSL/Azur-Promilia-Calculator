'use strict';
(function(root){
const cap=(x,a,b)=>Math.min(b,Math.max(a,x));
function stat(base,externalRate=0,externalFlat=0,battleBase=0,battleRate=0,battleFlat=0){return (base*(1+externalRate)+externalFlat+battleBase)*(1+battleRate)+battleFlat;}
function damage(s,h){
 const tr=h.type==='trans';
 const def=Math.max(0,(s.def*(1-s.defDown)-s.flatPen)*(1-s.pen));
 const defense=(s.level*5+500)/(s.level*5+500+def);
 const elem=Math.max(0,1+(h.elementBonus-h.resist+h.resistDown)*h.elementCoef);
 const all=Math.max(0,1+s.all-s.reduction+h.tag);
 const strength=tr?Math.max(1,1+s.strength/100):1+s.strength/4000;
 const crit=tr?2:Math.max(1,s.critDamage-s.critResist);
 const p=cap(tr?s.transCrit:s.crit,0,1);
 const armor=h.broken?(1+s.breakCommon)*(tr?1:1+s.breakNormal):1;
 const base=h.base*(tr?.4*h.coeff:h.coeff/100);
 const raw=Math.max(0,base*defense*elem*all*strength*h.other*armor);
 // Multi-hit aggregates lack per-hit coefficients; defer rounding to display.
 const expected=(raw*(1-p)+raw*crit*p)*h.count;
 return {expected,raw:raw*h.count,critical:raw*crit*h.count,def,defense,elem,all,strength,armor};
}
const api={stat,damage};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof globalThis==='undefined'?this:globalThis);
