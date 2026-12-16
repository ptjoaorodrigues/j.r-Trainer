(function(){
 'use strict';
 const KEY='jr-platform-language-v2:';
 const LANGS=['pt','en','es'];
 const SKIP='#userArea,#welcome,#upcoming,#studentList,#studentProfileAdminList,#sessionList,#weeklyMessageList,#contractCurrent,#contractAcceptance,#contractAdminList,#contractAdminPreview,#studentBookingList,#agendaSummary,#weeklyAgenda,#paymentReminderList,#paymentList,#feeList,#bioHistory,#workoutExerciseResults,#workoutDraftList,#workoutFormTitle,#workoutDetails,#workoutTemplateList,#workoutList,#workoutCompletionAdmin,#workoutCompletionStudent,#exerciseList,#exerciseCount,#repdbResults,#repdbCount,#repdbStatus,#repdbSearch,#repdbCategory,#repdbEquipment,#repdbMuscle,#exerciseSearch,#exerciseGroupFilter,#exerciseEquipmentFilter,#chatStudentList,#chatHeading,#chatMessages,#progressHeading,#progressList,#progressExerciseSelected,#globalSearchResults,#platformLanguageStatus,#platformLanguageSelect';
 const DYNAMIC_SELECTS='#sessionStudent,#contractAdminStudent,#paymentStudent,#feeStudent,#workoutStudent,#availabilityStudent,#agendaStudentFilter,#progressStudentFilter';
 const FIXED_UI={
  'Editar':{en:'Edit',es:'Editar'},'Eliminar':{en:'Delete',es:'Eliminar'},'Apagar':{en:'Delete',es:'Eliminar'},'Apagar mensagem':{en:'Delete message',es:'Eliminar mensaje'},
  'Registar treino realizado':{en:'Mark workout as completed',es:'Registrar entrenamiento realizado'},'Exportar PDF':{en:'Export PDF',es:'Exportar PDF'},'Guardar modelo':{en:'Save template',es:'Guardar plantilla'},'Atribuir plano':{en:'Assign plan',es:'Asignar plan'},
  'Ver instruções':{en:'View instructions',es:'Ver instrucciones'},'Ler todas as condições':{en:'Read all terms',es:'Leer todas las condiciones'},'Aceitar contrato':{en:'Accept contract',es:'Aceptar contrato'},
  'Contrato aceite — edição bloqueada':{en:'Contract accepted — editing locked',es:'Contrato aceptado — edición bloqueada'},'Ainda não existem propostas ou contratos.':{en:'There are no proposals or contracts yet.',es:'Todavía no hay propuestas ni contratos.'},
  'Ainda não existem alunos.':{en:'There are no students yet.',es:'Todavía no hay alumnos.'},'Ainda não existem mensagens. Podes começar a conversa aqui.':{en:'There are no messages yet. You can start the conversation here.',es:'Todavía no hay mensajes. Puedes empezar la conversación aquí.'},
  'Ficheiro indisponível neste momento.':{en:'File unavailable at the moment.',es:'Archivo no disponible en este momento.'},'Tu':{en:'You',es:'Tú'},'Aluno':{en:'Student',es:'Alumno'},'Personal Trainer':{en:'Personal Trainer',es:'Entrenador personal'},
  'Lida':{en:'Read',es:'Leído'},'Enviada':{en:'Sent',es:'Enviado'},'Fotografia':{en:'Photo',es:'Fotografía'},'Vídeo':{en:'Video',es:'Vídeo'},'Mensagem de áudio':{en:'Audio message',es:'Mensaje de audio'},
  'Por confirmar':{en:'Awaiting confirmation',es:'Pendiente de confirmación'},'Pendente':{en:'Pending',es:'Pendiente'},'Confirmada':{en:'Confirmed',es:'Confirmada'},'Cancelada':{en:'Cancelled',es:'Cancelada'},
  'Concluído':{en:'Completed',es:'Completado'},'Realizado':{en:'Completed',es:'Realizado'},'Guardar':{en:'Save',es:'Guardar'},'Cancelar':{en:'Cancel',es:'Cancelar'},'Fechar':{en:'Close',es:'Cerrar'},'Abrir':{en:'Open',es:'Abrir'},
  'Selecionar':{en:'Select',es:'Seleccionar'},'Sem dados':{en:'No data',es:'Sin datos'},'Ainda não existem sessões registadas.':{en:'No sessions have been recorded yet.',es:'Todavía no hay sesiones registradas.'}
 };
 let language='pt',account='guest',generation=0;
 const textRecords=new Map(),attributeRecords=new Map(),cache=new Map(),inflight=new Map();
 const $=id=>document.getElementById(id);
 function accountId(){try{return typeof currentUser!=='undefined'&&currentUser&&currentUser.id?String(currentUser.id):'guest';}catch(_){return 'guest';}}
 function readPreference(id){try{const v=localStorage.getItem(KEY+id);return LANGS.includes(v)?v:null;}catch(_){return null;}}
 function writePreference(){try{localStorage.setItem(KEY+account,language);}catch(_){}}
 function cacheKey(source,target){let h=2166136261;for(let i=0;i<source.length;i++){h^=source.charCodeAt(i);h=Math.imul(h,16777619);}return 'jr-ui-'+target+'-'+(h>>>0).toString(16);}
 function cacheRead(source,target){const key=cacheKey(source,target);if(cache.has(key))return cache.get(key);try{const v=localStorage.getItem(key);if(v)cache.set(key,v);return v||'';}catch(_){return '';}}
 function cacheWrite(source,target,value){const key=cacheKey(source,target);cache.set(key,value);try{localStorage.setItem(key,value);}catch(_){}}
 async function translate(source,target){
  const value=String(source||'').trim();if(!value||target==='pt')return value;
  const cached=cacheRead(value,target);if(cached)return cached;
  const key=cacheKey(value,target);if(inflight.has(key))return inflight.get(key);
  const task=(async()=>{
   const endpoint='https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl='+target+'&dt=t&q='+encodeURIComponent(value);
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
   let response;try{response=await fetch(endpoint,{cache:'force-cache',signal:controller.signal});}finally{clearTimeout(timeout);}
   if(!response.ok)throw new Error('Translation unavailable');
   const data=await response.json();
   const result=Array.isArray(data&&data[0])?data[0].map(part=>part&&part[0]||'').join('').trim():'';
   if(!result)throw new Error('Empty translation');
   cacheWrite(value,target,result);return result;
  })();
  inflight.set(key,task);try{return await task;}finally{inflight.delete(key);}
 }
 function isSkipped(element){
  if(!element)return true;
  if(element.closest('script,style,noscript,svg,code,pre,textarea,[contenteditable="true"],[data-no-translate]'))return true;
  if(element.closest(SKIP))return true;
  const select=element.closest('select');
  if(select&&select.matches(DYNAMIC_SELECTS))return true;
  return false;
 }
 function validText(value){
  const s=String(value||'').trim();
  return s.length>1&&s.length<2200&&/[A-Za-zÀ-ÿ]/.test(s)&&!/^https?:\/\//i.test(s)&&! /^\S+@\S+\.\S+$/.test(s);
 }
 function recordForText(node){
  const value=node.nodeValue||'';
  let record=textRecords.get(node);
  if(!record){record={source:value,translated:value,lang:'pt',busy:false};textRecords.set(node,record);}
  else if(value!==record.translated){record.source=value;record.translated=value;record.lang='pt';}
  return record;
 }
 function recordForAttribute(element,name){
  let map=attributeRecords.get(element);if(!map){map={};attributeRecords.set(element,map);}
  const value=element.getAttribute(name)||'';
  let record=map[name];
  if(!record){record={source:value,translated:value,lang:'pt',busy:false};map[name]=record;}
  else if(value!==record.translated){record.source=value;record.translated=value;record.lang='pt';}
  return record;
 }
 async function applyTextNode(node,target,token){
  if(!node||!node.parentElement)return;
  const record=recordForText(node);
  const fixed=FIXED_UI[record.source.trim()];
  if(isSkipped(node.parentElement)&&!fixed)return;
  if(!validText(record.source))return;
  if(fixed){const result=target==='pt'?record.source:(fixed[target]||record.source);if(node.nodeValue!==result)node.nodeValue=result;record.translated=result;record.lang=target;return;}
  if(target==='pt'){if(node.nodeValue!==record.source)node.nodeValue=record.source;record.translated=record.source;record.lang='pt';return;}
  if(record.lang===target&&node.nodeValue===record.translated)return;
  if(record.busy)return;
  record.busy=true;
  try{
   const result=await translate(record.source,target);
   if(token===generation&&language===target&&node.isConnected&&(node.nodeValue===record.source||node.nodeValue===record.translated)){
    node.nodeValue=result;record.translated=result;record.lang=target;
   }
  }catch(_){/* mantém o texto original se o serviço gratuito não responder */}
  finally{record.busy=false;if(token!==generation&&node.isConnected)applyTextNode(node,language,generation);}
 }
 async function applyAttribute(element,name,target,token){
  if(!element)return;
  const record=recordForAttribute(element,name);
  const fixed=FIXED_UI[record.source.trim()];
  if(isSkipped(element)&&!fixed)return;
  if(!validText(record.source))return;
  if(fixed){const result=target==='pt'?record.source:(fixed[target]||record.source);if(element.getAttribute(name)!==result)element.setAttribute(name,result);record.translated=result;record.lang=target;return;}
  if(target==='pt'){if(element.getAttribute(name)!==record.source)element.setAttribute(name,record.source);record.translated=record.source;record.lang='pt';return;}
  if(record.lang===target&&element.getAttribute(name)===record.translated)return;
  if(record.busy)return;
  record.busy=true;
  try{
   const result=await translate(record.source,target);
   if(token===generation&&language===target&&element.isConnected&&(element.getAttribute(name)===record.source||element.getAttribute(name)===record.translated)){
    element.setAttribute(name,result);record.translated=result;record.lang=target;
   }
  }catch(_){}
  finally{record.busy=false;if(token!==generation&&element.isConnected)applyAttribute(element,name,language,generation);}
 }
 function collect(root){
  const nodes=[],attrs=[];
  if(!root)return {nodes,attrs};
  if(root.nodeType===3){nodes.push(root);return {nodes,attrs};}
  if(root.nodeType!==1&&root!==document)return {nodes,attrs};
  const base=root===document?document.body:root;
  const walker=document.createTreeWalker(base,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode())){if(node.parentElement&&(!isSkipped(node.parentElement)||FIXED_UI[(node.nodeValue||'').trim()]))nodes.push(node);}
  const elements=[];
  if(base.nodeType===1)elements.push(base);
  if(base.querySelectorAll)elements.push(...base.querySelectorAll('[placeholder],[title],[aria-label]'));
  for(const el of elements){for(const name of ['placeholder','title','aria-label'])if(el.hasAttribute(name)&&(!isSkipped(el)||FIXED_UI[(el.getAttribute(name)||'').trim()]))attrs.push([el,name]);}
  return {nodes,attrs};
 }
 async function process(root,token){
  const {nodes,attrs}=collect(root);
  let index=0;
  const workers=Array.from({length:6},async()=>{
   while(index<nodes.length&&token===generation){const node=nodes[index++];await applyTextNode(node,language,token);}
  });
  await Promise.all(workers);
  index=0;
  const attrWorkers=Array.from({length:4},async()=>{
   while(index<attrs.length&&token===generation){const [el,name]=attrs[index++];await applyAttribute(el,name,language,token);}
  });
  await Promise.all(attrWorkers);
 }
 function statusText(){
  const el=$('platformLanguageStatus');if(!el)return;
  el.textContent=language==='pt'?'Português ativo.':language==='en'?'English selected.':'Español seleccionado.';
 }
 function setLanguage(next,save=true){
  if(!LANGS.includes(next))next='pt';
  language=next;generation++;
  document.documentElement.lang=language;
  const selector=$('platformLanguageSelect');if(selector)selector.value=language;
  if(save)writePreference();
  statusText();
  window.dispatchEvent(new CustomEvent('jr-platform-language-change',{detail:{language:language}}));
  process(document.body,generation);
 }
 function refreshAccount(){
  const next=accountId();if(next===account)return;
  const previous=language;account=next;
  language=readPreference(account)||previous;
  if(!readPreference(account)&&account!=='guest')writePreference();
  setLanguage(language,false);
 }
 function init(){
  account=accountId();language=readPreference(account)||readPreference('guest')||'pt';
  const selector=$('platformLanguageSelect');
  if(selector){selector.value=language;selector.addEventListener('change',()=>setLanguage(selector.value));}
  statusText();document.documentElement.lang=language;
  process(document.body,generation);
  if(typeof MutationObserver!=='undefined'){
   const observer=new MutationObserver(records=>{
    const currentAccount=accountId();if(currentAccount!==account){refreshAccount();return;}
    const roots=[];
    for(const record of records){
     if(record.type==='childList')record.addedNodes.forEach(node=>{if(node.nodeType===1||node.nodeType===3)roots.push(node);});
     else if(record.type==='characterData')roots.push(record.target);
     else if(record.type==='attributes'&&record.target)roots.push(record.target);
    }
    const token=generation;roots.forEach(root=>process(root,token));
   });
   observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
  }
  window.jrPlatformLanguage={get:()=>language,set:setLanguage,refresh:refreshAccount};
  window.dispatchEvent(new CustomEvent('jr-platform-language-ready',{detail:{language:language}}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();