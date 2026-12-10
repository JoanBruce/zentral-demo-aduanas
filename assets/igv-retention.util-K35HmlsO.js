const I=(T,n)=>{if(!T)return!0;const t=new Date(`${n}T00:00:00Z`);return t.setUTCMonth(t.getUTCMonth()-6),T<t.toISOString().slice(0,10)};export{I as i};
