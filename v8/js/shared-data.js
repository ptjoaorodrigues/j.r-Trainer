/* J.R Trainer V8 — central demo data/repository layer.
 * Browser localStorage only. No Supabase/auth/cloud yet.
 * Do not store real personal, financial or health data in this prototype.
 */
(function(){
 const STUDENTS_KEY="jr_v8_students_demo";
 const MODULE_KEYS={
  agenda:"jr-trainer-v8-demo-sessions",payments:"jr-trainer-v8-demo-payments",
  contracts:"jr-v8-demo-contracts",assessment:"jr-v8-demo-assessments",
  tracking:"jr-v8-demo-session-tracking",bookings:"jr-v8-demo-bookings",
  exercises:"jr-v8-demo-exercises",training:"jr-v8-demo-plans"
 };
 function read(key){try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x:[]}catch{return[]}}
 function write(key,rows){if(!Array.isArray(rows))throw new TypeError("Os dados têm de ser uma lista.");localStorage.setItem(key,JSON.stringify(rows));return rows}
 function students(){return read(STUDENTS_KEY)}
 function findStudent(name){return students().find(s=>(s.name||"").trim().toLowerCase()===(name||"").trim().toLowerCase())||null}
 function findStudentById(id){return students().find(s=>s.id===id)||null}
 const studentsRepository={
  list:()=>students(),
  get:id=>findStudentById(id),
  create:input=>{const now=new Date().toISOString(),row={...input,id:input.id||globalThis.crypto?.randomUUID?.()||("demo-"+Date.now()),created_at:input.created_at||now,updated_at:now};write(STUDENTS_KEY,[row,...students()]);return row},
  update:(id,input)=>{const rows=students(),i=rows.findIndex(s=>s.id===id);if(i<0)throw new Error("Aluno não encontrado.");rows[i]={...rows[i],...input,id,updated_at:new Date().toISOString()};write(STUDENTS_KEY,rows);return rows[i]},
  remove:id=>{const rows=students();if(!rows.some(s=>s.id===id))return false;write(STUDENTS_KEY,rows.filter(s=>s.id!==id));return true}
 };
 function studentOptions(select,selected){if(!select)return;const current=selected||select.value;select.innerHTML='<option value="">Seleciona um aluno da ficha…</option>';students().filter(s=>s.name).sort((a,b)=>a.name.localeCompare(b.name,"pt")).forEach(s=>{const o=document.createElement("option");o.value=s.name;o.textContent=s.name;select.append(o)});if(current&&students().some(s=>s.name===current))select.value=current}
 function bindStudentSelect(){document.querySelectorAll('select#student,select#planStudent').forEach(s=>studentOptions(s))}
 function repository(module){const key=MODULE_KEYS[module];if(!key)throw new Error("Módulo V8 desconhecido: "+module);return {list:()=>read(key),saveAll:rows=>write(key,rows),get:id=>read(key).find(x=>x.id===id)||null,add:row=>write(key,[...read(key),row]),update:id=>{const rows=read(key),i=rows.findIndex(x=>x.id===id);if(i<0)return false;return {rows,index:i}},remove:id=>write(key,read(key).filter(x=>x.id!==id)),clear:()=>write(key,[]),key}}
 function backfillStudentIds(module){const rows=read(MODULE_KEYS[module]);let changed=0;rows.forEach(row=>{if(!row.student_id&&row.student){const student=findStudent(row.student);if(student){row.student_id=student.id;changed++}}});if(changed)write(MODULE_KEYS[module],rows);return {updated:changed,total:rows.length}}
 function exportAllDemo(){const out={exported_at:new Date().toISOString(),students:students(),modules:{}};Object.keys(MODULE_KEYS).forEach(k=>out.modules[k]=read(MODULE_KEYS[k]));return out}
 window.JRV8Data={students,findStudent,findStudentById,studentsRepository,read,write,repository,studentOptions,bindStudentSelect,backfillStudentIds,exportAllDemo,keys:MODULE_KEYS};
 document.addEventListener("DOMContentLoaded",bindStudentSelect);
})();