(function(){
 'use strict';
 const KEY='jr-exercise-language-v1';
 const cachePrefix='jr-exercise-en-v1:';
 let current=(()=>{try{return localStorage.getItem(KEY)==='en'?'en':'pt';}catch{return 'pt';}})();
 let preparation=null;
 const $=id=>document.getElementById(id);
 const cacheGet=value=>{try{return localStorage.getItem(cachePrefix+encodeURIComponent(value).slice(0,180))||'';}catch{return '';}};
 const cacheSet=(value,translated)=>{try{localStorage.setItem(cachePrefix+encodeURIComponent(value).slice(0,180),translated);}catch{}};
 const translate=async value=>{
  const source=String(value||'').trim();if(!source)return '';
  const cached=cacheGet(source);if(cached)return cached;
  const url='https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl=en&dt=t&q='+encodeURIComponent(source);
  const response=await fetch(url,{cache:'force-cache'});
  if(!response.ok)throw new Error('Translation service unavailable');
  const data=await response.json();
  const result=Array.isArray(data&&data[0])?data[0].map(part=>part&&part[0]||'').join('').trim():'';
  if(!result)throw new Error('Empty translation');
  cacheSet(source,result);return result;
 };
 const muscleLabels={'Peito':'Chest','Costas':'Back','Ombros':'Shoulders','Bíceps':'Biceps','Tríceps':'Triceps','Abdómen':'Abdominals','Abdómen / Core':'Core','Glúteos':'Glutes','Quadríceps':'Quadriceps','Isquiotibiais':'Hamstrings','Gémeos':'Calves','Antebraços':'Forearms','Corpo inteiro':'Full body','Adutores':'Adductors','Abdutores':'Abductors','Lombar':'Lower back','Dorsais':'Lats','Trapézio':'Traps'};
 const equipmentLabels={'Peso corporal':'Bodyweight','Sem material específico':'No specific equipment','TRX / Suspensão':'TRX / Suspension','Kettlebell':'Kettlebell','Halteres':'Dumbbells','Barra':'Barbell','Elásticos':'Resistance bands','Máquinas':'Machines','Polias / Cabos':'Cables','Bolas':'Balls','Banco':'Bench','Argolas':'Rings','Corda':'Rope','Rolo de libertação':'Foam roller','Roda abdominal':'Ab wheel','Outros materiais':'Other equipment'};
 const api={
  get:()=>current,
  label:(value,kind)=>kind==='muscle'?(muscleLabels[value]||value):kind==='equipment'?(equipmentLabels[value]||value):value,
  text:key=>({allGroups:'All muscle groups',allEquipment:'All equipment'}[key]||key),
  prepare:items=>{
   if(current!=='en'||!Array.isArray(items)||!items.length)return Promise.resolve();
   if(preparation)return preparation;
   const pending=items.filter(item=>!item._nameEN);
   if(!pending.length)return Promise.resolve();
   preparation=(async()=>{
    let index=0,failed=0,done=0;
    const status=$('exerciseLanguageStatus');
    if(status)status.textContent='A preparar a versão inglesa dos exercícios…';
    await Promise.all(Array.from({length:5},async()=>{
     while(index<pending.length){
      const item=pending[index++];
      try{item._nameEN=await translate(item.name);}
      catch(error){item._nameEN=item.name;failed++;}
      done++;
      if(status&&done%25===0)status.textContent='A traduzir nomes: '+done+' / '+pending.length+'…';
     }
    }));
    if(status)status.textContent=failed?'English names ready; '+failed+' could not be translated and remain in Portuguese.':'English names ready. Translations are saved on this device.';
    preparation=null;
    const search=$('exerciseSearch');
    if(search)search.dispatchEvent(new Event('input',{bubbles:true}));
   })();
   return preparation;
  },
  set:value=>{
   current=value==='en'?'en':'pt';
   try{localStorage.setItem(KEY,current);}catch{}
   document.querySelectorAll('[data-exercise-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.exerciseLanguage===current)));
   const status=$('exerciseLanguageStatus');
   if(status)status.textContent=current==='en'?'English selected.':'Português ativo.';
   if($('exerciseSearch'))$('exerciseSearch').placeholder=current==='en'?'Search exercise name…':'Escreve o nome do exercício…';
   if($('repdbSearch'))$('repdbSearch').placeholder=current==='en'?'Search by name, muscle or equipment…':'Nome, músculo ou equipamento…';
   api.prepare(window.jrCurrentExercises||[]);
   const search=$('exerciseSearch');
   if(search)search.dispatchEvent(new Event('input',{bubbles:true}));
   if(typeof window.jrRenderRepdb==='function')window.jrRenderRepdb();
  }
 };
 window.jrExerciseLanguage=api;
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-exercise-language]').forEach(button=>button.addEventListener('click',()=>api.set(button.dataset.exerciseLanguage)));
  document.querySelectorAll('[data-exercise-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.exerciseLanguage===current)));
  if($('exerciseSearch'))$('exerciseSearch').placeholder=current==='en'?'Search exercise name…':'Escreve o nome do exercício…';
  if($('repdbSearch'))$('repdbSearch').placeholder=current==='en'?'Search by name, muscle or equipment…':'Nome, músculo ou equipamento…';
 });
})();