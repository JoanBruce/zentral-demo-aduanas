const n=200;function o(a){const i=[a.name,a.lastName].filter(Boolean).join(" ").trim()||a.email||"";return{id:a.id,name:i,isEmployee:a.type==="WORKER"}}export{n as U,o as u};
