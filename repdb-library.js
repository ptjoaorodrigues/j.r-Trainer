/* RepDB free exercise library — independent of Supabase and existing exercise records. */
(function(){
  'use strict';
  const DATA_URL='https://exercise-dataset.com/exercises.json';
  const IMAGE_BASE='https://exercise-dataset.com/';
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let all=[];
  const categoryNames={strength:'Força',stretching:'Alongamentos',cardio:'Cardio',olympic:'Levantamento olímpico',plyometrics:'Pliometria'};
  const equipmentNames={dumbbell:'Halter',barbell:'Barra',bodyweight:'Peso corporal',cable:'Polia',machine:'Máquina',kettlebell:'Kettlebell',resistance_band:'Elástico',bench:'Banco',ez_bar:'Barra EZ',smith_machine:'Máquina Smith'};
  const muscleNames={chest:'Peito',back:'Costas',shoulders:'Ombros',biceps:'Bíceps',triceps:'Tríceps',quadriceps:'Quadríceps',hamstrings:'Posterior da coxa',glutes:'Glúteos',abdominals:'Abdómen',calves:'Gémeos',forearms:'Antebraços',full_body:'Corpo inteiro'};
  function translate(value,map){return map[value]||String(value||'').replace(/_/g,' ');}
  function imageUrl(path){if(!path)return '';try{return new URL(path,IMAGE_BASE).href;}catch{return '';}}
  function getImages(ex){const flat=ex.images?.flat||{};return [flat.start||flat.main,flat.peak].filter(Boolean).map(imageUrl);}
  function textFor(ex){return [ex.name_es,ex.name_en,ex.description_es,ex.description_en,...(ex.instructions_es||[]),...(ex.instructions_en||[]),ex.equipment,ex.body_part,...(ex.primary_muscles||[])].join(' ').toLocaleLowerCase('pt-PT');}
  function render(){
    const q=($('repdbSearch')?.value||'').trim().toLocaleLowerCase('pt-PT');
    const cat=$('repdbCategory')?.value||'';
    const equip=$('repdbEquipment')?.value||'';
    const filtered=all.filter(ex=>(!q||textFor(ex).includes(q))&&(!cat||ex.category===cat)&&(!equip||(ex.equipment||'bodyweight')===equip));
    $('repdbCount').textContent=filtered.length+' de '+all.length+' exercícios RepDB';
    $('repdbResults').innerHTML=filtered.slice(0,708).map(ex=>{
      const id=esc(ex.id);
      const name=esc(ex.name_es||ex.name_en||ex.id);
      const muscles=(ex.primary_muscles||[]).map(m=>translate(m,muscleNames)).join(', ');
      const equipment=translate(ex.equipment||'Peso corporal',equipmentNames);
      const category=translate(ex.category,categoryNames);
      const images=getImages(ex);
      const instruction=ex.instructions_es||ex.instructions_en||[];
      const tips=ex.tips_es||ex.tips_en||[];
      const imageHtml=images.length?'<div class="repdb-images">'+images.map((url,i)=>'<img loading="lazy" src="'+esc(url)+'" alt="'+name+(i?' — posição final':' — posição inicial')+'">').join('')+'</div>':'';
      const steps=instruction.length?'<ol>'+instruction.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<p class="muted">Instruções não disponíveis.</p>';
      const tipsHtml=tips.length?'<p><strong>Dicas:</strong> '+tips.map(esc).join(' · ')+'</p>':'';
      return '<article class="exercise exercise-library-item repdb-item"><button type="button" class="exercise-library-name repdb-toggle" aria-expanded="false" data-repdb-id="'+id+'"><span>'+name+'</span><span class="exercise-library-chevron" aria-hidden="true">⌄</span></button><div class="exercise-library-video repdb-detail hidden">'+imageHtml+'<p class="muted">'+esc(category)+' · '+esc(equipment)+(muscles?' · '+esc(muscles):'')+'</p>'+steps+tipsHtml+'</div></article>';
    }).join('')||'<p class="muted">Não foram encontrados exercícios com estes filtros.</p>';
  }
  async function start(){
    const root=$('repdbLibrary');
    if(!root)return;
    $('repdbStatus').textContent='A carregar os 708 exercícios gratuitos…';
    try{
      const response=await fetch(DATA_URL,{cache:'force-cache'});
      if(!response.ok)throw new Error('Não foi possível obter a biblioteca (HTTP '+response.status+').');
      const data=await response.json();
      if(!Array.isArray(data.exercises)||!data.exercises.length)throw new Error('O ficheiro recebido não tem a lista de exercícios esperada.');
      all=data.exercises;
      const categories=[...new Set(all.map(x=>x.category).filter(Boolean))].sort();
      const equipment=[...new Set(all.map(x=>x.equipment||'bodyweight'))].sort();
      $('repdbCategory').innerHTML='<option value="">Todas as categorias</option>'+categories.map(x=>'<option value="'+esc(x)+'">'+esc(translate(x,categoryNames))+'</option>').join('');
      $('repdbEquipment').innerHTML='<option value="">Todos os equipamentos</option>'+equipment.map(x=>'<option value="'+esc(x)+'">'+esc(translate(x,equipmentNames))+'</option>').join('');
      $('repdbStatus').textContent='Biblioteca carregada. Conteúdo externo RepDB; os teus exercícios atuais não foram alterados.';
      render();
    }catch(error){
      $('repdbStatus').textContent='Não foi possível carregar a biblioteca RepDB. Verifica a ligação à internet e tenta novamente. '+error.message;
      $('repdbResults').innerHTML='<button type="button" class="secondary" id="repdbRetry">Tentar novamente</button>';
      $('repdbRetry')?.addEventListener('click',start);
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    ['repdbSearch','repdbCategory','repdbEquipment'].forEach(id=>$(id)?.addEventListener(id==='repdbSearch'?'input':'change',render));
    $('repdbResults')?.addEventListener('click',event=>{
      const button=event.target.closest('[data-repdb-id]');
      if(!button)return;
      const item=button.closest('.repdb-item');
      const detail=item?.querySelector('.repdb-detail');
      if(!detail)return;
      const open=detail.classList.contains('hidden');
      detail.classList.toggle('hidden',!open);
      button.setAttribute('aria-expanded',String(open));
    });
    start();
  });
})();