/* RepDB free exercise library — independent of Supabase and existing exercise records. */
(function(){
  'use strict';
  const DATA_URL='https://exercise-dataset.com/exercises.json';
  const IMAGE_BASE='https://exercise-dataset.com/';
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let all=[];
  const categoryNames={strength:'Força',stretching:'Alongamentos',cardio:'Cardio',olympic:'Levantamento olímpico',plyometrics:'Pliometria'};
  const equipmentNames={dumbbell:'Halteres',barbell:'Barra',bodyweight:'Peso corporal',cable:'Polia',machine:'Máquinas',kettlebell:'Kettlebell',resistance_band:'Elásticos',bench:'Banco',ez_bar:'Barra EZ',smith_machine:'Máquinas',stability_ball:'Bola suíça',medicine_ball:'Bola medicinal',foam_roller:'Rolo de espuma',pull_up_bar:'Barra fixa',ab_wheel:'Roda abdominal'};
  const equipmentGroups={
    'Peso corporal':['bodyweight'],
    'Barra':['barbell','ez_bar'],
    'Halteres':['dumbbell'],
    'Kettlebell':['kettlebell'],
    'TRX / Suspensão':['trx','suspension_trainer','suspension'],
    'Elásticos':['resistance_band'],
    'Máquinas':['machine','smith_machine'],
    'Polias':['cable'],
    'Bancos e barras fixas':['bench','pull_up_bar'],
    'Bolas':['stability_ball','medicine_ball'],
    'Acessórios':['foam_roller','ab_wheel']
  };
  function equipmentGroup(value){
    const key=value||'bodyweight';
    return Object.keys(equipmentGroups).find(group=>equipmentGroups[group].includes(key))||'Acessórios';
  }
  const muscleNames={chest:'Peito',back:'Costas',shoulders:'Ombros',biceps:'Bíceps',triceps:'Tríceps',quadriceps:'Quadríceps',hamstrings:'Isquiotibiais',glutes:'Glúteos',abdominals:'Abdominais',calves:'Gémeos',forearms:'Antebraços',full_body:'Corpo inteiro',adductors:'Adutores',abductors:'Abdutores',lats:'Dorsais',traps:'Trapézio',lower_back:'Lombar'};
  const phrasePT=[
    [/\bpush[- ]?ups?\b/gi,'flexões'],[/\bpull[- ]?ups?\b/gi,'elevações na barra'],[/\bchin[- ]?ups?\b/gi,'elevações com pega supinada'],[/\bdips\b/gi,'fundos'],[/\bsquat(?:s|ting)?\b/gi,'agachamento'],[/\bdeadlift\b/gi,'peso morto'],[/\bhip thrust\b/gi,'elevação da bacia'],[/\bglute bridge\b/gi,'ponte de glúteos'],[/\blunge(?:s)?\b/gi,'afundo'],[/\bplank\b/gi,'prancha'],[/\bcrunch(?:es)?\b/gi,'abdominal'],[/\bcurl\b/gi,'flexão'],[/\bextension\b/gi,'extensão'],[/\bpress\b/gi,'press'],[/\brow\b/gi,'remada'],[/\braise\b/gi,'elevação'],[/\bshoulder\b/gi,'ombro'],[/\bchest\b/gi,'peito'],[/\bback\b/gi,'costas'],[/\blegs?\b/gi,'pernas'],[/\bglutes?\b/gi,'glúteos'],[/\bcalves?\b/gi,'gémeos'],[/\bhamstrings?\b/gi,'isquiotibiais'],[/\bquadriceps?\b/gi,'quadríceps'],[/\bbiceps?\b/gi,'bíceps'],[/\btriceps?\b/gi,'tríceps'],[/\bforearms?\b/gi,'antebraços'],[/\bwith\b/gi,'com'],[/\bwithout\b/gi,'sem'],[/\bseated\b/gi,'sentado'],[/\bstanding\b/gi,'em pé'],[/\blying\b/gi,'deitado'],[/\bkneeling\b/gi,'ajoelhado'],[/\bsingle[- ]leg\b/gi,'unilateral'],[/\bone[- ]arm\b/gi,'com um braço'],[/\bdouble\b/gi,'bilateral'],[/\bincline\b/gi,'inclinado'],[/\bdecline\b/gi,'declinado'],[/\bwide[- ]grip\b/gi,'com pega larga'],[/\bclose[- ]grip\b/gi,'com pega fechada'],[/\bneutral[- ]grip\b/gi,'com pega neutra'],[/\breverse\b/gi,'invertido'],[/\bfront\b/gi,'frontal'],[/\bside\b/gi,'lateral'],[/\blateral\b/gi,'lateral'],[/\brear\b/gi,'posterior'],[/\bband(?:ed)?\b/gi,'com elástico'],[/\bdumbbell\b/gi,'com halteres'],[/\bbarbell\b/gi,'com barra'],[/\bkettlebell\b/gi,'com kettlebell'],[/\bcable\b/gi,'na polia'],[/\bmachine\b/gi,'na máquina'],[/\bbodyweight\b/gi,'com peso corporal'],[/\bball\b/gi,'com bola'],[/\bhold\b/gi,'isométrico'],[/\bstretch\b/gi,'alongamento'],[/\brotation\b/gi,'rotação'],[/\bextension\b/gi,'extensão'],[/\bfly\b/gi,'abertura'],[/\bface pull\b/gi,'puxada à cara'],[/\bcalf\b/gi,'gémeos'],[/\btoe\b/gi,'ponta do pé'],[/\bheel\b/gi,'calcanhar'],[/\bhip\b/gi,'anca'],[/\bankle\b/gi,'tornozelo'],[/\bwrist\b/gi,'pulso'],[/\bneck\b/gi,'pescoço'],[/\barm\b/gi,'braço'],[/\bleg\b/gi,'perna'],[/\bupper\b/gi,'superior'],[/\blower\b/gi,'inferior'],[/\bhigh\b/gi,'alto'],[/\blow\b/gi,'baixo'],[/\bwalking\b/gi,'a caminhar'],[/\brunning\b/gi,'corrida'],[/\bjump(?:ing)?\b/gi,'salto'],[/\bstep[- ]?up\b/gi,'subida ao banco'],[/\bstep[- ]?down\b/gi,'descida do banco'],[/\bwoodchop\b/gi,'corte diagonal'],[/\bdead bug\b/gi,'dead bug'],[/\bbird dog\b/gi,'bird dog'],[/\bmountain climber\b/gi,'alpinista'],[/\bbicycle\b/gi,'bicicleta'],[/\bair bike\b/gi,'bicicleta de ar'],[/\bfoam roller\b/gi,'rolo de espuma'],[/\bmedicine ball\b/gi,'bola medicinal'],[/\bstability ball\b/gi,'bola suíça'],[/\bwall sit\b/gi,'agachamento isométrico à parede'],[/\bgood morning\b/gi,'good morning'],[/\bfire hydrant\b/gi,'abdução da anca em quadrupedia'],[/\bclam(?:shell)?\b/gi,'abertura de anca deitado'],[/\bhip hinge\b/gi,'flexão da anca'],[/\brollout\b/gi,'extensão abdominal'],[/\barcher\b/gi,'arqueiro'],[/\bshrug\b/gi,'encolhimento de ombros'],[/\bscapular\b/gi,'escapular'],[/\bpec deck\b/gi,'aberturas na máquina'],[/\bskull crusher\b/gi,'extensão de tríceps deitado'],[/\bhammer\b/gi,'martelo'],[/\bpreacher\b/gi,'Scott'],[/\bconcentration\b/gi,'concentrado'],[/\bzottman\b/gi,'Zottman'],[/\barnold\b/gi,'Arnold'],[/\bromanian\b/gi,'romeno'],[/\bbulgarian\b/gi,'búlgaro'],[/\bsumo\b/gi,'sumo'],[/\bgoblet\b/gi,'goblet'],[/\brenegade\b/gi,'renegade'],[/\bto\b/gi,'para'],[/\band\b/gi,'e'],[/\bthe\b/gi,''],[/\ba\b/gi,''],[/\ban\b/gi,'']
  ];
  const spanishPT=[
    [/\bsiéntate\b/gi,'senta-te'],[/\bsiéntese\b/gi,'sente-se'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],[/\bsiéntate\b/gi,'senta-te'],
    [/\bcolócate\b/gi,'coloca-te'],[/\bcoloca\b/gi,'coloca'],[/\bcoloque\b/gi,'coloque'],[/\bacuéstate\b/gi,'deita-te'],[/\btúmbate\b/gi,'deita-te'],[/\bde pie\b/gi,'em pé'],[/\bmantén\b/gi,'mantém'],[/\bmantenga\b/gi,'mantenha'],[/\bflexiona\b/gi,'flete'],[/\bflexionada\b/gi,'fletida'],[/\bflexionado\b/gi,'fletido'],[/\bestira\b/gi,'estende'],[/\bestirado\b/gi,'estendido'],[/\bestirada\b/gi,'estendida'],[/\beleva\b/gi,'eleva'],[/\beleva\b/gi,'eleva'],[/\bbaja\b/gi,'desce'],[/\bsube\b/gi,'sobe'],[/\bapoya\b/gi,'apoia'],[/\bapoyado\b/gi,'apoiado'],[/\bapoyada\b/gi,'apoiada'],[/\bsujeta\b/gi,'segura'],[/\bagarra\b/gi,'agarra'],[/\bcontrae\b/gi,'contrai'],[/\bactiva\b/gi,'ativa'],[/\bpresiona\b/gi,'pressiona'],[/\bempuja\b/gi,'empurra'],[/\btira\b/gi,'puxa'],[/\brespira\b/gi,'respira'],[/\binhala\b/gi,'inspira'],[/\bexhala\b/gi,'expira'],[/\bmanteniendo\b/gi,'mantendo'],[/\bmanteniendo\b/gi,'mantendo'],[/\bcon\b/gi,'com'],[/\bsin\b/gi,'sem'],[/\bdesde\b/gi,'a partir de'],[/\bhasta\b/gi,'até'],[/\bhacia\b/gi,'em direção a'],[/\bdelante\b/gi,'à frente'],[/\bdetrás\b/gi,'atrás'],[/\barriba\b/gi,'acima'],[/\babajo\b/gi,'abaixo'],[/\bdebajo\b/gi,'por baixo'],[/\bencima\b/gi,'por cima'],[/\bizquierda\b/gi,'esquerda'],[/\bderecha\b/gi,'direita'],[/\bambos\b/gi,'ambos'],[/\bambas\b/gi,'ambas'],[/\bpierna\b/gi,'perna'],[/\bpiernas\b/gi,'pernas'],[/\bbrazo\b/gi,'braço'],[/\bbrazos\b/gi,'braços'],[/\bespalda\b/gi,'costas'],[/\bpecho\b/gi,'peito'],[/\bcadera\b/gi,'anca'],[/\bcaderas\b/gi,'ancas'],[/\brodilla\b/gi,'joelho'],[/\brodillas\b/gi,'joelhos'],[/\bcodo\b/gi,'cotovelo'],[/\bcodos\b/gi,'cotovelos'],[/\bmuñeca\b/gi,'pulso'],[/\bmanos\b/gi,'mãos'],[/\bmano\b/gi,'mão'],[/\bglúteos\b/gi,'glúteos'],[/\bmuslos\b/gi,'coxas'],[/\bmuslo\b/gi,'coxa'],[/\btronco\b/gi,'tronco'],[/\bcuerpo\b/gi,'corpo'],[/\bcabeza\b/gi,'cabeça'],[/\bcuello\b/gi,'pescoço'],[/\bhombros\b/gi,'ombros'],[/\bhombro\b/gi,'ombro'],[/\bbarra\b/gi,'barra'],[/\bmancuernas\b/gi,'halteres'],[/\bmancuerna\b/gi,'halter'],[/\bmáquina\b/gi,'máquina'],[/\bbanda elástica\b/gi,'elástico'],[/\bbanda\b/gi,'elástico'],[/\bpelota de estabilidad\b/gi,'bola suíça'],[/\bpelota\b/gi,'bola'],[/\bsuelo\b/gi,'chão'],[/\bbanco\b/gi,'banco'],[/\banchura\b/gi,'largura'],[/\bseparados\b/gi,'afastados'],[/\bseparadas\b/gi,'afastadas'],[/\brecto\b/gi,'direito'],[/\brecta\b/gi,'direita'],[/\brectos\b/gi,'direitos'],[/\brectas\b/gi,'direitas'],[/\bneutral\b/gi,'neutra'],[/\bneutro\b/gi,'neutro'],[/\baproximadamente\b/gi,'aproximadamente'],[/\bligeramente\b/gi,'ligeiramente'],[/\blentamente\b/gi,'lentamente'],[/\bcontroladamente\b/gi,'de forma controlada'],[/\bmantén\b/gi,'mantém'],[/\bposición\b/gi,'posição'],[/\bposiciones\b/gi,'posições'],[/\bmovimiento\b/gi,'movimento'],[/\bmovimientos\b/gi,'movimentos'],[/\brespiración\b/gi,'respiração'],[/\banchos\b/gi,'largos'],[/\banchas\b/gi,'largas'],[/\bflexión\b/gi,'flexão'],[/\bextensión\b/gi,'extensão'],[/\brotación\b/gi,'rotação'],[/\bmanteniendo\b/gi,'mantendo'],[/\bpara\b/gi,'para'],[/\by\b/gi,'e'],[/\bo\b/gi,'ou'],[/\buna\b/gi,'uma'],[/\bun\b/gi,'um'],[/\bel\b/gi,'o'],[/\bla\b/gi,'a'],[/\blos\b/gi,'os'],[/\blas\b/gi,'as']
  ];
  function exerciseLanguage(){return window.jrExerciseLanguage?.get()||'pt';}
  function translateName(ex){const lang=exerciseLanguage();return lang==='en'?(ex.name_en||ex.name_es||ex._namePT||fallbackExerciseName(ex)):lang==='es'?(ex.name_es||ex.name_en||ex._namePT||fallbackExerciseName(ex)):(ex._namePT||fallbackExerciseName(ex));}
  const categoryNamesEN={strength:'Strength',stretching:'Stretching',cardio:'Cardio',olympic:'Olympic lifting',plyometrics:'Plyometrics'};
  const equipmentNamesEN={dumbbell:'Dumbbells',barbell:'Barbell',bodyweight:'Bodyweight',cable:'Cable',machine:'Machines',kettlebell:'Kettlebell',resistance_band:'Resistance bands',bench:'Bench',ez_bar:'EZ bar',smith_machine:'Smith machine',stability_ball:'Stability ball',medicine_ball:'Medicine ball',foam_roller:'Foam roller',pull_up_bar:'Pull-up bar',ab_wheel:'Ab wheel'};
  const muscleNamesEN={chest:'Chest',back:'Back',shoulders:'Shoulders',biceps:'Biceps',triceps:'Triceps',quadriceps:'Quadriceps',hamstrings:'Hamstrings',glutes:'Glutes',abdominals:'Abdominals',calves:'Calves',forearms:'Forearms',full_body:'Full body',adductors:'Adductors',abductors:'Abductors',lats:'Lats',traps:'Traps',lower_back:'Lower back'};
  const equipmentGroupNamesEN={'Peso corporal':'Bodyweight','Barra':'Barbell','Halteres':'Dumbbells','Kettlebell':'Kettlebell','TRX / Suspensão':'TRX / Suspension','Elásticos':'Resistance bands','Máquinas':'Machines','Polias':'Cables','Bancos e barras fixas':'Benches and pull-up bars','Bolas':'Balls','Acessórios':'Accessories'};
  const categoryNamesES={strength:'Fuerza',stretching:'Estiramientos',cardio:'Cardio',olympic:'Halterofilia',plyometrics:'Pliometría'};
  const equipmentNamesES={dumbbell:'Mancuernas',barbell:'Barra',bodyweight:'Peso corporal',cable:'Polea',machine:'Máquinas',kettlebell:'Kettlebell',resistance_band:'Bandas elásticas',bench:'Banco',ez_bar:'Barra Z',smith_machine:'Máquina Smith',stability_ball:'Balón de estabilidad',medicine_ball:'Balón medicinal',foam_roller:'Rodillo de espuma',pull_up_bar:'Barra de dominadas',ab_wheel:'Rueda abdominal'};
  const muscleNamesES={chest:'Pecho',back:'Espalda',shoulders:'Hombros',biceps:'Bíceps',triceps:'Tríceps',quadriceps:'Cuádriceps',hamstrings:'Isquiotibiales',glutes:'Glúteos',abdominals:'Abdominales',calves:'Gemelos',forearms:'Antebrazos',full_body:'Cuerpo completo',adductors:'Aductores',abductors:'Abductores',lats:'Dorsales',traps:'Trapecio',lower_back:'Zona lumbar'};
  const equipmentGroupNamesES={'Peso corporal':'Peso corporal','Barra':'Barra','Halteres':'Mancuernas','Kettlebell':'Kettlebell','TRX / Suspensão':'TRX / Suspensión','Elásticos':'Bandas elásticas','Máquinas':'Máquinas','Polias':'Poleas','Bancos e barras fixas':'Bancos y barras de dominadas','Bolas':'Balones','Acessórios':'Accesorios'};

  function translateSpanish(value,isName){
    let out=String(value||'');
    const rules=isName?phrasePT:spanishPT;
    for(const [pattern,replacement] of rules)out=out.replace(pattern,replacement);
    out=out.replace(/\s+/g,' ').replace(/\s+([,.;:])/g,'$1').trim();
    if(isName)out=out.charAt(0).toLocaleUpperCase('pt-PT')+out.slice(1);
    return out;
  }

  const nameTokenPT=[
    [/\bpress de banca\b/gi,'supino'],[/\bpress banca\b/gi,'supino'],[/\bpress de pecho\b/gi,'supino'],[/\bpress militar\b/gi,'press de ombros'],[/\bpress de hombros\b/gi,'press de ombros'],
    [/\bcurl de bíceps\b/gi,'flexão de bíceps'],[/\bcurl bíceps\b/gi,'flexão de bíceps'],[/\bcurl de biceps\b/gi,'flexão de bíceps'],[/\bcurl\b/gi,'flexão'],[/\bremo\b/gi,'remada'],[/\bjalón\b/gi,'puxada'],[/\bdominadas\b/gi,'elevações na barra'],[/\bflexiones\b/gi,'flexões'],[/\bflexión\b/gi,'flexão'],[/\bsentadilla\b/gi,'agachamento'],[/\bsentadillas\b/gi,'agachamentos'],[/\bpeso muerto\b/gi,'peso morto'],[/\bzancada\b/gi,'afundo'],[/\bzancadas\b/gi,'afundos'],[/\belevación\b/gi,'elevação'],[/\belevaciones\b/gi,'elevações'],[/\bapertura\b/gi,'abertura'],[/\baperturas\b/gi,'aberturas'],[/\bextensión\b/gi,'extensão'],[/\bextensiones\b/gi,'extensões'],[/\bpatada\b/gi,'coice'],[/\bpuente\b/gi,'ponte'],[/\bplancha\b/gi,'prancha'],[/\babdominales\b/gi,'abdominais'],[/\bencogimiento\b/gi,'encolhimento'],[/\bencogimientos\b/gi,'encolhimentos'],[/\bremo al mentón\b/gi,'remada ao queixo'],[/\bpájaros\b/gi,'aberturas inversas'],[/\bface pull\b/gi,'puxada à cara'],[/\bpress\b/gi,'press'],[/\bcon mancuernas\b/gi,'com halteres'],[/\bmancuernas\b/gi,'halteres'],[/\bcon barra\b/gi,'com barra'],[/\bbarra\b/gi,'barra'],[/\ben polea\b/gi,'na polia'],[/\bpolea\b/gi,'polia'],[/\ben máquina\b/gi,'na máquina'],[/\bmáquina\b/gi,'máquina'],[/\bcon cable\b/gi,'na polia'],[/\bcable\b/gi,'polia'],[/\bcon peso corporal\b/gi,'com peso corporal'],[/\bsentado\b/gi,'sentado'],[/\bsentada\b/gi,'sentada'],[/\bde pie\b/gi,'em pé'],[/\binclinado\b/gi,'inclinado'],[/\binclinada\b/gi,'inclinada'],[/\bdeclinado\b/gi,'declinado'],[/\bdeclinada\b/gi,'declinada'],[/\bunilateral\b/gi,'unilateral'],[/\balternado\b/gi,'alternado'],[/\balternada\b/gi,'alternada'],[/\bfrontal\b/gi,'frontal'],[/\blateral\b/gi,'lateral'],[/\btrasero\b/gi,'posterior'],[/\bposterior\b/gi,'posterior'],[/\bbíceps\b/gi,'bíceps'],[/\btríceps\b/gi,'tríceps'],[/\bpecho\b/gi,'peito'],[/\bespalda\b/gi,'costas'],[/\bhombros\b/gi,'ombros'],[/\bcuádriceps\b/gi,'quadríceps'],[/\bfemorales\b/gi,'isquiotibiais'],[/\bglúteos\b/gi,'glúteos'],[/\babductores\b/gi,'abdutores'],[/\baductores\b/gi,'adutores'],[/\bgemelos\b/gi,'gémeos'],[/\bantebrazos\b/gi,'antebraços'],[/\bcore\b/gi,'zona abdominal'],[/\bde cadera\b/gi,'da anca'],[/\bde piernas\b/gi,'de pernas'],[/\bde pecho\b/gi,'de peito'],[/\bde espalda\b/gi,'de costas'],[/\bde hombros\b/gi,'de ombros'],[/\bde bíceps\b/gi,'de bíceps'],[/\bde tríceps\b/gi,'de tríceps']
  ];
  function fallbackExerciseName(ex){
    let source=String(ex.name_es||ex.name_en||'').trim();
    let out=source;
    for(const [pattern,replacement] of nameTokenPT)out=out.replace(pattern,replacement);
    out=out.replace(/\s+/g,' ').replace(/\s+([,.;:])/g,'$1').trim();
    const muscles=(ex.primary_muscles||[]).map(m=>translate(m,muscleNames));
    if(!out||/^exercício(?:\s+\w+)?$/i.test(out)){
      const muscle=muscles[0]||translate(ex.body_part,muscleNames)||'corpo inteiro';
      const equip=equipmentNames[ex.equipment]||'peso corporal';
      const movement=String(ex.id||'').split('-').map(x=>x.replace(/\b\d+\b/g,'')).filter(Boolean).join(' ');
      out=(movement?translateSpanish(movement,true)+' — ':'')+muscle+' ('+equip+')';
    }
    if(!/[áàâãéêíóôõúç]/i.test(out) && muscles.length) out=muscles[0]+' — '+out;
    return out.charAt(0).toLocaleUpperCase('pt-PT')+out.slice(1);
  }

  const translationCache=new Map();
  function readTranslationCache(key,target){try{return localStorage.getItem('jr_repdb_'+target+'_v1_'+key)||'';}catch{return '';}}
  function writeTranslationCache(key,value,target){try{localStorage.setItem('jr_repdb_'+target+'_v1_'+key,value);}catch{}}
  function cacheKey(source){return Array.from(new TextEncoder().encode(source)).map(n=>n.toString(16).padStart(2,'0')).join('').slice(0,180);}
  async function translateRemote(value,target='pt'){
    const source=String(value||'').trim();if(!source)return '';
    const key=target+':'+cacheKey(source);
    if(translationCache.has(key))return translationCache.get(key);
    const cached=readTranslationCache(cacheKey(source),target);if(cached){translationCache.set(key,cached);return cached;}
    const endpoint='https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+target+'&dt=t&q='+encodeURIComponent(source);
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),9000);let response;try{response=await fetch(endpoint,{cache:'force-cache',signal:controller.signal});}finally{clearTimeout(timeout);}if(!response.ok)throw new Error('Serviço de tradução indisponível.');
    const data=await response.json();
    const result=Array.isArray(data&&data[0])?data[0].map(part=>part&&part[0]||'').join('').trim():'';
    if(!result)throw new Error('Tradução vazia.');
    translationCache.set(key,result);writeTranslationCache(cacheKey(source),result,target);return result;
  }
  async function translateExerciseNames(items){
    let index=0;
    await Promise.all(Array.from({length:5},async()=>{while(index<items.length){const item=items[index++];try{item._namePT=await translateRemote(item.name_es||item.name_en||item.id);}catch(error){try{item._namePT=await translateRemote(item.name_en||item.name_es||item.id);}catch(secondError){item._namePT=fallbackExerciseName(item);item._translationFailed=true;}}}}));
  }
  function translate(value,map){return map[value]||String(value||'').replace(/_/g,' ');}
  function imageUrl(path){if(!path)return '';try{return new URL(path,IMAGE_BASE).href;}catch{return '';}}
  function getImages(ex){const flat=ex.images?.flat||{};return [flat.start||flat.main,flat.peak].filter(Boolean).map(imageUrl);}
  function textFor(ex){const muscles=[...(ex.primary_muscles||[]),...(ex.secondary_muscles||[])];return [ex.name_en,ex.name_es,ex._namePT,ex.equipment,equipmentNamesEN[ex.equipment],equipmentNamesES[ex.equipment],translate(ex.equipment||'bodyweight',equipmentNames),ex.category,categoryNamesEN[ex.category],categoryNamesES[ex.category],translate(ex.category,categoryNames),...muscles,...muscles.map(m=>muscleNamesEN[m]),...muscles.map(m=>muscleNamesES[m]),...muscles.map(m=>translate(m,muscleNames))].join(' ').toLocaleLowerCase('pt-PT');}
  window.jrFindRepdbImages=function(name){
    const norm=value=>String(value||'').normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]','g'),'').toLocaleLowerCase('pt-PT').replace(new RegExp('[^a-z0-9]+','g'),' ').trim();
    const wanted=norm(name);if(!wanted)return [];
    const exact=all.find(ex=>[ex._namePT,ex.name_pt,ex.name_es,ex.name_en].some(value=>norm(value)===wanted));
    return exact?getImages(exact):[];
  };
  const muscleFilters=[
    ['chest','Peito'],['back','Costas'],['shoulders','Ombros'],['biceps','Bíceps'],['triceps','Tríceps'],
    ['abdominals','Abdominais'],['quadriceps','Quadríceps'],['hamstrings','Isquiotibiais'],['glutes','Glúteos'],
    ['calves','Gémeos'],['forearms','Antebraços'],['adductors','Adutores'],['abductors','Abdutores'],
    ['lower_back','Lombar'],['full_body','Corpo inteiro']
  ];
  function render(){
    const lang=exerciseLanguage();
    if($('repdbSearch'))$('repdbSearch').placeholder=lang==='en'?'Search by name, muscle or equipment…':lang==='es'?'Buscar por nombre, músculo o equipamiento…':'Nome, músculo ou equipamento…';
    const previousCategory=$('repdbCategory')?.value||'';
    const previousEquipment=$('repdbEquipment')?.value||'';
    const previousMuscle=$('repdbMuscle')?.value||'';
    $('repdbMuscle').innerHTML='<option value="">'+(lang==='en'?'All muscles':lang==='es'?'Todos los músculos':'Todos os músculos')+'</option>'+muscleFilters.map(([value,label])=>'<option value="'+esc(value)+'">'+esc(lang==='en'?(muscleNamesEN[value]||label):lang==='es'?(muscleNamesES[value]||label):label)+'</option>').join('');
    $('repdbCategory').innerHTML='<option value="">'+(lang==='en'?'All categories':lang==='es'?'Todas las categorías':'Todas as categorias')+'</option>'+Object.keys(categoryNames).map(value=>'<option value="'+esc(value)+'">'+esc(lang==='en'?categoryNamesEN[value]:lang==='es'?categoryNamesES[value]:categoryNames[value])+'</option>').join('');
    $('repdbEquipment').innerHTML='<option value="">'+(lang==='en'?'All equipment':lang==='es'?'Todo el equipamiento':'Todos os equipamentos')+'</option>'+Object.keys(equipmentGroups).map(value=>'<option value="'+esc(value)+'">'+esc(lang==='en'?(equipmentGroupNamesEN[value]||value):lang==='es'?(equipmentGroupNamesES[value]||value):value)+'</option>').join('');
    if(previousCategory)$('repdbCategory').value=previousCategory;
    if(previousEquipment)$('repdbEquipment').value=previousEquipment;
    if(previousMuscle)$('repdbMuscle').value=previousMuscle;
    const q=($('repdbSearch')?.value||'').trim().toLocaleLowerCase('pt-PT');
    const cat=$('repdbCategory')?.value||'';
    const equip=$('repdbEquipment')?.value||'';
    const muscle=$('repdbMuscle')?.value||'';
    const filtered=all.filter(ex=>(!q||textFor(ex).includes(q))&&(!cat||ex.category===cat)&&(!equip||equipmentGroup(ex.equipment)===equip)&&(!muscle||[...(ex.primary_muscles||[]),...(ex.secondary_muscles||[])].includes(muscle)));
    $('repdbCount').textContent=lang==='en'?filtered.length+' of '+all.length+' RepDB exercises':lang==='es'?filtered.length+' de '+all.length+' ejercicios RepDB':filtered.length+' de '+all.length+' exercícios RepDB';
    $('repdbResults').innerHTML=filtered.slice(0,708).map(ex=>{
      const id=esc(ex.id);
      const name=esc(translateName(ex));
      const muscles=[...(ex.primary_muscles||[]),...(ex.secondary_muscles||[])].filter((m,i,a)=>a.indexOf(m)===i).map(m=>lang==='en'?(muscleNamesEN[m]||m):lang==='es'?(muscleNamesES[m]||m):translate(m,muscleNames)).join(', ');
      const equipment=lang==='en'?(equipmentNamesEN[ex.equipment]||ex.equipment||'Bodyweight'):lang==='es'?(equipmentNamesES[ex.equipment]||ex.equipment||'Peso corporal'):translate(ex.equipment||'Peso corporal',equipmentNames);
      const category=lang==='en'?(categoryNamesEN[ex.category]||ex.category):lang==='es'?(categoryNamesES[ex.category]||ex.category):translate(ex.category,categoryNames);
      const images=getImages(ex);
      const instruction=lang==='en'?(ex.instructions_en||[]):lang==='es'?(ex.instructions_es||[]):(ex._instructionsPT||[]);
      const tips=lang==='en'?(ex.tips_en||[]):lang==='es'?(ex.tips_es||[]):(ex._tipsPT||[]);
      const imageHtml=images.length?'<div class="repdb-images">'+images.map((url,i)=>'<img loading="lazy" src="'+esc(url)+'" alt="'+name+(i?(lang==='en'?' — end position':lang==='es'?' — posición final':' — posição final'):(lang==='en'?' — start position':lang==='es'?' — posición inicial':' — posição inicial'))+'">').join('')+'</div>':'';
      const steps=instruction.length?'<ol>'+instruction.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<p class="muted">'+(lang==='en'?'Instructions are not available yet.':lang==='es'?'Las instrucciones aún no están disponibles.':'Abre este exercício para carregar as instruções em português.')+'</p>';
      const tipsHtml=tips.length?'<p class="repdb-tips"><strong>'+(lang==='en'?'Tips:':lang==='es'?'Consejos:':'Dicas:')+'</strong> '+tips.map(esc).join(' · ')+'</p>':'';
      return '<article class="exercise exercise-library-item repdb-item"><button type="button" class="exercise-library-name repdb-toggle" aria-expanded="false" data-repdb-id="'+id+'"><span>'+name+'</span><span class="exercise-library-chevron" aria-hidden="true">⌄</span></button><div class="exercise-library-video repdb-detail hidden">'+imageHtml+'<p class="muted">'+esc(category)+' · '+esc(equipment)+(muscles?' · '+esc(muscles):'')+'</p>'+steps+tipsHtml+'</div></article>';
    }).join('')||'<p class="muted">'+(lang==='en'?'No exercises match these filters.':lang==='es'?'No hay ejercicios que coincidan con estos filtros.':'Não foram encontrados exercícios com estes filtros.')+'</p>';
  }
  window.jrRenderRepdb=render;
  async function start(){
    const root=$('repdbLibrary');
    if(!root)return;
    $('repdbStatus').textContent=exerciseLanguage()==='en'?'Loading 708 free exercises…':exerciseLanguage()==='es'?'Cargando los 708 ejercicios gratuitos…':'A carregar os 708 exercícios gratuitos…';
    try{
      const response=await fetch(DATA_URL,{cache:'force-cache'});
      if(!response.ok)throw new Error('Não foi possível obter a biblioteca (HTTP '+response.status+').');
      const data=await response.json();
      if(!Array.isArray(data.exercises)||!data.exercises.length)throw new Error('O ficheiro recebido não tem a lista de exercícios esperada.');
      all=data.exercises;
      const categories=[...new Set(all.map(x=>x.category).filter(Boolean))].sort();
      const equipment=Object.keys(equipmentGroups);
      $('repdbMuscle').innerHTML='<option value="">Todos os músculos</option>'+muscleFilters.map(([value,label])=>'<option value="'+esc(value)+'">'+esc(label)+'</option>').join('');
      $('repdbCategory').innerHTML='<option value="">Todas as categorias</option>'+categories.map(x=>'<option value="'+esc(x)+'">'+esc(translate(x,categoryNames))+'</option>').join('');
      $('repdbEquipment').innerHTML='<option value="">Todos os equipamentos</option>'+equipment.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
      $('repdbStatus').textContent=exerciseLanguage()==='en'?'Library loaded. Preparing exercise names…':exerciseLanguage()==='es'?'Biblioteca cargada. Preparando los nombres de los ejercicios…':'Biblioteca carregada. A preparar nomes em português de Portugal…';
      render();
      translateExerciseNames(all).then(()=>{
        const failed=all.filter(x=>x._translationFailed).length;
        $('repdbStatus').textContent=exerciseLanguage()==='en'?'Library loaded. English exercise names are available.'+(failed?' Some names could not be translated on this connection.':'')+' Existing plans and saved exercises were preserved.':exerciseLanguage()==='es'?'Biblioteca cargada. Los nombres, grupos musculares, equipamiento e instrucciones están disponibles en español.'+(failed?' Algunos nombres no se pudieron traducir.':'')+' Los planes y ejercicios guardados se han conservado.':'Biblioteca carregada. Nomes, grupos musculares, equipamento e conteúdos em português de Portugal.'+(failed?' Alguns nomes não puderam ser traduzidos nesta ligação.':'')+' Os planos e exercícios já guardados foram preservados.';
        render();
      }).catch(()=>{$('repdbStatus').textContent=exerciseLanguage()==='en'?'Library loaded. Some names may not have been translated; you can still search and filter exercises.':exerciseLanguage()==='es'?'Biblioteca cargada. Algunos nombres pueden no haberse traducido; puedes seguir buscando y filtrando ejercicios.':'Biblioteca carregada. Alguns nomes podem não ter sido traduzidos; podes pesquisar e filtrar os exercícios normalmente.';});
    }catch(error){
      $('repdbStatus').textContent=exerciseLanguage()==='en'?'Could not load the RepDB library. Check your internet connection and try again. '+error.message:exerciseLanguage()==='es'?'No se pudo cargar la biblioteca RepDB. Comprueba tu conexión a Internet e inténtalo de nuevo. '+error.message:'Não foi possível carregar a biblioteca RepDB. Verifica a ligação à internet e tenta novamente. '+error.message;
      $('repdbResults').innerHTML='<button type="button" class="secondary" id="repdbRetry">'+(exerciseLanguage()==='en'?'Try again':exerciseLanguage()==='es'?'Intentar de nuevo':'Tentar novamente')+'</button>';
      $('repdbRetry')?.addEventListener('click',start);
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    ['repdbSearch','repdbCategory','repdbEquipment','repdbMuscle'].forEach(id=>$(id)?.addEventListener(id==='repdbSearch'?'input':'change',render));
    $('repdbResults')?.addEventListener('click',async event=>{
      const button=event.target.closest('[data-repdb-id]');
      if(!button)return;
      const item=button.closest('.repdb-item');
      const detail=item?.querySelector('.repdb-detail');
      if(!detail)return;
      const open=detail.classList.contains('hidden');
      detail.classList.toggle('hidden',!open);
      button.setAttribute('aria-expanded',String(open));
      if(open&&!item.dataset.translated){
        item.dataset.translated='loading';
        const ex=all.find(x=>String(x.id)===button.dataset.repdbId);
        try{
          const detailBody=item.querySelector('.repdb-detail');
          const lang=exerciseLanguage();
          if(lang==='pt'){
            const sourceInstructions=ex.instructions_es||ex.instructions_en||ex.instructions||[];
            const sourceTips=ex.tips_es||ex.tips_en||ex.tips||[];
            ex._instructionsPT=await Promise.all(sourceInstructions.map(value=>translateRemote(value,'pt')));
            ex._tipsPT=await Promise.all(sourceTips.map(value=>translateRemote(value,'pt')));
          }
          const detailInstructions=lang==='en'?(ex.instructions_en?.length?ex.instructions_en:await Promise.all((ex.instructions_es||[]).map(value=>translateRemote(value,'en')))):lang==='es'?(ex.instructions_es?.length?ex.instructions_es:await Promise.all((ex.instructions_en||[]).map(value=>translateRemote(value,'es')))):(ex._instructionsPT||[]);
          const detailTips=lang==='en'?(ex.tips_en?.length?ex.tips_en:await Promise.all((ex.tips_es||[]).map(value=>translateRemote(value,'en')))):lang==='es'?(ex.tips_es?.length?ex.tips_es:await Promise.all((ex.tips_en||[]).map(value=>translateRemote(value,'es')))):(ex._tipsPT||[]);
          const oldList=detailBody.querySelector('ol');
          if(oldList)oldList.innerHTML=detailInstructions.map(x=>'<li>'+esc(x)+'</li>').join('');
          else if(detailInstructions.length){const p=detailBody.querySelector('p.muted');if(p)p.outerHTML='<ol>'+detailInstructions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';}
          detailBody.querySelector('.repdb-tips')?.remove();if(detailTips.length){const p=document.createElement('p');p.className='repdb-tips';p.innerHTML='<strong>'+(lang==='en'?'Tips:':lang==='es'?'Consejos:':'Dicas:')+'</strong> '+detailTips.map(esc).join(' · ');detailBody.appendChild(p);}
          item.dataset.translated='yes';
        }catch(error){item.dataset.translated='error';const p=document.createElement('p');p.className='muted';p.textContent=exerciseLanguage()==='en'?'Could not load the translation. Check your connection and try again.':exerciseLanguage()==='es'?'No se pudo cargar la traducción. Comprueba tu conexión e inténtalo de nuevo.':'Não foi possível carregar a tradução. Verifica a ligação e tenta novamente.';detail.appendChild(p);}
      }
    });
    start();
  });
})();