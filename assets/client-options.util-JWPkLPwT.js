function i(e,l,t){if(l==null||l===""||Number(l)<=0)return e;const r=String(l);return e.some(u=>u.value===r)?e:[...e,{value:r,label:t?.trim()||`Cliente #${r}`}]}export{i as w};
