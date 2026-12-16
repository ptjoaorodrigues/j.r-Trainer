(function(){
 'use strict';
 let current=window.jrPlatformLanguage?.get()||'pt';
 let preparation=null;
 const cachePrefix='jr-exercise-name-v2:';
 const $=id=>document.getElementById(id);
 const cacheGet=(value,lang)=>{try{return localStorage.getItem(cachePrefix+lang+':'+encodeURIComponent(value).slice(0,180))||'';}catch{return '';}};
 const cacheSet=(value,lang,translated)=>{try{localStorage.setItem(cachePrefix+lang+':'+encodeURIComponent(value).slice(0,180),translated);}catch{}};
 const translate=async(value,lang)=>{
  const source=String(value||'').trim();if(!source)return '';
  const cached=cacheGet(source,lang);if(cached)return cached;
  const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl='+lang+'&dt=t&q='+encodeURIComponent(source);
  const response=await fetch(url,{cache:'force-cache'});
  if(!response.ok)throw new Error('Translation service unavailable');
  const data=await response.json();
  const result=Array.isArray(data&&data[0])?data[0].map(part=>part&&part[0]||'').join('').trim():'';
  if(!result)throw new Error('Empty translation');
  cacheSet(source,lang,result);return result;
 };
 const muscleLabels={
  en:{'Peito':'Chest','Costas':'Back','Ombros':'Shoulders','Bíceps':'Biceps','Tríceps':'Triceps','Abdómen':'Abdominals','Abdómen / Core':'Core','Glúteos':'Glutes','Quadríceps':'Quadriceps','Isquiotibiais':'Hamstrings','Gémeos':'Calves','Antebraços':'Forearms','Corpo inteiro':'Full body','Adutores':'Adductors','Abdutores':'Abductors','Lombar':'Lower back','Dorsais':'Lats','Trapézio':'Traps','Pernas':'Legs','Alongamentos':'Stretching','Mobilidade':'Mobility','Cardio':'Cardio'},
  es:{'Peito':'Pecho','Costas':'Espalda','Ombros':'Hombros','Bíceps':'Bíceps','Tríceps':'Tríceps','Abdómen':'Abdominales','Abdómen / Core':'Core','Glúteos':'Glúteos','Quadríceps':'Cuádriceps','Isquiotibiais':'Isquiotibiales','Gémeos':'Gemelos','Antebraços':'Antebrazos','Corpo inteiro':'Cuerpo completo','Adutores':'Aductores','Abdutores':'Abductores','Lombar':'Zona lumbar','Dorsais':'Dorsales','Trapézio':'Trapecio','Pernas':'Piernas','Alongamentos':'Estiramientos','Mobilidade':'Movilidad','Cardio':'Cardio'}
 };
 const equipmentLabels={
  en:{'Peso corporal':'Bodyweight','Sem material específico':'No specific equipment','TRX / Suspensão':'TRX / Suspension','Kettlebell':'Kettlebell','Halteres':'Dumbbells','Barra':'Barbell','Elásticos':'Resistance bands','Máquinas':'Machines','Polias / Cabos':'Cables','Bolas':'Balls','Banco':'Bench','Argolas':'Rings','Corda':'Rope','Rolo de libertação':'Foam roller','Roda abdominal':'Ab wheel','Outros materiais':'Other equipment'},
  es:{'Peso corporal':'Peso corporal','Sem material específico':'Sin material específico','TRX / Suspensão':'TRX / Suspensión','Kettlebell':'Kettlebell','Halteres':'Mancuernas','Barra':'Barra','Elásticos':'Bandas elásticas','Máquinas':'Máquinas','Polias / Cabos':'Poleas','Bolas':'Balones','Banco':'Banco','Argolas':'Anillas','Corda':'Cuerda','Rolo de libertação':'Rodillo de espuma','Roda abdominal':'Rueda abdominal','Outros materiais':'Otros materiales'}
 };
 const api={
  get:()=>current,
  label:(value,kind)=>kind==='muscle'?(muscleLabels[current]?.[value]||value):kind==='equipment'?(equipmentLabels[current]?.[value]||value):value,
  text:key=>({allGroups:{en:'All muscle groups',es:'Todos los grupos musculares'},allEquipment:{en:'All equipment',es:'Todo el equipamiento'}}[key]?.[current]||key),
  prepare:items=>{
   if(current==='pt'||!Array.isArray(items)||!items.length)return Promise.resolve();
   if(preparation)return preparation;
   const field=current==='en'?'_nameEN':'_nameES';
   const pending=items.filter(item=>!item[field]);
   if(!pending.length)return Promise.resolve();
   const target=current;
   preparation=(async()=>{
    let index=0;
    await Promise.all(Array.from({length:5},async()=>{while(index<pending.length){const item=pending[index++];try{item[field]=await translate(item.name,target);}catch(_){item[field]=item.name;}}}));
    preparation=null;
    const search=$('exerciseSearch');if(search)search.dispatchEvent(new Event('input',{bubbles:true}));
   })();
   return preparation;
  },
  setLanguage:lang=>{
   current=['pt','en','es'].includes(lang)?lang:'pt';preparation=null;
   const search=$('exerciseSearch');if(search)search.placeholder=current==='en'?'Search exercise name…':current==='es'?'Buscar ejercicio…':'Escreve o nome do exercício…';
   api.prepare(window.jrCurrentExercises||[]);
   if(search)search.dispatchEvent(new Event('input',{bubbles:true}));
   if(typeof window.jrRenderRepdb==='function')window.jrRenderRepdb();
  }
 };
 window.jrExerciseLanguage=api;
 window.addEventListener('jr-platform-language-change',event=>api.setLanguage(event.detail?.language||'pt'));
 window.addEventListener('jr-platform-language-ready',event=>api.setLanguage(event.detail?.language||'pt'));
})();