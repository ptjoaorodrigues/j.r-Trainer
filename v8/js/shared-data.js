/* J.R Trainer V8 — shared demo data store.
 * Client-side only. Never use real/sensitive student data before secure backend/auth.
 */
(function(){
 const STUDENTS_KEY="jr_v8_students_demo";
 const MODULE_KEYS={
  agenda:"jr-trainer-v8-demo-sessions",payments:"jr-trainer-v8-demo-payments",
  contracts:"jr-v8-demo-contracts",assessment:"jr-v8-demo-assessments",
  tracking:"jr-v8-demo-session-tracking",bookings:"jr-v8-demo-bookings"
 };
 function read(key){try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return[]}}
 function write(key,rows){localStorage.setItem(key,JSON.stringify(rows));return rows}
 function students(){return read(STUDENTS_KEY)}
 function findStudent(name){return students().find(s=>(s.name||"").trim().toLowerCase()===(name||"").trim().toLowerCase())||null}
 function studentOptions(select,selected){if(!select)return;const current=selected||select.value;select.innerHTML='<option value="">Seleciona um aluno da ficha…</option>';students().filter(s=>s.name).sort((a,b)=>a.name.localeCompare(b.name,"pt")).forEach(s=>{const o=document.createElement("option");o.value=s.name;o.textContent=s.name;select.append(o)});if(current&&students().some(s=>s.name===current))select.value=current}
 function bindStudentSelect(){const s=document.getElementById("student");if(s&&s.tagName==="SELECT")studentOptions(s)}
 window.JRV8Data={students,findStudent,read,write,studentOptions,bindStudentSelect,keys:MODULE_KEYS};
 document.addEventListener("DOMContentLoaded",bindStudentSelect);
})();