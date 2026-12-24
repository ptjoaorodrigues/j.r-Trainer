/* J.R Trainer V8 — central data layer with local demo + Supabase-ready student adapter.
 * Demo remains default. Supabase mode requires V8 client, Auth session and RLS.
 * Never use V7 credentials or store real sensitive data in demo mode.
 */
(function(){
 const STUDENTS_KEY="jr_v8_students_demo";
 const MODULE_KEYS={agenda:"jr-trainer-v8-demo-sessions",payments:"jr-trainer-v8-demo-payments",contracts:"jr-v8-demo-contracts",assessment:"jr-v8-demo-assessments",tracking:"jr-v8-demo-session-tracking",bookings:"jr-v8-demo-bookings",exercises:"jr-v8-demo-exercises",training:"jr-v8-demo-plans"};
 const mode=()=>window.JRV8Supabase?.mode==="supabase"&&window.JRV8Supabase?.ready&&window.JRV8Supabase?.client?"supabase":"demo";
 function read(key){try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x:[]}catch{return[]}}
 function write(key,rows){if(!Array.isArray(rows))throw new TypeError("Os dados têm de ser uma lista.");localStorage.setItem(key,JSON.stringify(rows));return rows}
 function students(){return read(STUDENTS_KEY)}
 function findStudent(name){return students().find(s=>(s.name||"").trim().toLowerCase()===(name||"").trim().toLowerCase())||null}
 function findStudentById(id){return students().find(s=>s.id===id)||null}
 const mapToDb={name:"full_name",experience:"level",service_type:"modality",goal:"objective"};
 const numericFields=["height_cm","weight_kg","weekly_frequency","monthly_fee","sessions_per_week","session_duration"];
 function toDb(input){const out={};Object.entries(input||{}).forEach(([k,v])=>{if(k==="status"){out.status=v||"Ativo";out.active=v!=="Inativo";return}const key=mapToDb[k]||k;if(v===""||v===undefined)out[key]=null;else if(k==="session_duration")out[key]=parseInt(v,10)||null;else if(numericFields.includes(key))out[key]=Number(v);else out[key]=v});return out}
 function fromDb(row){if(!row)return null;const out={...row};Object.entries(mapToDb).forEach(([k,v])=>{out[k]=row[v]});out.status=row.status||(row.active?"Ativo":"Inativo");return out}
 async function getTrainerId(client){
  // Supabase v2 pode ainda estar a hidratar a sessão persistida ao abrir uma página.
  // Esperar brevemente evita declarar "session missing" durante o arranque do Safari.
  let session=null,sessionError=null;
  for(let attempt=0;attempt<6;attempt++){
    const result=await client.auth.getSession();
    sessionError=result.error;
    session=result.data?.session||null;
    if(session?.user?.id)break;
    if(sessionError)throw new Error("Não foi possível ler a sessão Supabase: "+sessionError.message);
    await new Promise(resolve=>setTimeout(resolve,300));
  }
  if(!sessionError&&session?.user?.id){
    const {data,error}=await client.auth.getUser();
    if(error)throw new Error("A sessão existe, mas não foi validada pelo Supabase: "+error.message);
    if(!data?.user?.id)throw new Error("O Supabase não confirmou o treinador autenticado.");
    if(data.user.id!==session.user.id)throw new Error("A sessão mudou de utilizador. Atualiza a página e volta a autenticar.");
    return data.user.id;
  }
  throw new Error("Sessão do treinador não disponível neste separador. A recuperação automática foi tentada; volta ao Dashboard, inicia sessão e abre novamente o módulo. Os dados não foram alterados.");
}
 const studentsRepository={
  async list(){if(mode()==="demo")return students();const client=window.JRV8Supabase.client;const trainerId=await getTrainerId(client);/* A RLS deve limitar os registos ao treinador autenticado. Não acrescentar filtro trainer_id no cliente: fichas antigas/importadas podem ter owner field diferente, e esse filtro extra escondia alunos autorizados pela própria policy. */const {data,error}=await client.from("students").select("*").order("full_name",{ascending:true});if(error)throw error;return (data||[]).map(fromDb)},
  async get(id){if(mode()==="demo")return findStudentById(id);const client=window.JRV8Supabase.client;await getTrainerId(client);const {data,error}=await client.from("students").select("*").eq("id",id).maybeSingle();if(error)throw error;return fromDb(data)},
  async create(input){if(mode()==="demo"){const now=new Date().toISOString(),row={...input,id:input.id||globalThis.crypto?.randomUUID?.()||("demo-"+Date.now()),created_at:input.created_at||now,updated_at:now};write(STUDENTS_KEY,[row,...students()]);return row}const client=window.JRV8Supabase.client,trainer_id=await getTrainerId(client);const {data,error}=await client.from("students").insert({...toDb(input),trainer_id}).select("*").single();if(error)throw error;return fromDb(data)},
  async update(id,input){if(mode()==="demo"){const rows=students(),i=rows.findIndex(s=>s.id===id);if(i<0)throw new Error("Aluno não encontrado.");rows[i]={...rows[i],...input,id,updated_at:new Date().toISOString()};write(STUDENTS_KEY,rows);return rows[i]}const client=window.JRV8Supabase.client;await getTrainerId(client);const {data,error}=await client.from("students").update(toDb(input)).eq("id",id).select("*").single();if(error)throw error;return fromDb(data)},
  async remove(id){if(mode()==="demo"){const rows=students();if(!rows.some(s=>s.id===id))return false;write(STUDENTS_KEY,rows.filter(s=>s.id!==id));return true}const client=window.JRV8Supabase.client;await getTrainerId(client);const {error}=await client.from("students").delete().eq("id",id);if(error)throw error;return true}
 };
 async function studentOptions(select,selected){if(!select)return [];const current=selected||select.value;select.innerHTML='<option value="">A carregar alunos…</option>';try{const rows=await studentsRepository.list();const valid=(rows||[]).filter(s=>s.id&&(s.name||s.full_name)&&s.status!=="Inativo"&&s.active!==false).sort((a,b)=>String(a.name||a.full_name).localeCompare(String(b.name||b.full_name),"pt"));select.innerHTML='<option value="">Seleciona um aluno da ficha…</option>';valid.forEach(s=>{const o=document.createElement("option");o.value=String(s.id);o.textContent=s.name||s.full_name;select.append(o)});if(current&&valid.some(s=>String(s.id)===String(current)))select.value=String(current);if(!valid.length)select.innerHTML='<option value="">Nenhum aluno ativo encontrado</option>';return valid}catch(error){select.innerHTML='<option value="">Erro ao carregar alunos</option>';select.dataset.loadError=error.message||String(error);throw error}}
 async function bindStudentSelect(){const selects=document.querySelectorAll('select#student,select#planStudent');await Promise.all([...selects].map(s=>studentOptions(s).catch(error=>console.error("[J.R Trainer V8] Falha ao preencher seletor de alunos:",error))))}
 function repository(module){const key=MODULE_KEYS[module];if(!key)throw new Error("Módulo V8 desconhecido: "+module);return {list:()=>read(key),saveAll:rows=>write(key,rows),get:id=>read(key).find(x=>x.id===id)||null,add:row=>write(key,[...read(key),row]),update:id=>{const rows=read(key),i=rows.findIndex(x=>x.id===id);if(i<0)return false;return {rows,index:i}},remove:id=>write(key,read(key).filter(x=>x.id!==id)),clear:()=>write(key,[]),key}}
 function backfillStudentIds(module){const rows=read(MODULE_KEYS[module]);let changed=0;rows.forEach(row=>{if(!row.student_id&&row.student){const student=findStudent(row.student);if(student){row.student_id=student.id;changed++}}});if(changed)write(MODULE_KEYS[module],rows);return {updated:changed,total:rows.length}}
 function exportAllDemo(){const out={exported_at:new Date().toISOString(),students:students(),modules:{}};Object.keys(MODULE_KEYS).forEach(k=>out.modules[k]=read(MODULE_KEYS[k]));return out}
 window.JRV8Data={mode,students,findStudent,findStudentById,studentsRepository,read,write,repository,studentOptions,bindStudentSelect,backfillStudentIds,exportAllDemo,keys:MODULE_KEYS};
 document.addEventListener("DOMContentLoaded",bindStudentSelect);
})();