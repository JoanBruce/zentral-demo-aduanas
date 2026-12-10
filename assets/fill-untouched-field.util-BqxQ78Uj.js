const l=t=>t==null||t==="";function n(t,e,i,s={}){if(t.getFieldState(e).isDirty)return!1;const r=t.getValues(e);return s.onlyIfEmpty&&!l(r)||Object.is(r,i)?!1:(t.setValue(e,i),!0)}export{n as f};
