/* Catálogo multimodal e triagem de execução Colab. Sem dependência de DOM no domínio. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const d=node?require('./multimodal-catalog-2026.js'):root.MULTIMODAL_CATALOG_2026;
  const release=node?require('./release-catalog-view.js'):root.ReleaseCatalogView;
  const releases=node?require('./release-catalog-2026.js'):root.RELEASE_CATALOG_2026;
  const legacy=node?require('../data.js'):{AI_MODELS_DATA,HARDWARE_LOCAL_MODELS_DATA};
  const map=new Map(d.models.map(m=>[m.id,m]));
  const policies=new Map(d.watermarks.map(p=>[p.id,p]));
  const finite=Number.isFinite;
  const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const esc=x=>String(x??'N/D').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=x=>x==null?'N/D':typeof x==='number'?x.toLocaleString('pt-BR',{maximumFractionDigits:6}):String(x);
  const link=(url,label)=>/^https?:\/\//.test(url||'')?'<a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">'+esc(label)+' ↗</a>':esc(label);
  const source=(id)=>d.sources[id]?link(d.sources[id].url,id):releases.sources[id]?link(releases.sources[id].url,id):esc(id??'N/D');
  const sources=ids=>(ids??[]).map(source).join(' · ');
  const table=(cols,rows)=>'<div style="overflow-x:auto"><table class="data-table"><thead><tr>'+cols.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+((x&&typeof x==='object'&&'html' in x)?x.html:esc(fmt(x)))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const html=x=>({html:x});
  const details=(title,body)=>'<details class="content-box nov-section"><summary><strong>'+esc(title)+'</strong></summary><div style="padding-top:12px">'+body+'</div></details>';
  const section=(title,body)=>'<section class="content-box nov-section"><h3>'+esc(title)+'</h3>'+body+'</section>';
  const choice=(opts,value)=>opts.map(([id,name])=>'<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(name)+'</option>').join('');
  const cat=m=>d.categories[m.category]??'LLM';
  const langMatch=(m,lang)=>!lang||m.languages?.some(x=>x===lang||(!lang.includes('-')&&x.startsWith(lang+'-')));
  const pricePerUnit=p=>p.unit==='USD/1000 imagens'?{amount:p.amount/1000,unit:'USD/imagem'}:p.unit==='USD/min vídeo'?{amount:p.amount/60,unit:'USD/s vídeo'}:p;
  function filterModels(f={}){
    return d.models.filter(m=>{
      const wm=policies.get(m.watermarkPolicy);
      if(f.category&&m.category!==f.category||f.provider&&m.provider!==f.provider)return false;
      if(f.query&&!norm([m.name,m.provider,m.id,...m.capabilities,...m.resolutions,m.notes,m.license].join(' ')).includes(norm(f.query)))return false;
      if(f.open==='yes'&&m.openWeights!==true||f.open==='no'&&m.openWeights!==false||f.open==='unknown'&&m.openWeights!=null)return false;
      if(f.language&&!langMatch(m,f.language))return false;
      if(f.resolution&&!m.resolutions.includes(f.resolution))return false;
      if(f.watermark==='conditional'&&!['conditional','no'].includes(wm?.visible)||f.watermark==='visible'&&!['conditional','yes'].includes(wm?.visible)||f.watermark==='invisible'&&wm?.invisible!=='yes'||f.watermark==='unknown'&&wm?.visible&&wm.visible!=='unknown')return false;
      if(f.status&&m.status!==f.status)return false;
      if(f.license&&!norm(m.license).includes(norm(f.license)))return false;
      if(f.api&&!(m.prices??[]).some(p=>p.surface==='API'))return false;
      if(f.capability&&!m.capabilities.includes(f.capability))return false;
      if(f.gpu&&!m.profiles.some(p=>p.vramGb<=Number(f.gpu)))return false;
      return true;
    });
  }
  function rank(cohortId,filter={}){
    const c=d.cohorts.find(c=>c.id===cohortId);
    if(!c)return [];
    const ids=new Set(filterModels(filter).map(m=>m.id));
    return c.rows.filter(r=>ids.has(r.modelId)&&finite(r.score)).slice().sort((a,b)=>(c.direction==='asc'?1:-1)*(a.score-b.score));
  }
  function cost(price,quantity){
    return price&&finite(price.amount)&&price.amount>=0&&finite(quantity)&&quantity>=0?price.amount*quantity:null;
  }
  function estimateColab({unitsPerHour,minutes,pricePerUnit}){
    if(![unitsPerHour,minutes,pricePerUnit].every(x=>finite(x)&&x>=0))return null;
    const units=unitsPerHour*minutes/60;
    return {units,usd:units*pricePerUnit};
  }
  const allText=new Map(Object.entries(legacy.AI_MODELS_DATA??{}).map(([id,m])=>[id,{...m,id:m.id??id}]));
  for(const m of release.currentModels)allText.set(m.id,m);
  const legacyHardware=new Map((legacy.HARDWARE_LOCAL_MODELS_DATA??[]).map(x=>[x.modelId,x]));
  function creditScenario({monthlyUsd,credits,creditsPerOutput,outputs,extraCreditUsd=null,seatUsd=0}){
    if(![monthlyUsd,credits,creditsPerOutput,outputs,seatUsd].every(x=>finite(x)&&x>=0)||creditsPerOutput<=0||!Number.isSafeInteger(outputs)||outputs<1||extraCreditUsd!=null&&(!finite(extraCreditUsd)||extraCreditUsd<0))return null;
    const required=creditsPerOutput*outputs, shortfall=Math.max(0,required-credits);
    const totalUsd=shortfall&&extraCreditUsd==null?null:monthlyUsd+seatUsd+shortfall*(extraCreditUsd??0);
    return {required,shortfall,unused:Math.max(0,credits-required),includedOutputs:Math.floor(credits/creditsPerOutput),totalUsd,usdPerOutput:totalUsd==null?null:totalUsd/outputs};
  }
  function compareExecution({outputs,batch,minutesPerBatch,loadMinutes,unitsPerHour,usdPerCU,apiUsdPerOutput,attempts=1,extraUsd=0,brlPerUsd=null}){
    if(![outputs,batch].every(x=>Number.isSafeInteger(x)&&x>0)||![minutesPerBatch,loadMinutes,unitsPerHour,usdPerCU,apiUsdPerOutput,extraUsd].every(x=>finite(x)&&x>=0)||!finite(attempts)||attempts<1||brlPerUsd!=null&&(!finite(brlPerUsd)||brlPerUsd<=0))return null;
    const jobs=Math.ceil(outputs*attempts/batch), hourly=unitsPerHour*usdPerCU;
    const localUsd=(loadMinutes+jobs*minutesPerBatch)*hourly/60+extraUsd,apiUsd=outputs*attempts*apiUsdPerOutput;
    const saving=attempts*(apiUsdPerOutput-minutesPerBatch*hourly/(60*batch)),fixed=loadMinutes*hourly/60+extraUsd;
    return {jobs,localUsd,apiUsd,localPerOutput:localUsd/outputs,apiPerOutput:apiUsd/outputs,localBrl:brlPerUsd==null?null:localUsd*brlPerUsd,apiBrl:brlPerUsd==null?null:apiUsd*brlPerUsd,breakEvenApprox:saving>0?Math.max(1,Math.ceil(fixed/saving)):null};
  }
  function completeness(){
    const out={};
    for(const [k,name] of Object.entries(d.categories)){
      const a=d.models.filter(m=>m.category===k), applicable={models:()=>true,open:m=>m.openWeights===true,closed:m=>m.openWeights===false,prices:m=>m.prices.length>0,apiId:m=>!!m.apiId,released:m=>!!m.released,license:m=>!!m.license,benchmark:m=>d.cohorts.some(c=>c.rows.some(r=>r.modelId===m.id)),resolution:m=>m.resolutions.length>0,duration:m=>m.duration!=null,languages:m=>m.languages.length>0,watermark:m=>!!m.watermarkPolicy,formats:m=>m.formats.length>0,hardware:m=>m.profiles.length>0,speed:m=>m.profiles.some(p=>!!p.speed)};
      const base=d.completenessBaseline?.categories?.[k];
      const fields=Object.entries(applicable).filter(([key])=>!(key==='resolution'&&!['image','video','3d'].includes(k)||key==='duration'&&!['video','speech','music','sound'].includes(k)||key==='languages'&&!['speech','transcription','music'].includes(k)));
      const counts=Object.fromEntries(fields.map(([key,test])=>[key,{count:a.filter(test).length,denominator:a.length,before:base?.[key]??null,beforeDenominator:base?.models??null}]));
      out[k]={name,counts,profiles:a.reduce((n,m)=>n+m.profiles.length,0),facts:a.reduce((n,m)=>n+(m.technicalFacts?.length??0),0)};
    }return out;
  }
  function totalB(m){
    const p=m.parameters?.totalBillions;
    if(finite(p))return p+(m.parameters?.ngramEmbeddingBillions??0)+(m.parameters?.mtpBillions??0);
    const x=String(m.paramsTotal??'').match(/^\s*(\d+(?:[.,]\d+)?)\s*([BT])\s*$/i);
    return x?Number(x[1].replace(',','.'))*(x[2].toUpperCase()==='T'?1000:1):null;
  }
  function llmRows(){
    return [...allText.values()].filter(m=>!m.canonicalId).map(m=>{
      const old=legacyHardware.get(m.id);
      const meta=releases.legacyModelMetadata?.[m.id]??{};
      const p=totalB({...m,...meta});
      const profiles=(m.hardwareProfiles??[]).map(x=>({vramGb:x.gpuMemoryGb,quality:(x.contextTokens==null?'Contexto N/D':fmt(x.contextTokens)+' tokens')+'; concorrência '+(x.concurrency??'N/D'),precision:m.quantization??null,runtime:m.localRuntimes?.join(', '),source:x.source,evidence:'vendor',notes:x.notes??'Receita declarada; não teste Colab.',speed:x.speed??null,gpuCount:x.gpuCount})).filter(x=>finite(x.vramGb));
      if(old&&finite(old.minVramGb))profiles.push({vramGb:old.minVramGb,quality:old.minVramInt4,precision:'Quantização / perfil legado',runtime:null,source:'historical-hardware',evidence:'historical',notes:old.notes,speed:old.estimatedDecodeTps?'Estimativa histórica fora do Colab: '+old.estimatedDecodeTps:null,gpuCount:old.gpuCount});
      if(m.openWeights===true&&finite(p)&&p>0&&!profiles.length){
        // Decimal GB lower bound; this is not an inference memory measurement.
        for(const bits of [4,8,16])profiles.push({vramGb:p*bits/8,quality:'Somente pesos teóricos; não VRAM de execução',precision:bits+' bits',runtime:m.localRuntimes?.join(', '),source:m.sourceIds?.find(x=>releases.sources[x])??'historical-hardware',evidence:'lower-bound',speed:null,notes:'Não confirma artefato quantizado, encoders, KV cache, suporte CUDA nem viabilidade.'});
      }
      return {id:m.id,name:m.name,provider:m.providerName??m.provider,category:'llm',status:m.status,openWeights:m.openWeights??null,license:m.license??null,parametersBillions:p,profiles,sourceIds:m.sourceIds??[],notes:m.notes??null};
    });
  }
  function compatibility(m,gpu,profile){
    if(m.openWeights===false)return 'API somente';
    if(m.openWeights!==true)return 'Pesos não confirmados';
    if(!profile)return 'Requisitos N/D';
    if(profile.gpuCount>1)return 'Multi-GPU / fora da triagem single GPU';
    if(profile.evidence==='lower-bound')return profile.vramGb>=gpu.vramGb?'Pesos atingem/excedem VRAM':'Somente piso de pesos';
    if(profile.vramGb>gpu.vramGb)return 'Acima da memória selecionada';
    if(profile.vramGb===gpu.vramGb)return 'No limite de memória';
    if(profile.testedGpuIds&&!profile.testedGpuIds.includes(gpu.id))return 'GPU não validada pelo fornecedor; verificar runtime';
    if(gpu.architecture==='Turing'||gpu.architecture==='Volta')return 'Verificar arquitetura/dtype';
    return profile.evidence==='vendor'?'Receita cabe na memória nominal':profile.evidence==='historical'?'Estimativa histórica':'Estimativa não medida';
  }
  function colabRows(f={}){
    const gpu=d.gpus.find(g=>g.id===f.gpu)??d.gpus[0];
    const all=[...d.models,...llmRows()];
    return all.filter(m=>(!f.category||m.category===f.category)&&(!f.query||norm([m.name,m.provider,m.id].join(' ')).includes(norm(f.query)))&&(!f.open||m.openWeights===true)).flatMap(m=>{
      const profiles=m.profiles?.length?m.profiles:[null];
      return profiles.map(p=>({model:m,profile:p,gpu,result:compatibility(m,gpu,p)})).filter(x=>!f.evidence||x.profile?.evidence===f.evidence).filter(x=>!f.fit||x.profile&&x.model.openWeights===true&&x.profile.vramGb<=gpu.vramGb&&!(x.profile.gpuCount>1)&&x.profile.evidence!=='lower-bound');
    });
  }
  const notebookBase='https://colab.research.google.com/github/wesleytakatsu/comparacao-modelos/blob/';
  // Pin the commit containing both notebooks, even after the review branch is deleted.
  const notebookRef='4f897f7ec3c5c956e795cad5a1fcd17e11fa78bf';
  const notebooks=[['Whisper','notebooks/colab-whisper-benchmark.ipynb'],['MusicGen','notebooks/colab-musicgen-benchmark.ipynb']];
  const tutorialData=d.colabTutorials??{entries:[],tasks:{},notebookRef};
  function filterTutorials(f={}){
    const q=norm(f.query);
    return tutorialData.entries.filter(t=>{
      const m=map.get(t.modelId);
      return m&&m.openWeights===true&&(!f.task||t.task===f.task)&&(!f.modelId||t.modelId===f.modelId)&&(!f.gpu||t.configs.some(c=>c.gpus.includes(f.gpu)))&&(!f.notebook||!!t.notebook)&&(!q||norm([m.name,m.provider,t.checkpoint,tutorialData.tasks[t.task],m.license,t.notes].join(' ')).includes(q));
    });
  }
  const notebookUrl=t=>t.notebook?notebookBase+tutorialData.notebookRef+'/notebooks/'+t.notebook:null;
  function tutorialDetail(t,gpu=''){
    const m=map.get(t.modelId);
    const configs=t.configs.filter(c=>!gpu||c.gpus.includes(gpu));
    return details(m.name+' — '+tutorialData.tasks[t.task],
      '<p><strong>'+esc(t.notebook?'Notebook criado — ainda não executado':'Guia oficial orientado — ainda sem notebook')+'</strong> · Licença dos pesos: '+esc(m.license??'N/D')+'</p>'+
      table(['Campo','Valor'],[['Checkpoint / variante',t.checkpoint],['Tarefa',tutorialData.tasks[t.task]],['Saída inicial',configs.map(c=>c.quality).join(' · ')],['Observações',t.notes]])+
      '<h4>1. Instalação</h4><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(t.setup)+'</pre><h4>2. Inferência / parâmetros</h4><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(t.run)+'</pre>'+
      '<h4>3. Configuração por GPU</h4>'+table(['GPU','Precisão','Qualidade inicial','Cuidados','Evidência'],configs.map(c=>[c.gpus.map(id=>d.gpus.find(g=>g.id===id)?.name??id).join(', '),c.precision,c.quality,c.notes,c.evidence==='vendor'?'Receita documentada pelo fornecedor':'Sugestão experimental não medida']))+
      '<p>'+ (t.notebook?link(notebookUrl(t),'Abrir notebook Colab')+' · ':'')+sources(t.sourceIds)+' · <a href="#multimodal?category='+encodeURIComponent(m.category)+'&amp;model='+encodeURIComponent(m.id)+'">Dossiê do modelo</a></p>');
  }
  function tutorialsPanel(){
    return section('Tutoriais de execução — modelos de pesos disponíveis','<p>Escolha a tarefa e a GPU. Os filtros selecionam receitas candidatas, não certificam compatibilidade. Guias orientados não são notebooks prontos; todos aguardam execução real no Colab. Licenças variam, inclusive não comerciais.</p>'+
      '<p><strong>Antes de começar:</strong> abra uma sessão nova, selecione GPU, confirme VRAM livre e RAM, aceite licença quando necessário, execute células em ordem e salve os arquivos antes de desconectar. Não use servidor/túnel público para contornar a interface do Colab gratuito. Em T4 use FP16 quando suportado; BF16 nativo exige Ampere ou posterior.</p>'+
      '<div class="nov-controls"><label>Tarefa <select data-tutorial="task">'+choice([['','Todas'],...Object.entries(tutorialData.tasks)],'')+'</select></label><label>GPU <select data-tutorial="gpu">'+choice([['','Todas'],...d.gpus.map(g=>[g.id,g.name])],'')+'</select></label><label>Buscar <input data-tutorial="query" type="search" placeholder="Modelo, licença, checkpoint"></label><label><input type="checkbox" data-tutorial-notebook> Somente notebooks criados</label></div><div data-tutorial-list></div><div class="nov-controls"><button type="button" data-tutorial-prev>Anterior</button><span data-tutorial-page></span><button type="button" data-tutorial-next>Próxima</button></div>'+
      '<p>Em caso de OOM: reinicie a sessão, reduza batch/frames/resolução/duração, use offload compatível ou GPU maior; não confunda VRAM nominal com memória disponível. '+source('colabFaq')+'</p>');
  }
  function modelBenchmarks(id){
    return d.cohorts.flatMap(c=>c.rows.filter(r=>r.modelId===id).map(r=>({cohortId:c.id,name:c.name,unit:c.unit,direction:c.direction,source:c.source,kind:d.sources[c.source]?.kind,date:c.date,scope:r.config??c.scope,score:r.score,ci:r.ci})));
  }
  function benchmarkPanel(m){
    const rows=modelBenchmarks(m.id);
    return '<h4>Resultados de testes ('+rows.length+')</h4>'+(rows.length?table(['Avaliação','Valor','Unidade','Melhor','IC95% ±','Evidência','Escopo','Fonte'],rows.map(r=>[r.name,r.score,r.unit,r.direction==='asc'?'Menor':'Maior',r.ci,r.kind==='independent'?'Independente':r.kind==='vendor'||r.kind==='official'?'Fabricante/autores':r.kind,r.scope,html(source(r.source))])):'<p>Sem resultado comparável registrado. N/D não significa nota zero.</p>');
  }
  function meshQualityPanel(){
    if(!d.meshQuality)return '';
    return details('Qualidade 3D: interpretação das métricas e teste da sua malha','<p>Elo mede preferência, não prontidão para impressão ou jogos. Geometria, textura e tempo são dimensões diferentes; não somar valores entre protocolos. Verifique malha fechada, normais, bordas abertas, componentes e faces degeneradas. Sem referência alinhada não há Chamfer/F-score confiáveis.</p>'+table(['Métrica','O que mede','Melhor'],d.meshQuality.metrics.map(([n,desc,dir])=>[n,desc,dir==='asc'?'Menor':'Maior']))+'<p>'+link(notebookBase+d.meshQuality.notebookRef+'/notebooks/'+d.meshQuality.notebook,'Abrir avaliador de malhas no Colab (CPU ou GPU; ainda não executado)')+'</p>');
  }
  function dossierCoverage(m){
    const has=x=>x!=null&&x!==''&&(!Array.isArray(x)||x.length>0);
    const language=['speech','transcription','music'].includes(m.category);
    const resolution=['image','video','3d'].includes(m.category);
    const duration=['video','speech','music','sound'].includes(m.category);
    return [['Lançamento',has(m.released)],['API ID',has(m.apiId)],['Pesos públicos',m.openWeights!=null],['Licença',has(m.license),m.openWeights===false?'Não aplicável a pesos fechados':null],['Descrição',has(m.notes)],['Capacidades',has(m.capabilities)],['Idiomas / variantes',has(m.languages)||m.languageCount!=null,language?null:'Não aplicável'],['Resolução',has(m.resolutions),resolution?null:'Não aplicável'],['Duração',has(m.duration),duration?null:'Não aplicável'],['Formatos',has(m.formats)],['Política de marca d’água',has(m.watermarkPolicy)],['Tarifa publicada',has(m.prices)],['Perfil de hardware',has(m.profiles),m.openWeights===false?'Não aplicável a pesos fechados':null],['Benchmark',modelBenchmarks(m.id).length>0],['Fatos técnicos específicos',has(m.technicalFacts)]].map(([field,yes,na])=>({field,status:yes?'Registrado':na??'N/D — pesquisar'}));
  }
  function modelDetail(m){
    const wm=policies.get(m.watermarkPolicy);
    const modelSources=[...new Set([...(m.sourceIds??[]),...m.prices.map(p=>p.source),...m.profiles.map(p=>p.source),...(m.technicalFacts??[]).map(f=>f.source),...modelBenchmarks(m.id).map(b=>b.source),...(wm?.sources??[])].filter(Boolean))];
    const providerPlans=d.plans.filter(p=>norm(p.provider)===norm(m.provider));
    return details(m.name+' — '+m.provider,
      table(['Campo','Valor'],[
        ['Categoria',cat(m)],['Status',m.status],['Lançamento',m.released],['API ID',m.apiId],['Pesos',m.openWeights===true?'Abertos':m.openWeights===false?'Fechados':'N/D'],['Licença',m.license],['Parâmetros B',m.parametersBillions],['Capacidades',m.capabilities.join(' · ')||null],['Idiomas documentados',m.languages.length?m.languages.join(', ')+(m.languagesPartial?' (lista parcial)':''):null],['Quantidade declarada de idiomas',m.languageCount],['Resoluções',m.resolutions.join(' · ')||null],['Duração',m.duration],['Modos de qualidade',(m.qualityModes??[]).join(', ')||null],['Formatos',m.formats.join(', ')||null],['Latência do fornecedor (ms)',m.latencyMs],['Limite caracteres',m.maxCharacters],['Marca visível / política',wm?.notes],['Proveniência invisível',wm?.invisible==='yes'?'Presente':wm?.invisible==='no'?'Ausência documentada':null],['Notas',m.notes]])+
      '<h4>Tarifas por superfície</h4><p>Valores nas unidades publicadas; verificar validade da promoção, região e elegibilidade na fonte. Não implica tarifa por uso completo.</p>'+
      (m.prices.length?table(['Superfície','Variante','Preço','Unidade','Coleta','Fonte'],m.prices.map(p=>[p.surface,p.variant,p.amount,p.unit,d.sources[p.source]?.date,html(source(p.source))])):'<p>Preço não confirmado. N/D não significa grátis.</p>')+
      (providerPlans.length?'<h4>Planos do provedor — contexto, não disponibilidade garantida</h4>'+table(['Plano','USD/mês','Créditos','Período','Condições','Fonte'],providerPlans.map(p=>[p.name,p.monthlyUsd,p.credits,p.period,p.notes,html(source(p.source))])):'')+
      '<h4>Execução local e Colab</h4><p>'+esc(m.openWeights===false?'Pesos fechados; acesso remoto quando disponível.':m.openWeights!==true?'Pesos não confirmados; não presumir execução local.':m.profiles.length?'Receitas documentadas ou estimativas, não teste neste Colab.':'Pesos públicos; requisitos de execução não confirmados.')+'</p>'+
      (m.profiles.length?table(['VRAM GB (escopo da fonte)','Quantidade GPUs','GPU validada','Configuração / qualidade','Precisão','Velocidade (contexto da fonte)','Evidência','Runtime','Notas','Fonte'],m.profiles.map(p=>[p.vramGb,p.gpuCount,p.testedGpuIds?.join(', '),p.quality,p.precision,p.speed,p.evidence,p.runtime,p.notes,html(source(p.source))])):'')+
      '<p><a href="#colab?model='+encodeURIComponent(m.id)+'">Consultar matriz Colab ↗</a></p>'+
      (m.technicalFacts?.length?table(['Dado técnico','Valor','Unidade','Escopo / configuração','Fonte'],m.technicalFacts.map(f=>[f.key,Array.isArray(f.value)?f.value.join(', '):f.value,f.unit,f.scope,html(source(f.source))])):'')+
      benchmarkPanel(m)+
      (m.category==='3d'&&d.meshQuality&&!['hy-world-3','hy-world-2-1','marble-1-1-plus','lyra-2-0-world'].includes(m.id)?'<p>'+link(notebookBase+d.meshQuality.notebookRef+'/notebooks/'+d.meshQuality.notebook,'Avaliar a malha exportada no Colab')+'</p>':'')+
      (filterTutorials({modelId:m.id}).length?'<h4>Tutoriais Colab</h4><p>'+filterTutorials({modelId:m.id}).map(t=>'<a href="#colab?model='+encodeURIComponent(m.id)+'&amp;task='+encodeURIComponent(t.task)+'">'+esc(tutorialData.tasks[t.task])+'</a>').join(' · ')+'</p>':'')+
      ((m.id.startsWith('whisper-')||['musicgen-small','musicgen-stereo-small'].includes(m.id))?'<p>'+link(notebookBase+notebookRef+'/'+notebooks[m.id.startsWith('whisper-')?0:1][1],'Notebook Colab — não executado nesta revisão')+'</p>':'')+
      details('Cobertura do dossiê e lacunas','<p>Checklist de documentação, não nota de qualidade. N/D não implica ausência de recurso.</p>'+table(['Campo','Situação'],dossierCoverage(m).map(x=>[x.field,x.status])))+
      details('Fontes e datas',table(['Fonte','Natureza','Coleta'],modelSources.map(id=>[html(source(id)),d.sources[id]?.kind??releases.sources[id]?.kind,d.sources[id]?.date??releases.sources[id]?.date])))+
      '<p><a href="#multimodal?category='+encodeURIComponent(m.category)+'&amp;model='+encodeURIComponent(m.id)+'">Link direto para este modelo</a> · '+sources(m.sourceIds)+'</p>');
  }
  function renderMedia(params=new URLSearchParams()){
    const el=document.getElementById('multimodalContainer');if(!el)return;
    const category=params.get('category')??'';
    el.innerHTML='<p>Coleta '+esc(d.date)+' · '+d.models.length+' registros (inclui variantes e serviços). Elo, WDER e preços de unidades diferentes não são comparáveis. N/D não significa zero, grátis ou sem marca.</p>'+
      '<div class="nov-controls"><label>Categoria <select data-media="category">'+choice([['','Todas'],...Object.entries(d.categories)],category)+'</select></label>'+
      '<label>Buscar <input data-media="query" type="search" placeholder="Modelo, licença, recurso"></label>'+
      '<label>Provedor <select data-media="provider">'+choice([['','Todos'],...[...new Set(d.models.map(m=>m.provider))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Pesos <select data-media="open">'+choice([['','Todos'],['yes','Abertos'],['no','Fechados'],['unknown','N/D']],'')+'</select></label>'+
      '<label>Idioma <select data-media="language">'+choice([['','Todos'],['pt','Português (qualquer variante)'],['pt-BR','Português do Brasil'],...[...new Set(d.models.flatMap(m=>m.languages))].sort().filter(x=>!['pt','pt-BR'].includes(x)).map(x=>[x,x])],'')+'</select></label>'+
      '<label>Resolução <select data-media="resolution">'+choice([['','Todas'],...[...new Set(d.models.flatMap(m=>m.resolutions))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Capacidade <select data-media="capability">'+choice([['','Todas'],...[...new Set(d.models.flatMap(m=>m.capabilities))].sort().map(x=>[x,x])],'')+'</select></label>'+
      '<label>Marca d’água <select data-media="watermark">'+choice([['','Todas'],['conditional','Sem marca visível em condições documentadas'],['visible','Com marca visível em alguma condição'],['invisible','Proveniência invisível presente'],['unknown','Política visual N/D']],'')+'</select></label>'+
      '<label>Status <select data-media="status">'+choice([['','Todos'],['released','Lançado'],['preview','Preview'],['legacy','Legado'],['retired','Retirado']],'')+'</select></label>'+
      '<label>Licença <input data-media="license" placeholder="MIT, Apache..."></label><label><input type="checkbox" data-media-api> Com tarifa API documentada</label></div>'+
      meshQualityPanel()+
      '<div data-media-list></div><div class="nov-controls"><button type="button" data-prev>Anterior</button><span data-page></span><button type="button" data-next>Próxima</button><button type="button" data-export>Exportar JSON filtrado</button></div>'+
      section('Comparador de qualidade — escolha uma suíte','<div class="nov-controls"><label>Avaliação <select data-cohort>'+choice(d.cohorts.map(c=>[c.id,c.name]),d.cohorts.find(c=>c.category===category)?.id??d.cohorts[0].id)+'</select></label></div><div data-media-rank></div>')+
      section('Simulador de custo por unidade','<p>Informe blocos da unidade selecionada: por exemplo, 0,001 de USD/1000 imagens equivale a uma imagem. Créditos web/API não são dólares; não converte automaticamente tokens, créditos ou minutos em imagens.</p><div class="nov-controls"><label>Tarifa <select data-price>'+choice(d.models.flatMap(m=>m.prices.map((p,i)=>[m.id+'|'+i,m.name+' — '+p.variant+' ('+p.unit+')'])), '')+'</select></label><label>Quantidade <input data-qty type="number" min="0" step="any" value="1"></label></div><div data-cost></div>')+
      section('Simulador 3D — créditos e assinatura Meshy','<p>Uma mensalidade, créditos mensais sem rollover. Tarifas de API completas, não adicionais isolados. O custo de excedentes precisa ser informado; não é presumido. Studio exige informar assentos separadamente.</p><div class="nov-controls"><label>Plano <select data-3d-plan>'+choice(d.plans.filter(p=>p.provider==='Meshy'&&p.apiAccess&&finite(p.monthlyUsd)&&finite(p.credits)).map(p=>[p.name,p.name]),'Pro')+'</select></label><label>Tarifa <select data-3d-rate>'+choice(d.models.filter(m=>m.provider==='Meshy').flatMap(m=>m.prices.map((p,i)=>({m,p,i})).filter(x=>x.p.surface==='API'&&x.p.unit==='créditos API/requisição'&&!norm(x.p.variant).startsWith('adicional')).map(x=>[x.m.id+'|'+x.i,x.m.name+' — '+x.p.variant])),'')+'</select></label><label>USD/crédito excedente <input data-3d-extra type="number" min="0" step="any" placeholder="N/D"></label><label>USD adicionais (assentos etc.) <input data-3d-seat type="number" min="0" step="any" value="0"></label></div><div data-3d-results></div>')+
      details('Auditoria de completude — antes e depois',table(['Categoria','Campo','Anterior','Atual','Cobertura atual'],Object.values(completeness()).flatMap(c=>Object.entries(c.counts).map(([k,x])=>[c.name,k,x.before==null?'N/D':x.before+' / '+x.beforeDenominator,x.count+' / '+x.denominator,x.denominator?fmt(100*x.count/x.denominator)+'%':'N/A'])))+'<p>Percentuais sobre todos os registros da categoria, inclusive fechados; hardware e velocidade não equivalem a taxa de sucesso de execução. Preço significa alguma tarifa registrada, não verificação integral. Datas parciais contam como documentadas.</p>')+
      details('Planos de assinatura e créditos',table(['Provedor','Plano','USD/mês','USD/mês no anual','Créditos','Período','Concorrência','Condições','Fonte'],d.plans.map(p=>[p.provider,p.name,p.monthlyUsd,p.annualMonthlyUsd,p.credits,p.period,p.concurrency,(p.notes??'')+(p.maxAssetsAdvertised!=null?' · Até '+p.maxAssetsAdvertised+' assets anunciados':'')+(p.freeRetriesPerTask!=null?' · '+p.freeRetriesPerTask+' retries/tarefa':'')+(p.outputLicense?' · '+p.outputLicense:''),html(source(p.source))])))+
      details('Marcas visíveis e proveniência invisível',table(['Superfície','Condições','Fonte'],d.watermarks.map(w=>[w.name,w.notes,html(sources(w.sources))])))+
      '<p><a href="#colab">Ver matriz de GPUs do Google Colab ↗</a></p>'+
      details('Fontes e metodologia',table(['Fonte','Tipo','Coleta'],Object.entries(d.sources).map(([id,s])=>[html(source(id)),s.kind,s.date])));
    const fields=[...el.querySelectorAll('[data-media]')];
    function get(){return {...Object.fromEntries(fields.map(x=>[x.dataset.media,x.value])),api:el.querySelector('[data-media-api]').checked}}
    let page=0,modelId=params.get('model')??'';
    const getRows=()=>filterModels(get()).filter(m=>!modelId||m.id===modelId);
    function refresh(){
      const f=get();const rows=getRows(),size=24,pages=Math.max(1,Math.ceil(rows.length/size));page=Math.max(0,Math.min(page,pages-1));
      el.querySelector('[data-media-list]').innerHTML='<p><strong>'+rows.length+'</strong> modelos encontrados. Abra um dossiê para preços e detalhes.</p>'+rows.slice(page*size,(page+1)*size).map(modelDetail).join('');
      if(modelId)el.querySelector('[data-media-list] details')?.setAttribute('open','');
      el.querySelector('[data-page]').textContent=(page+1)+' / '+pages;
      el.querySelector('[data-prev]').disabled=page===0;el.querySelector('[data-next]').disabled=page===pages-1;
      const c=d.cohorts.find(c=>c.id===el.querySelector('[data-cohort]').value);const rankFilter={...f,category:c.category};const results=f.category&&f.category!==c.category?[]:rank(c.id,rankFilter);
      el.querySelector('[data-media-rank]').innerHTML='<p>'+esc(c.name)+' · '+esc(c.unit)+' · '+esc(c.date)+' · '+source(c.source)+' · '+esc(d.sources[c.source]?.kind??'N/D')+' · '+esc(c.scope??'')+'. '+(c.direction==='asc'?'Menor é melhor. ':'Maior é melhor. ')+'A classificação usa somente a suíte escolhida. Intervalos sobrepostos não provam diferença significativa.</p>'+table(['Modelo','Configuração','Pontuação','IC95% ±',c.priceUnit?'Referência ('+c.priceUnit+')':'Preço N/D'],results.map(r=>[map.get(r.modelId).name,r.config,r.score,r.ci,r.priceUsd]))+(results.length?'':'<p>Sem resultados compatíveis com os filtros.</p>');
    }
    function calc(){const [id,i]=el.querySelector('[data-price]').value.split('|');const p=map.get(id)?.prices[Number(i)];const raw=el.querySelector('[data-qty]').value;const n=raw===''?NaN:Number(raw);const val=cost(p,n);const unit=p?.unit??'';el.querySelector('[data-cost]').textContent=val==null?'Quantidade ou tarifa indisponível.':fmt(val)+' '+(unit.startsWith('USD')?'USD':'créditos')+' · '+fmt(n)+' unidade(s) de '+unit+' (sem impostos ou custos adicionais).';}
    function calc3d(){
      const p=d.plans.find(x=>x.provider==='Meshy'&&x.name===el.querySelector('[data-3d-plan]').value);
      const [id,i]=el.querySelector('[data-3d-rate]').value.split('|'),rate=map.get(id)?.prices[Number(i)];
      const extra=el.querySelector('[data-3d-extra]').value,seat=el.querySelector('[data-3d-seat]').value;
      const rows=[1,10,100,1000].map(outputs=>{const v=creditScenario({monthlyUsd:p?.monthlyUsd,credits:p?.credits,creditsPerOutput:rate?.amount,outputs,extraCreditUsd:extra===''?null:Number(extra),seatUsd:seat===''?0:Number(seat)});return [outputs,v?.required,v?.shortfall,v?.unused,v?.totalUsd,v?.usdPerOutput]});
      el.querySelector('[data-3d-results]').innerHTML=table(['Objetos','Créditos necessários','Excedentes','Não usados','USD total','USD/objeto'],rows);
    }
    for(const k of ['plan','rate','extra','seat'])el.querySelector('[data-3d-'+k+']').addEventListener(['plan','rate'].includes(k)?'change':'input',calc3d);
    el.querySelector('[data-prev]').addEventListener('click',()=>{page--;refresh()});
    el.querySelector('[data-next]').addEventListener('click',()=>{page++;refresh()});
    el.querySelector('[data-export]').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({revision:d.revision,models:getRows()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='multimodal.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    fields.forEach(x=>x.addEventListener(x.tagName==='INPUT'?'input':'change',()=>{page=0;modelId='';if(x.dataset.media==='category'){const c=d.cohorts.find(c=>c.category===x.value);if(c)el.querySelector('[data-cohort]').value=c.id;}refresh();}));
    el.querySelector('[data-media-api]').addEventListener('change',refresh);el.querySelector('[data-cohort]').addEventListener('change',refresh);el.querySelector('[data-price]').addEventListener('change',calc);el.querySelector('[data-qty]').addEventListener('input',calc);refresh();calc();calc3d();
  }
  function renderColab(params=new URLSearchParams()){
    const el=document.getElementById('colabContainer');if(!el)return;
    el.innerHTML='<p>Planejamento de GPU única, não garantia de execução. A memória nominal não é a memória disponível do runtime. Perfis de fabricante, estimativas e piso teórico são distinguidos.</p>'+section('Regras do serviço e GPUs',d.colab.notes.map(x=>'<p>'+esc(x)+'</p>').join('')+'<p>'+sources(d.colab.sourceIds)+'</p>'+table(['GPU','VRAM nominal (GB)','Arquitetura','Observação'],d.gpus.map(g=>[g.name,g.vramGb,g.architecture,g.notes])))+
      tutorialsPanel()+meshQualityPanel()+
      '<div class="nov-controls"><label>GPU <select data-colab="gpu">'+choice(d.gpus.map(g=>[g.id,g.name]),'t4')+'</select></label><label>Categoria <select data-colab="category">'+choice([['','Todas'],['llm','LLM'],...Object.entries(d.categories)],'')+'</select></label><label>Buscar <input type="search" data-colab="query"></label><label>Evidência <select data-colab="evidence">'+choice([['','Todas'],['vendor','Receita publicada'],['estimate','Estimativa de planejamento'],['historical','Estimativa histórica'],['lower-bound','Apenas piso de pesos']],'')+'</select></label><label><input type="checkbox" data-open checked> Somente pesos abertos</label><label><input type="checkbox" data-fit> Só perfis dentro da memória nominal (não piso teórico)</label></div><div data-colab-list></div>'+
      section('Custo Colab — unidades de computação','<p>Use a taxa CU/h exibida na sua sessão e o custo efetivo de cada unidade. O preço da GPU não é fixo nem garantido; não confundir CU com tokens.</p><div class="nov-controls"><label>CU/h <input data-cu type="number" min="0" step="any" placeholder="Taxa observada"></label><label>Minutos <input data-min type="number" min="0" step="any" value="60"></label><label>USD/CU <input data-usd type="number" min="0" step="any" placeholder="Seu pacote"></label></div><p data-colab-cost></p>')+
      section('Comparador Colab × API — custo de mesma unidade','<p>Use a mesma saída e qualidade nos dois lados: imagem, segundo de vídeo, minuto de fala, música, objeto ou milhão de tokens. Informe taxas observadas; BRL é opcional e depende do câmbio informado por você.</p><div class="nov-controls">'+[['outputs','Saídas','10'],['batch','Saídas/lote','1'],['minutesPerBatch','Min/lote',''],['loadMinutes','Min carregamento','0'],['unitsPerHour','CU/h',''],['usdPerCU','USD/CU',''],['apiUsdPerOutput','API USD/saída',''],['attempts','Tentativas/saída','1'],['extraUsd','Outros USD locais','0'],['brlPerUsd','BRL/USD','']].map(([k,label,value])=>'<label>'+esc(label)+' <input type="number" min="0" step="any" data-compare="'+k+'" value="'+value+'"></label>').join('')+'<label>Data do câmbio <input type="date" data-fx-date></label></div><div data-compare-result></div>')+
      section('Notebooks reproduzíveis — aguardam execução real',notebooks.map(([name,path])=>'<p>'+link(notebookBase+notebookRef+'/'+path,name+' — abrir no Colab')+'</p>').join('')+'<p>Os notebooks geram métricas próprias em JSON; nenhuma medição Colab está incorporada ainda.</p>')+
      details('Como medir no notebook','<p>Registre GPU, VRAM livre, RAM, versão do CUDA, dtype/quantização, resolução/duração, seed, passos, batch e versão dos pesos. Cronometre carregamento, warm-up e geração separadamente; para LLM, TTFT e tok/s; para áudio, fator de tempo real; para vídeo, frames/s e segundos por clipe; para 3D, segundos por malha.</p><pre>!nvidia-smi\nimport torch, time\nprint(torch.cuda.get_device_name(0) if torch.cuda.is_available() else "CPU")\nprint(torch.cuda.mem_get_info() if torch.cuda.is_available() else None)</pre>');
    const tutorialFields=[...el.querySelectorAll('[data-tutorial]')];let tutorialPage=0,tutorialModel=params.get('model')??'';
    for(const field of tutorialFields){const p=params.get(field.dataset.tutorial);if(p!=null&&(field.tagName==='INPUT'||[...field.options].some(o=>o.value===p)))field.value=p;}
    function refreshTutorials(){
      const f={...Object.fromEntries(tutorialFields.map(x=>[x.dataset.tutorial,x.value])),modelId:tutorialModel,notebook:el.querySelector('[data-tutorial-notebook]').checked};
      const rows=filterTutorials(f),size=12,pages=Math.max(1,Math.ceil(rows.length/size));tutorialPage=Math.min(Math.max(0,tutorialPage),pages-1);
      el.querySelector('[data-tutorial-list]').innerHTML='<p>'+rows.length+' receitas · '+rows.filter(t=>t.notebook).length+' com notebook. '+(tutorialModel?'<a href="#colab">Ver todos os modelos</a>':'')+'</p>'+rows.slice(tutorialPage*size,(tutorialPage+1)*size).map(t=>tutorialDetail(t,f.gpu)).join('');
      if(tutorialModel)el.querySelector('[data-tutorial-list] details')?.setAttribute('open','');
      el.querySelector('[data-tutorial-page]').textContent=(tutorialPage+1)+' / '+pages;
      el.querySelector('[data-tutorial-prev]').disabled=tutorialPage===0;el.querySelector('[data-tutorial-next]').disabled=tutorialPage===pages-1;
    }
    for(const field of tutorialFields)field.addEventListener(field.tagName==='INPUT'?'input':'change',()=>{tutorialPage=0;tutorialModel='';refreshTutorials();});
    el.querySelector('[data-tutorial-notebook]').addEventListener('change',()=>{tutorialPage=0;refreshTutorials();});
    el.querySelector('[data-tutorial-prev]').addEventListener('click',()=>{tutorialPage--;refreshTutorials()});
    el.querySelector('[data-tutorial-next]').addEventListener('click',()=>{tutorialPage++;refreshTutorials()});
    refreshTutorials();
    const fields=[...el.querySelectorAll('[data-colab]')];
    const selectedModel=params.get('model');
    if(selectedModel){el.querySelector('[data-colab="query"]').value=selectedModel;el.querySelector('[data-open]').checked=false;}
    function refresh(){const f={...Object.fromEntries(fields.map(x=>[x.dataset.colab,x.value])),open:el.querySelector('[data-open]').checked,fit:el.querySelector('[data-fit]').checked};const rows=colabRows(f);
      el.querySelector('[data-colab-list]').innerHTML='<p>'+rows.length+' perfis / registros. Um modelo pode ter vários perfis. N/D permanece visível sem filtro de ajuste.</p>'+table(['Modelo','Categoria','VRAM / piso GB','Precisão','Qualidade / configuração','Velocidade contextualizada','Evidência','Triagem GPU','Runtime','Fonte'],rows.map(x=>[x.model.name,cat(x.model),x.profile?.vramGb,x.profile?.precision,x.profile?.quality,x.profile?.speed,x.profile?.evidence,x.result,x.profile?.runtime,html(x.profile?.source==='historical-hardware'?'<a href="#calculator">Base histórica ↗</a>':source(x.profile?.source))]));}
    function calc(){const vals=['cu','min','usd'].map(k=>{const x=el.querySelector('[data-'+k+']').value;return x===''?NaN:Number(x)});const r=estimateColab({unitsPerHour:vals[0],minutes:vals[1],pricePerUnit:vals[2]});el.querySelector('[data-colab-cost]').textContent=r?fmt(r.units)+' CU · US$ '+fmt(r.usd)+' (projeção de consumo)':'Preencha os três valores não negativos.';}
    function compare(){
      const fields=[...el.querySelectorAll('[data-compare]')],args=Object.fromEntries(fields.map(x=>[x.dataset.compare,x.value===''?(x.dataset.compare==='brlPerUsd'?null:NaN):Number(x.value)]));
      if(!el.querySelector('[data-fx-date]').value)args.brlPerUsd=null;
      const r=compareExecution(args);
      el.querySelector('[data-compare-result]').innerHTML=r?table(['Método','USD total','USD/saída','BRL total'],[['Colab',r.localUsd,r.localPerOutput,r.localBrl],['API',r.apiUsd,r.apiPerOutput,r.apiBrl]])+'<p>Lotes: '+fmt(r.jobs)+' · Equilíbrio aproximado: '+fmt(r.breakEvenApprox)+' saídas (desconsidera arredondamento de lote). BRL só com taxa e data preenchidas.</p>':'<p>Preencha os valores válidos para comparar.</p>';
    }
    el.querySelectorAll('[data-compare],[data-fx-date]').forEach(x=>x.addEventListener('input',compare));compare();
    fields.forEach(x=>x.addEventListener(x.tagName==='INPUT'?'input':'change',refresh));el.querySelector('[data-open]').addEventListener('change',refresh);el.querySelector('[data-fit]').addEventListener('change',refresh);['cu','min','usd'].forEach(k=>el.querySelector('[data-'+k+']').addEventListener('input',calc));refresh();calc();
  }
  const api={dossierCoverage,filterModels,rank,cost,pricePerUnit,estimateColab,creditScenario,compareExecution,completeness,llmRows,colabRows,compatibility,modelDetail,modelBenchmarks,filterTutorials,tutorialDetail,notebookUrl,renderMedia,renderColab};
  if(node)module.exports=api;else root.MultimodalCatalogView=api;
})(typeof window!=='undefined'?window:globalThis);
